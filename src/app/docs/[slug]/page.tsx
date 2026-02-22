import { getAllDocMeta, getDoc, getDocSlugs } from '@/lib/docs'
import type { Metadata } from 'next'
import { MDXRemote } from 'next-mdx-remote/rsc'
import Link from 'next/link'
import rehypeHighlight from 'rehype-highlight'
import rehypeSlug from 'rehype-slug'
import remarkGfm from 'remark-gfm'

export function generateStaticParams() {
  return getDocSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const { meta } = getDoc(slug)
  return {
    title: meta.title,
    description: meta.description,
  }
}

function DocNav({ currentSlug }: { currentSlug: string }) {
  const docs = getAllDocMeta()
  const idx = docs.findIndex((d) => d.slug === currentSlug)
  const prev = idx > 0 ? docs[idx - 1] : null
  const next = idx < docs.length - 1 ? docs[idx + 1] : null

  return (
    <nav className="mt-16 flex justify-between border-t border-gray-200 pt-6">
      {prev ? (
        <Link
          href={`/docs/${prev.slug}`}
          className="text-sm font-medium text-gray-600 hover:text-gray-950"
        >
          &larr; {prev.title}
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link
          href={`/docs/${next.slug}`}
          className="text-sm font-medium text-gray-600 hover:text-gray-950"
        >
          {next.title} &rarr;
        </Link>
      ) : (
        <span />
      )}
    </nav>
  )
}

export default async function DocPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const { meta, content } = getDoc(slug)

  return (
    <article>
      <h1 className="text-3xl font-semibold tracking-tight text-gray-950">
        {meta.title}
      </h1>
      <p className="mt-2 text-lg text-gray-600">{meta.description}</p>
      <div className="prose prose-gray mt-10 max-w-none prose-headings:font-semibold prose-headings:tracking-tight prose-a:text-orange-700 prose-code:rounded prose-code:bg-gray-100 prose-code:px-1 prose-code:py-0.5 prose-code:text-sm prose-code:font-normal prose-code:before:content-none prose-code:after:content-none prose-pre:bg-[#22272e] prose-pre:text-gray-300 [&_pre_code]:bg-transparent [&_pre_code]:p-0">
        <MDXRemote
          source={content}
          options={{
            mdxOptions: {
              remarkPlugins: [remarkGfm],
              rehypePlugins: [rehypeSlug, rehypeHighlight],
            },
          }}
        />
      </div>
      <DocNav currentSlug={slug} />
    </article>
  )
}
