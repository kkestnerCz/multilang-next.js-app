// Search engines may read only the default language,
// the other languages are here just as an example of custom rules.
const createRobots = (locales, defaultLocale) =>
  [
    'User-agent: *',
    'Allow: /',
    ...locales
      .filter((locale) => locale !== defaultLocale)
      .map((locale) => `Disallow: /${locale}`),
    '',
  ].join('\n')

export const getServerSideProps = async ({ res, locales, defaultLocale }) => {
  res.setHeader('Content-Type', 'text/plain')
  res.write(createRobots(locales, defaultLocale))
  res.end()

  return { props: {} }
}

export default function Robots() {
  return null
}
