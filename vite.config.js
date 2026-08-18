import { fileURLToPath, URL } from 'node:url'

const sharedModules = (packageName) =>
  fileURLToPath(new URL(`../03-cyworld-project/node_modules/${packageName}`, import.meta.url))

export default {
  resolve: {
    alias: [
      { find: /^react\/jsx-runtime$/, replacement: `${sharedModules('react')}/jsx-runtime.js` },
      { find: /^react\/jsx-dev-runtime$/, replacement: `${sharedModules('react')}/jsx-dev-runtime.js` },
      { find: /^react$/, replacement: sharedModules('react') },
      { find: /^react-dom\/client$/, replacement: `${sharedModules('react-dom')}/client.js` },
      { find: /^react-dom$/, replacement: sharedModules('react-dom') },
    ],
  },
}
