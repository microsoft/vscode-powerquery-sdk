# Build and install from source

Use the Node.js version in `.node-version` for development (including the upgraded
lint-staged tooling's Node.js 22.22.1 minimum on Node.js 22). Run npm commands from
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

The result webview uses React 17 and TypeScript through `ts-loader`, with
`fork-ts-checker-webpack-plugin` providing type checking. Babel is not needed for
application compilation: TypeScript handles JSX and class fields, targeting
ES2020 for the VS Code Chromium webview. Babel packages may still be installed
transitively by `eslint-plugin-react-hooks`; they are not application build or
runtime dependencies.

Webpack CLI commands disable Node.js's native TypeScript stripping so the
registered `ts-node` compiler loads the TypeScript configuration consistently,
including CommonJS globals and extensionless configuration imports.

The dependency review for [#452](https://github.com/microsoft/vscode-powerquery-sdk/pull/452)
keeps TypeScript on 6.0.x, consistent with `microsoft/vscode-powerquery`, because
the TypeScript ESLint parser does not yet support TypeScript 7. Mocha remains on
12.x. ESLint stays on 9.x because the React and import lint plugins do not support
ESLint 10. React and its type packages remain on 17.x to preserve the existing
rendering API; upgrading them requires a separate React migration.

`dotenv-expand` stays on 12.x: version 1000 adds command substitution in `.env`
values, which would change build-time behavior by executing commands. Ordinary
environment-variable expansion does not require that upgrade.