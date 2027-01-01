import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03js_tanachote_rice_multi_intervention_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03JS");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://events.thailandricehub.org/icrf2026/abstract-poster-session?id=113&layout=abstract&view=program");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.dp_ch4_co2e_t_ha+d.dp_n2o_co2e_t_ha,d.dp_total);near(d.fp_ch4_co2e_t_ha+d.fp_n2o_co2e_t_ha,d.fp_total);near(1-(d.dp_total/d.dp_yield_t_ha)/(d.fp_total/d.fp_yield_t_ha),d.conditional_yield_scaled_reduction);assert.ok(d.ghg_monitoring_farms<d.farms);assert.equal(d.actual_irrigation_m3,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
