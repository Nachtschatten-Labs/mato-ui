import { createFileRoute } from '@tanstack/react-router'
import { faqs } from '@/features/landing/content'
import { DocsPage } from '@/features/landing/docs-page'
import landingCss from '@/features/landing/landing.css?url'
import docsCss from '@/features/landing/docs.css?url'

const title = 'How Mato works · Continuous DCA on Solana'
const description =
  'See how to set up a SOL/USDC stream, explore auction prices and learn about fees, risks and withdrawals.'

export const Route = createFileRoute('/docs')({
  head: () => ({
    meta: [
      { title },
      { name: 'description', content: description },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      {
        'script:ld+json': {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map(({ question, answer }) => ({
            '@type': 'Question',
            name: question,
            acceptedAnswer: { '@type': 'Answer', text: answer },
          })),
        },
      },
    ],
    links: [
      { rel: 'stylesheet', href: landingCss },
      { rel: 'stylesheet', href: docsCss },
    ],
  }),
  component: DocsPage,
})
