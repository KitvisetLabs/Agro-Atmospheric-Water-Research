import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01hn_knapczyk_harp_matched_rate.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01HN");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1557/s43579-026-01069-9");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.hybrid_g_cm2_h/d.tpu_g_cm2_h-1,1.1/.71-1);assert.ok(Math.abs(d.hybrid_g_cm2_h/d.tpu_g_cm2_h-1-d.printed_gain)>.01);near(d.hybrid_hysteresis_deg/d.tpu_hysteresis_deg,9.8/19.73);assert.equal(d.local_flux,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
