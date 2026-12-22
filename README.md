# iterm-look

A dark look for the Claude desktop and mobile apps, using the Snazzy terminal colors: slate background, off-white text, sky blue, mint, coral red, pale yellow and hot pink. It is dark only, so Claude stays dark while it is on.

## Install

In a terminal:

```
claude plugin marketplace add steve-ross/iterm-look
claude plugin install iterm-look@iterm-look
```

Then start a new session.

## Good to know

The palette is [Snazzy](https://github.com/sindresorhus/iterm2-snazzy) by Sindre Sorhus. The colors are in `hooks/register.tsx`. `hooks/make-colors.js` comes from Claude Code's mod kit and is copied unchanged.

Turn it off with `claude plugin disable iterm-look@iterm-look`.
