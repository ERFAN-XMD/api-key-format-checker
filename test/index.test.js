const test=require('node:test');const assert=require('node:assert/strict');const{validateApiKey,maskApiKey}=require('../src');
test('accepts prefixed key',()=>{const r=validateApiKey('sk-live_1234567890ABCDEF',{prefixes:['sk-']});assert.equal(r.ok,true);assert.ok(r.score>50);});
test('masks key',()=>assert.equal(maskApiKey('abcdefghijkl'),'abcd****ijkl'));
