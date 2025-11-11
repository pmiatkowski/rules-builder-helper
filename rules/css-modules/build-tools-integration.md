## Build Tools Integration

- **Readable Class Names** — Configure webpack `css-loader` with `modules: { localIdentName: '[path][name]__[local]--[hash:base64:5]' }` for readable class names in development
- **CamelCase Conversion** — Use `modules: { exportLocalsConvention: 'camelCase' }` to automatically convert kebab-case selectors to camelCase for JavaScript access
- **Source Maps** — Enable source maps in development (`sourceMap: true` in css-loader) for easier debugging of CSS-related issues
- **Auto-prefixing** — Use PostCSS plugins to automatically add vendor prefixes based on browser support statistics; avoid manually prefixing CSS
- **Comment Optimization** — Configure build tools to remove CSS comments in production builds to reduce file size while keeping them in development