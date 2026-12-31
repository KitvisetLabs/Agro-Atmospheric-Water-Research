import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01gj_fog_clog_deposition_drainage_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01GJ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://arxiv.org/pdf/2401.05284");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.synthetic_st[0]/(Math.PI/2+d.synthetic_st[0]),d.synthetic_deposition[0]);near(d.synthetic_st[1]/(Math.PI/2+d.synthetic_st[1]),d.synthetic_deposition[1]);assert.ok(d.synthetic_st.every(x=>x<=d.st_boundary));near(d.synthetic_deposition[1]*d.synthetic_aero*d.synthetic_drain,d.synthetic_net);assert.ok(d.synthetic_net<d.synthetic_deposition[1]);assert.equal(d.actual_drainage,null);assert.equal(d.actual_collected,null);assert.equal(d.actual_lcow,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
