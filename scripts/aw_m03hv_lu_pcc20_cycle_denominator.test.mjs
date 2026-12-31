import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03hv_lu_pcc20_cycle_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03HV");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1002/adfm.202505359");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.uptake_g_g[1]/d.uptake_g_g[0],5.43/.99);near(d.daily_g_kg/d.cycles,1417/9);near(d.daily_ml_m2/d.daily_g_kg,.8005645730416373);assert.equal(d.actual_local_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
