import { useState } from 'react'
import { useRouter } from 'next/router'
import { useTranslation } from 'react-i18next'

// MUI
import Box from '@mui/material/Box'
import SpeedDial from '@mui/material/SpeedDial'
import SpeedDialAction from '@mui/material/SpeedDialAction'

// MUI icons
import AutoStoriesIcon from '@mui/icons-material/AutoStories'
import HomeIcon from '@mui/icons-material/Home'
import SmartToyIcon from '@mui/icons-material/SmartToy'
import TimelineIcon from '@mui/icons-material/Timeline'
import TextSnippetIcon from '@mui/icons-material/TextSnippet'

export default function MenuSelector({ isSm }) {
  const router = useRouter()
  const { t } = useTranslation('common')
  const [open, setOpen] = useState(false)

  const actions = [
    { icon: <HomeIcon />, name: t('menuHome'), onSelect: () => router.push('/') },
    { icon: <TimelineIcon />, name: t('menu1'), onSelect: () => router.push('/component') },
    { icon: <TextSnippetIcon />, name: t('menu2'), onSelect: () => router.push('/page') },
    { icon: <SmartToyIcon />, name: t('menu3'), onSelect: () => window.open('/robots.txt', '_blank', 'noopener') },
  ]

  return (
    <SpeedDial
      ariaLabel="Menu"
      sx={{ position: 'absolute', right: isSm ? 'unset' : 85, left: isSm ? 0 : 'unset' }}
      icon={<AutoStoriesIcon fontSize={isSm ? 'small' : 'medium'} />}
      onClose={() => setOpen(false)}
      onOpen={() => setOpen(true)}
      open={open}
      direction="down"
      FabProps={{
        size: isSm ? 'small' : 'large',
        sx: {
          bgcolor: 'secondary.main',
          '&:hover': {
            bgcolor: 'secondary.main',
          },
        },
      }}
    >
      {actions.map(({ icon, name, onSelect }) => (
        <SpeedDialAction
          key={name}
          icon={icon}
          tooltipTitle={<Box sx={{ whiteSpace: 'pre' }}>{name}</Box>}
          onClick={() => {
            setOpen(false)
            onSelect()
          }}
          tooltipOpen
          tooltipPlacement={isSm ? 'right' : 'left'}
        />
      ))}
    </SpeedDial>
  )
}
