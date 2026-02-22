import { Container } from '@/components/container'
import { Footer } from '@/components/footer'
import { Navbar } from '@/components/navbar'
import { getAllDocMeta } from '@/lib/docs'
import Link from 'next/link'

function Sidebar() {
  const docs = getAllDocMeta()
  return (
    <nav className="hidden w-56 shrink-0 lg:block">
      <ul className="sticky top-8 space-y-2">
        {docs.map((doc) => (
          <li key={doc.slug}>
            <Link
              href={`/docs/${doc.slug}`}
              className="block rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-950"
            >
              {doc.title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="overflow-hidden">
      <Container>
        <Navbar />
      </Container>
      <Container className="mt-12 pb-24">
        <div className="lg:flex lg:gap-12">
          <Sidebar />
          <main className="min-w-0 flex-1">{children}</main>
        </div>
      </Container>
      <Footer />
    </div>
  )
}
