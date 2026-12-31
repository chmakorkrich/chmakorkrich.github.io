// Code is set white on black, with the site's sky blue and straw yellow for the few things worth spotting.
const c = (foreground, scope, fontStyle) => ({ scope, settings: { foreground, ...(fontStyle && { fontStyle }) } });
export default {
  name: 'ink',
  type: 'dark',
  colors: { 'editor.background': '#111214', 'editor.foreground': '#f1f3f4' },
  settings: [
    { settings: { background: '#111214', foreground: '#f1f3f4' } },
    c('#9aa1a7', ['comment', 'punctuation.definition.comment']),
    c('#a4dded', ['string', 'punctuation.definition.string', 'string.regexp', 'support.type.property-name']),
    c('#f0c86e', ['constant.numeric', 'constant.language', 'constant.character', 'constant.other', 'variable.parameter.option', 'constant.other.option']),
    c('#ffffff', ['keyword', 'storage', 'storage.type', 'storage.modifier'], 'bold'),
    c('#f7e3b0', ['entity.name.function', 'support.function', 'entity.name.type', 'entity.name.class', 'entity.name.command']),
    c('#d5dadd', ['variable', 'punctuation', 'meta.brace']),
  ],
};
