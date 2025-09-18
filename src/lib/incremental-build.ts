import { createHash } from 'crypto';
import { promises as fs } from 'fs';
import path from 'path';
import fg from 'fast-glob';

export interface FileInfo {
	path: string;
	hash: string;
	lastModified: number;
	dependencies?: string[];
}

export interface BuildCache {
	version: string;
	lastBuild: number;
	files: Record<string, FileInfo>;
	routes: Record<string, {
		contentFiles: string[];
		lastGenerated: number;
		outputHash: string;
	}>;
}

export interface ChangeSet {
	added: string[];
	modified: string[];
	deleted: string[];
	affectedRoutes: string[];
}

export class IncrementalBuildManager {
	private cacheFile: string;
	private cache: BuildCache;
	private contentRoots: string[];

	constructor(cacheFile = '.incremental-cache.json', contentRoots: string[] = []) {
		this.cacheFile = cacheFile;
		this.contentRoots = contentRoots;
		this.cache = {
			version: '1.0.0',
			lastBuild: 0,
			files: {},
			routes: {}
		};
	}

	/**
	 * Load existing cache from disk
	 */
	async loadCache(): Promise<void> {
		try {
			const cacheData = await fs.readFile(this.cacheFile, 'utf-8');
			const loadedCache = JSON.parse(cacheData);
			
			// Validate cache version
			if (loadedCache.version === this.cache.version) {
				this.cache = loadedCache;
			} else {
				console.log('Cache version mismatch, starting fresh');
				await this.clearCache();
			}
		} catch (error) {
			// Cache doesn't exist or is corrupted, start fresh
			console.log('No existing cache found, starting fresh');
		}
	}

	/**
	 * Save cache to disk
	 */
	async saveCache(): Promise<void> {
		try {
			await fs.writeFile(this.cacheFile, JSON.stringify(this.cache, null, 2));
		} catch (error) {
			console.error('Failed to save cache:', error);
		}
	}

	/**
	 * Clear the entire cache
	 */
	async clearCache(): Promise<void> {
		this.cache = {
			version: '1.0.0',
			lastBuild: 0,
			files: {},
			routes: {}
		};
		
		try {
			await fs.unlink(this.cacheFile);
		} catch (error) {
			// File doesn't exist, ignore
		}
	}

	/**
	 * Calculate file hash for content tracking
	 */
	private async calculateFileHash(filePath: string): Promise<string> {
		try {
			const content = await fs.readFile(filePath, 'utf-8');
			return createHash('md5').update(content).digest('hex');
		} catch (error) {
			return '';
		}
	}

	/**
	 * Get file modification time
	 */
	private async getFileModTime(filePath: string): Promise<number> {
		try {
			const stats = await fs.stat(filePath);
			return stats.mtime.getTime();
		} catch (error) {
			return 0;
		}
	}

	/**
	 * Scan all content files and detect changes
	 */
	async detectChanges(): Promise<ChangeSet> {
		const changeSet: ChangeSet = {
			added: [],
			modified: [],
			deleted: [],
			affectedRoutes: []
		};

		// Get all current content files
		const allPatterns = [
			...this.contentRoots.map(root => `${root}/**/*.md`),
			...this.contentRoots.map(root => `${root}/**/*.ttl`),
			...this.contentRoots.map(root => `${root}/**/*.json`),
			...this.contentRoots.map(root => `${root}/**/*.toml`)
		];

		const currentFiles = await fg(allPatterns, { 
			absolute: true,
			ignore: ['**/node_modules/**', '**/.*/**']
		});

		// Check for new and modified files
		for (const filePath of currentFiles) {
			const normalizedPath = path.normalize(filePath);
			const currentHash = await this.calculateFileHash(normalizedPath);
			const currentModTime = await this.getFileModTime(normalizedPath);

			const cachedFile = this.cache.files[normalizedPath];

			if (!cachedFile) {
				// New file
				changeSet.added.push(normalizedPath);
				this.cache.files[normalizedPath] = {
					path: normalizedPath,
					hash: currentHash,
					lastModified: currentModTime
				};
			} else if (cachedFile.hash !== currentHash) {
				// Modified file
				changeSet.modified.push(normalizedPath);
				this.cache.files[normalizedPath] = {
					...cachedFile,
					hash: currentHash,
					lastModified: currentModTime
				};
			}
		}

		// Check for deleted files
		const currentFilesSet = new Set(currentFiles.map(f => path.normalize(f)));
		for (const cachedPath of Object.keys(this.cache.files)) {
			if (!currentFilesSet.has(cachedPath)) {
				changeSet.deleted.push(cachedPath);
				delete this.cache.files[cachedPath];
			}
		}

		// Determine affected routes
		changeSet.affectedRoutes = this.getAffectedRoutes([
			...changeSet.added,
			...changeSet.modified,
			...changeSet.deleted
		]);

		return changeSet;
	}

