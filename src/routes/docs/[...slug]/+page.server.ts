import { error } from '@sveltejs/kit';
import { getPageBySlug } from '@sdl/doc-gen';

export const prerender = true;

export const load = (async ({ params }) => {
  console.log("slug: ", params.slug)
  const post = await getPageBySlug('../../../docs/', params.slug)
  //   console.log("slug: ", params.slug)
  if (!post) {
    console.error(`No post with slug "${params.slug}" found.`)
    throw error(404, `No post with slug "${params.slug}" found.`)
  }

  return { post }
})
