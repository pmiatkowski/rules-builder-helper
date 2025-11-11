## Language Options Configuration

- **Set ECMAScript Version** — Configure `languageOptions.ecmaVersion` explicitly (use `"latest"` for current stage-4 syntax or specify numeric versions like `2023`, `2024`).

- **Define Source Type** — Set `languageOptions.sourceType` to `"module"` for ESM code or `"commonjs"` for CommonJS, affecting scope and strict mode behavior.

- **Enable Global Variables** — Use `languageOptions.globals` with objects like `globals.browser`, `globals.node`, or `globals.jest` to prevent linting errors for environment-specific globals.

- **Support JSX Syntax** — Enable JSX parsing by configuring `languageOptions.parserOptions.ecmaFeatures.jsx: true` when using JSX without a framework-specific parser.

- **Configure Global Features** — Set `ecmaFeatures.globalReturn` for global-scope `return` statements or `impliedStrict` for implicit global strict mode in legacy environments.

- **Browser vs Node** — Use separate config objects with different globals: browser globals via `globals.browser`, Node.js globals via `globals.node`.

- **Test Framework Globals** — For test files, add test-framework globals using `globals.jest`, `globals.mocha`, `globals.qunit` as needed.

- **Module vs Script** — Configure `sourceType: "module"` for ESM projects or `"commonjs"` for Node.js projects using `require()`.

- **Feature Detection** — Use `languageOptions.ecmaVersion: "latest"` for modern JavaScript or pin to specific years like `2020` for compatibility.