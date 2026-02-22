import { getAllDocMeta } from '@/lib/docs'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Documentation',
  description:
    'Crawfleet documentation — setup, architecture, API, deployment, and extending.',
}

export default function DocsIndex() {
  const docs = getAllDocMeta()

  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight text-gray-950">
        Documentation
      </h1>
      <p className="mt-2 text-lg text-gray-600">
        Everything you need to deploy and operate Crawfleet.
      </p>
      <ul className="mt-10 space-y-6">
        {docs.map((doc) => (
          <li key={doc.slug}>
            <Link
              href={`/docs/${doc.slug}`}
              className="group block rounded-xl border border-gray-200 p-6 transition-colors hover:border-gray-300 hover:bg-gray-50"
            >
              <h2 className="text-lg font-semibold text-gray-950 group-hover:text-orange-700">
                {doc.title}
              </h2>
              <p className="mt-1 text-sm text-gray-600">{doc.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
