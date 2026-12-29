import { JsonLd } from '@/components/JsonLd'
import { articleSchema } from '@/lib/schema'
import { getBlogPostBySlug, getStrapiMedia } from '@/lib/strapi'
import { HIDE_BLOGS } from '@/lib/hideBlogs'

type Props = {
  children: React.ReactNode
  params: { slug: string }
}

export default async function BlogSlugLayout({ children, params }: Props) {
  if (HIDE_BLOGS) return <>{children}</>

  const post = await getBlogPostBySlug(params.slug)
  if (!post) return <>{children}</>

  return (
    <>
      <JsonLd
        data={articleSchema({
          title: post.title,
          description: post.excerpt,
          path: `/blog/${post.slug}`,
          datePublished: post.date,
          image: getStrapiMedia(post.coverImage?.url),
        })}
      />
      {children}
    </>
  )
}
