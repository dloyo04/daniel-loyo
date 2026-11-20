import { createClient, type SanityClient } from 'next-sanity'

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET
const apiVersion = '2022-11-15'

/** True when the Sanity project id is configured for this environment. */
export const isSanityConfigured = Boolean(projectId)

let client: SanityClient | undefined

/**
 * Lazily creates the Sanity client on first use, so importing this module
 * never throws when the project id is missing (e.g. local builds without env).
 */
export const getSanityClient = (): SanityClient => {
  if (!client) {
    client = createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: false,
    })
  }
  return client
}