	/**
	 * Determine which routes are affected by file changes
	 */
	private getAffectedRoutes(changedFiles: string[]): string[] {
		const affectedRoutes = new Set<string>();

		for (const filePath of changedFiles) {
			// Convert file path to route
			for (const contentRoot of this.contentRoots) {
				if (filePath.includes(contentRoot)) {
					const relativePath = path.relative(contentRoot, filePath);
					const routePath = this.filePathToRoute(relativePath, contentRoot);
					
					if (routePath) {
						affectedRoutes.add(routePath);
					}
					break;
				}
			}

			// Check if any cached routes depend on this file
			for (const [routePath, routeInfo] of Object.entries(this.cache.routes)) {
				if (routeInfo.contentFiles.includes(filePath)) {
					affectedRoutes.add(routePath);
				}
			}
		}

		return Array.from(affectedRoutes);
	}

	/**
	 * Convert file path to route path
	 */
	private filePathToRoute(relativePath: string, contentRoot: string): string | null {
		// Remove file extension
		let route = relativePath.replace(/\.(md|ttl|json|toml)$/, '');
		
		// Convert to URL-safe path
		route = route.replace(/\\/g, '/');
		
		console.log('filePathToRoute: ', relativePath, '->', route, 'in', contentRoot);
		// Determine base path based on content root
		if (contentRoot.includes('docs')) {
			return `/docs/${route}`;
		} else if (contentRoot.includes('platforms')) {
			return `/platforms/${route}`;
		}
		
		return null;
	}

	/**
	 * Register a route's dependencies
	 */
	registerRoute(routePath: string, contentFiles: string[], outputHash: string = ''): void {
		this.cache.routes[routePath] = {
			contentFiles: contentFiles.map(f => path.normalize(f)),
			lastGenerated: Date.now(),
			outputHash
		};
	}

	/**
	 * Check if a route needs regeneration
	 */
	shouldRegenerateRoute(routePath: string): boolean {
		const routeInfo = this.cache.routes[routePath];
		if (!routeInfo) {
			return true; // New route
		}

		// Check if any content files have changed
		for (const filePath of routeInfo.contentFiles) {
			const fileInfo = this.cache.files[filePath];
			if (!fileInfo || fileInfo.lastModified > routeInfo.lastGenerated) {
				return true;
			}
		}

		return false;
	}

	/**
	 * Get cache statistics
	 */
	getCacheStats(): {
		totalFiles: number;
		totalRoutes: number;
		lastBuild: Date;
		cacheSize: string;
	} {
		return {
			totalFiles: Object.keys(this.cache.files).length,
			totalRoutes: Object.keys(this.cache.routes).length,
			lastBuild: new Date(this.cache.lastBuild),
			cacheSize: JSON.stringify(this.cache).length + ' bytes'
		};
	}

	/**
	 * Update build timestamp
	 */
	updateBuildTime(): void {
		this.cache.lastBuild = Date.now();
	}

	/**
	 * Get files that match a pattern
	 */
	getFilesByPattern(pattern: RegExp): FileInfo[] {
		return Object.values(this.cache.files).filter(file => 
			pattern.test(file.path)
		);
	}

	/**
	 * Prune cache of files older than specified days
	 */
	pruneCacheOlderThan(days: number): void {
		const cutoffTime = Date.now() - (days * 24 * 60 * 60 * 1000);
		
		// Remove old file entries
		for (const [filePath, fileInfo] of Object.entries(this.cache.files)) {
			if (fileInfo.lastModified < cutoffTime) {
				delete this.cache.files[filePath];
			}
		}

		// Remove old route entries
		for (const [routePath, routeInfo] of Object.entries(this.cache.routes)) {
			if (routeInfo.lastGenerated < cutoffTime) {
				delete this.cache.routes[routePath];
			}
		}
	}
}

// Singleton instance for the SDL site
export const buildManager = new IncrementalBuildManager(
	'.incremental-cache.json',
	['../../../docs', '../../../platforms']
);
