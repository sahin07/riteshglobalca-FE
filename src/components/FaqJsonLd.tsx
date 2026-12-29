import { JsonLd } from '@/components/JsonLd'
import { faqSchema } from '@/lib/schema'

export function FaqJsonLd({ faqs }: { faqs?: { question: string; answer: string }[] | null }) {
  const data = faqSchema(faqs || [])
  if (!data) return null
  return <JsonLd data={data} />
}
