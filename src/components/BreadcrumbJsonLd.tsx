import { JsonLd } from '@/components/JsonLd'
import { breadcrumbSchema } from '@/lib/schema'

export function BreadcrumbJsonLd({ pathname }: { pathname: string }) {
  return <JsonLd data={breadcrumbSchema(pathname)} />
}
