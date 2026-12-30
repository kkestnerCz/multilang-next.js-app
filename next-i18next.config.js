const path = require('path')

module.exports = {
  i18n: {
    defaultLocale: 'cs',
    locales: ['cs', 'en', 'mn'],
    localeDetection: false,
  },
  localePath: path.resolve('./public/locales'),
  react: { useSuspense: false },
}
