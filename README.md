# snazzy-look

The [Snazzy](https://github.com/sindresorhus/iterm2-snazzy) terminal colors by Sindre Sorhus, brought to the Claude desktop and mobile apps: slate background, off-white text, sky blue, mint, coral red, pale yellow and hot pink. It is dark only, so Claude stays dark while it is on.

![Preview of the theme: a slate window with a session list, a code change in mint and coral, status labels and the color palette](assets/preview.png)

*A preview drawn with the theme's colors, not a screenshot of the app.*

## Install

In a terminal:

```
claude plugin marketplace add steve-ross/snazzy-look
claude plugin install snazzy-look@snazzy-look
```

Then start a new session.

## Good to know

This is an unofficial port: the palette is Snazzy's, and the shades in between were worked out for Claude's interface. The colors are in `hooks/register.tsx`. `hooks/make-colors.js` comes from Claude Code's mod kit and is copied unchanged.

Turn it off with `claude plugin disable snazzy-look@snazzy-look`.

## License

[MIT](LICENSE). The palette is from [iterm2-snazzy](https://github.com/sindresorhus/iterm2-snazzy), also MIT, copyright Sindre Sorhus. The license doesn't cover `hooks/make-colors.js` and `hooks/make-colors.d.ts`, which are Anthropic's, from Claude Code's mod kit.
