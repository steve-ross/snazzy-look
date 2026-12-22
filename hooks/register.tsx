import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// The Snazzy terminal palette by Sindre Sorhus. It is a dark set, so this look is dark alone.
export const { theme, problems } = makeColors({
  label: 'Snazzy',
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
    // A session can start before the app attaches; the app draws the look once it does.
    await $.theme.set(LOOK)
    // Clears the notice an earlier version left under the message box.
    $.ui.status(undefined)
    return next(e)
  })
}
