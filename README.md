# Defyne Docs

The documentation site and icon browser for [`defyne-icons`](https://www.npmjs.com/package/defyne-icons), a React icon library.

You can search every icon, preview it at different sizes, stroke widths and colors, and click one to copy its JSX.

## Using defyne-icons

```bash
bun add defyne-icons
# or: npm install defyne-icons / pnpm add defyne-icons / yarn add defyne-icons
```

```tsx
import { Search, Github } from "defyne-icons";

export function Example() {
  return (
    <>
      <Search size={24} strokeWidth={2} />
      <Github size={20} className="text-muted-foreground" />
    </>
  );
}
```

Each icon is an SVG component. It takes:

- `size`: sets both width and height. The default is `24`.
- Any normal SVG prop, such as `strokeWidth`, `className` or `style`.

Icons draw with `currentColor`, so a text color class like `text-red-500` changes their color.

## Updating the icon version

The version shown on the site comes from the `defyne-icons` entry in `package.json`. To update the icons, run:

```bash
bun add defyne-icons@latest
```
