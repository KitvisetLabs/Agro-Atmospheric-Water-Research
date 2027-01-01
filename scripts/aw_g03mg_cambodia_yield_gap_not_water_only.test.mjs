import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03mg_cambodia_yield_gap_not_water_only.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03MG");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.fcr.2025.110238");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<2;i++){near(d.actual_yield_mg_ha[i]/d.fraction_simulated_potential[i],d.conditional_simulated_potential_mg_ha[i]);near(d.conditional_simulated_potential_mg_ha[i]-d.actual_yield_mg_ha[i],d.conditional_gap_mg_ha[i]);}near((d.actual_yield_mg_ha[0]/d.actual_yield_mg_ha[1]-1)*100,d.rounded_endpoint_premium_pct);assert.ok(d.rounded_endpoint_premium_pct!==d.reported_nonaromatic_premium_pct);assert.equal(d.actual_marginal_awg_yield,null);assert.equal(d.actual_delivery_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
