import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03rv_madagascar_rice_percolation_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03RV");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://sri.ciifad.cornell.edu/countries/madagascar/research/Mada_McHugh_Thesis2002.pdf");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near((d.site1_cf_mm-d.site1_awdi_mm)/d.site1_cf_mm*100,d.site1_saving_pct);near((d.site2_cf_mm-d.site2_awdi_mm)/d.site2_cf_mm*100,d.site2_saving_pct);near(d.site1_awdi_yield_t_ha*1000/(d.site1_awdi_mm*10),d.site1_awdi_wp_kg_m3);near(d.site2_awdi_yield_t_ha*1000/(d.site2_awdi_mm*10),d.site2_awdi_wp_kg_m3);assert.equal(d.actual_local_percolation,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
