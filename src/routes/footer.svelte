<script lang="ts">
	let date = new Date();
</script>

<footer>
	<footer class="border-t border-gray-200 py-6 text-center text-slate-500 dark:border-gray-700">
		<div class="container mx-auto px-4">
			<p>
				<a href="https://ornl.gov/intersect">INTERSECT Scientific Data Layer</a> | <a href="https://www.ornl.gov">Oak Ridge National Laboratory</a>
			</p>
			<p>© Copyright 2021-2025, INTERSECT SDL Team. Last updated on {date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}.</p>
			<div class="flex justify-center items-center mt-2">
				<p>
					Licensed under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0 International</a>
				</p>
				<img
					style="height:22px!important;margin-left:3px;vertical-align:text-bottom;"
					src="https://mirrors.creativecommons.org/presskit/icons/cc.svg"
					alt=""
				/>
				<img
					style="height:22px!important;margin-left:3px;vertical-align:text-bottom;"
					src="https://mirrors.creativecommons.org/presskit/icons/by.svg"
					alt=""
				/>
			</div>
		</div>
	</footer>
</footer>
