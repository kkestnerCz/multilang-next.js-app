import { useState } from 'react'
import { useRouter } from 'next/router'

// MUI
import SpeedDial from '@mui/material/SpeedDial'
import SpeedDialAction from '@mui/material/SpeedDialAction'

// MUI icons
import TranslateIcon from '@mui/icons-material/Translate'

const languages = [
  { locale: 'cs', name: 'Čeština' },
  { locale: 'en', name: 'English' },
  { locale: 'mn', name: 'Монгол' },
]

export default function LangSelector({ isSm }) {
  const router = useRouter()
  const [open, setOpen] = useState(false)

  // stays on the same page, only in another language
  const handleSelect = (locale) => {
    setOpen(false)
    router.push(router.asPath, undefined, { locale })
  }

  return (
    <SpeedDial
      ariaLabel="Language"
      sx={{ position: 'absolute', right: isSm ? 0 : 16 }}
      icon={<TranslateIcon fontSize={isSm ? 'small' : 'medium'} />}
      onClose={() => setOpen(false)}
      onOpen={() => setOpen(true)}
      open={open}
      direction="down"
      FabProps={{ size: isSm ? 'small' : 'large' }}
    >
      {languages.map(({ locale, name }) => (
        <SpeedDialAction
          key={locale}
          icon={<b>{locale.toUpperCase()}</b>}
          tooltipTitle={name}
          onClick={() => handleSelect(locale)}
        />
      ))}
    </SpeedDial>
  )
}
