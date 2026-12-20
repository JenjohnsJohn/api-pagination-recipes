import assert from 'node:assert/strict';
import * as api from './src/index.mjs';
const rows=[{id:2},{id:4},{id:7}];
const first=api.page(rows,null,2);assert.equal(first.next,4);
assert.deepEqual(api.page(rows,first.next,2),{items:[{id:7}],next:null});
assert.throws(()=>api.page(rows.reverse()));
