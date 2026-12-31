import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04ga_korea_fog_ph_aggregation_ion_mass.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04GA");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://link.springer.com/article/10.1007/s10874-005-9004-8");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(10**(d.mean_ph-d.ph_of_mean_h),d.activity_proxy_ratio);d.ion_ueq_l.forEach((x,i)=>near(x*d.molar_g_mol[i]/d.abs_charge[i]/1000,d.mass_mg_l[i]));assert.equal(d.actual_full_ion_balance,null);assert.equal(d.actual_quality_qualified,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
