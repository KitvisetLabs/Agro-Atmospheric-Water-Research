import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03hq_morshed_rice_total_water_and_yield_conflict.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03HQ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.31015/jaefs.2023.4.7");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<4;i++){near(d.common_components_cm.reduce((s,v)=>s+v,0)+d.application_cm*d.irrigation_count[i],d.water_cm[i]);}near(1-d.water_cm[1]/d.water_cm[0],d.t1_total_water_reduction);for(let j=0;j<2;j++){near(d.grain_t_ha[j+2]/d.grain_t_ha[0],d.derived_fraction[j]);near(1-d.derived_fraction[j],d.derived_yield_reduction[j]);assert.ok(Math.abs(d.derived_yield_reduction[j]*100-d.printed_t2_t3_reduction_pct[j])>1);}});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
