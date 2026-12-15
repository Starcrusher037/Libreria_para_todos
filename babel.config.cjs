function transformImportMetaUrl({ types: t }) {
  return {
    visitor: {
      MetaProperty(path) {
        if (
          path.node.meta.name === 'import' &&
          path.node.property.name === 'meta'
        ) {
          const parent = path.parentPath
          if (
            parent.isMemberExpression() &&
            parent.node.property.name === 'url'
          ) {
            parent.replaceWith(
              t.memberExpression(
                t.callExpression(
                  t.memberExpression(
                    t.callExpression(t.identifier('require'), [
                      t.stringLiteral('node:url'),
                    ]),
                    t.identifier('pathToFileURL')
                  ),
                  [t.identifier('__filename')]
                ),
                t.identifier('href')
              )
            )
          }
        }
      },
    },
  }
}

module.exports = {
  presets: [
    ['@babel/preset-env', { targets: { node: 'current' }, modules: 'commonjs' }],
    ['@babel/preset-react', { runtime: 'automatic' }],
  ],
  plugins: [transformImportMetaUrl],
}
