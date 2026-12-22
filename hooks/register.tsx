import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// The colours in use in the iTerm profile "Tokyo Night", which are Snazzy's. iTerm
// uses the same dark set in light and dark mode, so this look is dark alone too.
export const { theme, problems } = makeColors({
  label: 'iTerm Snazzy',
  only: 'dark',
  roles: {
    accent: '#57c7ff', // ANSI blue
    danger: '#ff5c57', // ANSI red
    success: '#5af78e', // ANSI green
    warning: '#f3f99d', // ANSI yellow
    pro: '#ff6ac1', // ANSI magenta
  },
  dark: {
    git: { added: '#5af78e', removed: '#ff5c57', closed: '#ff5c57', merged: '#ff6ac1', modified: '#f3f99d' },
    gray: {
      anchors: {
        'surface-0': '#282a36', // background
        'surface-1': '#2b2d3a',
        'surface-2': '#2e303e',
        'surface-3': '#313442',
        'text-primary': '#eff0eb', // foreground
        'text-secondary': '#cfd1d2',
        'text-muted': '#b0b3bd',
      },
    },
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const set = await $.theme.set(LOOK)
    if (!set.isDrawn) $.ui.status(set.reason)
    return next(e)
  })
}
