const assert = require('assert');
const { chunkText } = require('../utils/textProcessor');

// Basic chunking behavior
(() => {
  const text = 'Phrase une. Phrase deux. Phrase trois.';
  const chunks = chunkText(text, 10);
  assert(chunks.length >= 2, 'chunkText should split long text into multiple chunks');
})();

// No empty chunks
(() => {
  const chunks = chunkText('   Texte   avec   espaces   ', 5);
  assert(chunks.every((c) => c.length > 0), 'chunkText should not return empty chunks');
})();

console.log('textProcessor.test.js passed');


