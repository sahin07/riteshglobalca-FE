import { JsonLd } from '@/components/JsonLd'
import { organizationGraph } from '@/lib/schema'

/** Organization + LocalBusiness + Person on every page (home/about included). */
export function SitewideJsonLd() {
  return <JsonLd data={organizationGraph()} />
}
