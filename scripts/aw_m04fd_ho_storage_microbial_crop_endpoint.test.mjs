import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04fd_ho_storage_microbial_crop_endpoint.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04FD");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.2166/wrd.2025.030");});
test('source arithmetic and negative controls',()=>{assert.equal(d.A[1]-d.A[0],d.fails_A);assert.equal(d.B[1]-d.B[0],d.fails_B);near(d.A[0]/d.A[1],12/17);near(d.B[0]/d.B[1],52/53);near(d.coliform_B[0]/d.coliform_B[1],17/53);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
