# Build and install from source

Use the Node.js version in `.node-version` for development. Run npm commands from
the repository root; the webview is installed through the root npm workspace and
lockfile.

Install project dependencies:

```msdos
npm install
```

Build the project and create the vsix installer (`npx vsce package`):

```msdos
npm run vsix
```

Install the extension from the command line (`code --install-extension <pqsdk.vsix>`):

```msdos
npm run code-install
```

## Webview toolchain

The result webview uses React and TypeScript through `ts-loader`, with
`fork-ts-checker-webpack-plugin` providing type checking. TypeScript handles JSX
and class fields, targeting ES2020 for the VS Code Chromium webview.

Webpack CLI commands disable Node.js's native TypeScript stripping so the
registered `ts-node` compiler loads the TypeScript configuration consistently,
including CommonJS globals and extensionless configuration imports.
