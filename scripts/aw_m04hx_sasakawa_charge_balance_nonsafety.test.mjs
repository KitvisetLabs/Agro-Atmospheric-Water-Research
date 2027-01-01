import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04hx_sasakawa_charge_balance_nonsafety.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04HX");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.atmosenv.2004.11.039");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.synthetic_anion_ueq_l*d.cation_anion_slope,d.synthetic_cation_ueq_l);near(d.synthetic_anion_ueq_l-d.synthetic_cation_ueq_l,d.synthetic_residual_ueq_l);assert.equal(d.campaign_years.length,4);assert.equal(d.actual_crop_qualified,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
