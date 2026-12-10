# ReadyOn

ReadyOn starts from the official [Hito consumer template](https://github.com/ivan-nthng/hito-ds/tree/d76517723a11f4f08d76fe1c1226c1b99d834503/examples/consumer-storybook). The app and Storybook use the same installed Hito React 0.4.0 package, theme, font registration and global stylesheet.

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
npm run storybook
```

The app starts at http://localhost:5173 and Storybook at http://localhost:6006 by default. Both host the same interactive fields and surfaces specimen.

## ReadyOn theme

The theme uses the neutral Hito preset, light scheme and standard layout density. The [corporate website](https://readyon.ai/) supplies the reference type metrics and accent. See [readyon-theme.css](src/readyon-theme.css) and [theme-config.ts](src/theme-config.ts).

| Source style | ReadyOn role |
| --- | --- |
| SF Pro Text 400, 16/24 and 14/20 px | Body and supporting copy |
| SF Pro Text 500 | Labels and emphasis |
| SF Pro Display 500, 20/24 px, −0.01em | Small interface headings |
| SF Pro Display 400, 32/40 and 40/48 px | Section and prominent interface headings |
| Blue #2B6BF5 | Hito primary color seed and primary action |
| Black #000000 and white #FFFFFF | Reference for neutral foregrounds and inverse surfaces |
| #F5F5F5 and #F2F2F2 | Standard fields and the Quiet base for glass cards |
| #0000001A, #00000033 and #FFFFFF33 | Reference for quiet, standard and inverse borders |
| #D6E4FD | Reference for a subtle accent surface, paired with foreground derived by Hito |
| 8 px, 16 px and approximately 32 px | Compact Card, comfortable Card and the existing Hito 2XL surface radius for feature cards |
| Pill | Button with the `readyon-button-pill` class |

Figma uses SF Pro Text, SF Pro Display and SF Mono. The web uses the Apple system face where available and the platform UI font elsewhere. No font files are bundled. Hito's 400, 500, 600 and 700 weight tokens remain available. Technical and tabular text use the platform monospace stack. The glass treatments in the videos depend on the imagery behind them.

See [ReadyOn's task workflow](AGENTS.md).

## Figma and Storybook review

When choosing a component, find its named master in Figma and check its states and interaction in Storybook. Use the public export from `@hito-ds/react` in code. Find card geometry in `Layout`, control and button geometry in `UI`, and paint roles in `Colors`. Follow the aliases to `Primitives` for source values.

In Figma, choose `Padding / Horizontal` for side insets and `Padding / Vertical` for top and bottom insets. Size modes select the values.

The thumb is internal to Hito `Switch` and `RangeSlider`. Use those public controls for interaction and resize the control as a whole.

Open **App / ReadyOn controls / Light backdrop** or **Dark backdrop** for fields, actions and glass cards. **App / ReadyOn library / Components** and the app’s `/library` preview show input, slider and feedback interactions. **App / ReadyOn theme / Light** has links, menus and the glass effect catalog.

- [Figma Fields and surfaces](https://www.figma.com/design/8XjptIvxep7LUKeKHTRnh2/readyon-library?node-id=15237-709)
- [Figma Light backdrop](https://www.figma.com/design/8XjptIvxep7LUKeKHTRnh2/readyon-library?node-id=15255-48) and [Dark backdrop](https://www.figma.com/design/8XjptIvxep7LUKeKHTRnh2/readyon-library?node-id=15248-44)
- [Figma Colors and glass](https://www.figma.com/design/8XjptIvxep7LUKeKHTRnh2/readyon-library?node-id=15203-33064)
- [Figma Buttons](https://www.figma.com/design/8XjptIvxep7LUKeKHTRnh2/readyon-library?node-id=13240-1387)
- [Figma Dropdowns and links](https://www.figma.com/design/8XjptIvxep7LUKeKHTRnh2/readyon-library?node-id=15221-488)
- [Figma Tabs / Segmented](https://www.figma.com/design/8XjptIvxep7LUKeKHTRnh2/readyon-library?node-id=15283-33353) maps to the public Hito `Tabs` component with the `segmented` appearance.

Hito validates the accent ramp against its built-in context before the ReadyOn palette overrides apply. Verify text and control contrast against the ReadyOn surfaces. Hito 0.4.0 exposes Menu SM and MD. The Comfortable example uses the native MD behavior with a CSS adapter for its LG geometry and typography.
