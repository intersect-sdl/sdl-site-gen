import { Adapter } from '@sveltejs/kit';
import { buildManager } from './incremental-build.js';
import staticAdapter from '@sveltejs/adapter-static';
import { promises as fs } from 'fs';
import path from 'path';

export interface IncrementalAdapterOptions {
	pages?: string;
	assets?: string;
	fallback?: string;
	precompress?: boolean;
	strict?: boolean;
	enableIncremental?: boolean;
	cacheTimeout?: number; // hours
}

/**
 * Custom adapter that extends the static adapter with incremental build capabilities
 */
export default function incrementalAdapter(opts: IncrementalAdapterOptions = {}): Adapter {
	const {
		pages = 'build',
		assets = 'build',
		fallback,
		precompress = false,
		strict = true,
		enableIncremental = true,
		cacheTimeout = 24
	} = opts;

	// Get the base static adapter
	const baseAdapter = staticAdapter({
		pages,
		assets,
		fallback,
		precompress,
		strict
	});

	// Return our enhanced adapter
	return {
		name: 'incremental-static',
		async adapt(builder) {
			if (!enableIncremental) {
				// Fall back to regular static adapter
				return await baseAdapter.adapt(builder);
			}

			console.log('🚀 Starting incremental build process...');
			
			// Initialize build manager
			await buildManager.loadCache();
			
			// Detect content changes
			const changes = await buildManager.detectChanges();
			
			console.log(`📊 Build analysis:
  - Added files: ${changes.added.length}
  - Modified files: ${changes.modified.length}  
  - Deleted files: ${changes.deleted.length}
  - Affected routes: ${changes.affectedRoutes.length}`);

			// If no changes and cache is fresh, potentially skip build
			if (changes.added.length === 0 && 
				changes.modified.length === 0 && 
				changes.deleted.length === 0 &&
				await this.isCacheFresh(cacheTimeout)) {
				
				console.log('✅ No content changes detected, skipping full build');
				await this.copyFromCache(pages);
				return;
			}

			// Perform selective build based on changes
			if (changes.affectedRoutes.length > 0) {
				console.log(`🔄 Rebuilding ${changes.affectedRoutes.length} affected routes`);
				await this.performIncrementalBuild(builder, changes.affectedRoutes, pages);
			} else {
				// Full build if we can't determine specific routes
				console.log('🔄 Performing full build...');
				await baseAdapter.adapt(builder);
			}

			// Update cache
			buildManager.updateBuildTime();
			await buildManager.saveCache();
			
			console.log('✅ Incremental build complete');
		},

		async isCacheFresh(timeoutHours: number): Promise<boolean> {
			try {
				const stats = buildManager.getCacheStats();
				const cacheAge = Date.now() - stats.lastBuild.getTime();
				const maxAge = timeoutHours * 60 * 60 * 1000;
				
				return cacheAge < maxAge && await fs.access(pages).then(() => true).catch(() => false);
			} catch {
				return false;
			}
		},

		async copyFromCache(outputDir: string): Promise<void> {
			// In a more sophisticated implementation, we'd copy from a build cache
			// For now, we'll just log that we would skip the build
			console.log(`Would copy from cache to ${outputDir}`);
		},

		async performIncrementalBuild(
			builder: any, 
			affectedRoutes: string[], 
			outputDir: string
		): Promise<void> {
			// Create a custom build that only processes affected routes
			
			// First, ensure output directory exists
			await fs.mkdir(outputDir, { recursive: true });
			
			// For SvelteKit, we need to do a full build but we can optimize
			// by only regenerating the content that has changed
			
			// Store affected routes info for the build process
			process.env.INCREMENTAL_AFFECTED_ROUTES = JSON.stringify(affectedRoutes);
			
			// Perform the build
			await baseAdapter.adapt(builder);
			
			// Register the rebuilt routes
			for (const route of affectedRoutes) {
				buildManager.registerRoute(route, this.getRouteContentFiles(route));
			}
		},

		getRouteContentFiles(routePath: string): string[] {
			// Determine which content files a route depends on
			// This is a simplified implementation - in reality, you'd trace dependencies
			const contentFiles: string[] = [];
			
			if (routePath.startsWith('/docs/')) {
				const slug = routePath.replace('/docs/', '');
				contentFiles.push(path.resolve(`../../../docs/${slug}.md`));
			} else if (routePath.startsWith('/platforms/')) {
				const slug = routePath.replace('/platforms/', '');
				contentFiles.push(path.resolve(`../../../platforms/${slug}.md`));
			}
			
			return contentFiles.filter(async file => {
				try {
					await fs.access(file);
					return true;
				} catch {
					return false;
				}
			});
		}
	};
}

// Export a pre-configured version for the SDL site
export function createSDLIncrementalAdapter(options: IncrementalAdapterOptions = {}) {
	return incrementalAdapter({
		pages: 'build',
		assets: 'build',
		precompress: true,
		strict: true,
		enableIncremental: process.env.NODE_ENV !== 'development',
		cacheTimeout: 24,
		...options
	});
}
