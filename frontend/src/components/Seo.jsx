import { Helmet } from 'react-helmet-async'

export default function Seo({ title, description, path = '/', image = '/images/logo.png' }) {
  const fullTitle = title || 'AVI Polypet Private Limited'
  const desc =
    description ||
    'Manufacturer and wholesaler of PET jars and bottles for food packaging in Patna, Bihar.'
  const url = typeof window !== 'undefined' ? `${window.location.origin}${path}` : path

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <link rel="canonical" href={url} />
    </Helmet>
  )
}
