import { Helmet } from 'react-helmet-async'

export const SITE_URL = 'https://avipolypet.in'

export default function Seo({
  title,
  description,
  path = '/',
  image = '/images/logo.png',
  noIndex = false,
}) {
  const fullTitle = title || 'AVI Polypet Private Limited'
  const desc =
    description ||
    'AVI Polypet Private Limited manufactures and wholesales PET jars and bottles for food packaging in Patna, Bihar.'
  const url = `${SITE_URL}${path === '/' ? '/' : path}`
  const imageUrl = image.startsWith('http') ? image : `${SITE_URL}${image}`

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <meta name="robots" content={noIndex ? 'noindex,nofollow' : 'index,follow'} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:site_name" content="AVI Polypet Private Limited" />
      <link rel="canonical" href={url} />
    </Helmet>
  )
}
