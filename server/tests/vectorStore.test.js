const assert = require('assert');
const path = require('path');
const { VectorStore } = require('../models/vectorStore');

// Use a dedicated test file so we don't touch the real index
const testPath = path.join(__dirname, 'test_vectorStore.json');

(() => {
  const store = new VectorStore(testPath);

  // starts empty or with existing file content; we only care that methods work
  const initialSize = store.size();

  store.add([0, 0], { text: 'a', fileName: 'a.txt' });
  store.add([1, 1], { text: 'b', fileName: 'b.txt' });

  assert.strictEqual(
    store.size(),
    initialSize + 2,
    'VectorStore.size should increase when adding embeddings'
  );

  const results = store.search([0, 0], 1);
  assert(results.length === 1, 'search should return one nearest neighbor');
  assert(
    results[0].metadata.text === 'a',
    'nearest neighbor for [0,0] should be embedding with text "a"'
  );
})();

console.log('vectorStore.test.js passed');


