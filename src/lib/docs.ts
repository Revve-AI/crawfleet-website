import fs from 'fs'
import matter from 'gray-matter'
import path from 'path'

const docsDir = path.join(process.cwd(), 'src/content/docs')

export interface DocMeta {
  slug: string
  title: string
  description: string
  order: number
}

export function getDocSlugs(): string[] {
  return fs
    .readdirSync(docsDir)
    .filter((f) => f.endsWith('.mdx'))
    .map((f) => f.replace(/\.mdx$/, ''))
}

export function getDoc(slug: string) {
  const filePath = path.join(docsDir, `${slug}.mdx`)
  const raw = fs.readFileSync(filePath, 'utf8')
  const { data, content } = matter(raw)
  return {
    meta: {
      slug,
      title: data.title as string,
      description: data.description as string,
      order: (data.order as number) ?? 99,
    },
    content,
  }
}

export function getAllDocMeta(): DocMeta[] {
  return getDocSlugs()
    .map((slug) => getDoc(slug).meta)
    .sort((a, b) => a.order - b.order)
}
