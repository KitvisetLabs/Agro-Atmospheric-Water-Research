import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03pr_pangola_weed_competition_density_control.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03PR");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://dialnet.unirioja.es/descarga/articulo/5039998.pdf#page=8");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.untreated_count_mean/d.sampling_area_m2*10000,d.conditional_untreated_density_ha);near(d.manual_count_mean/d.sampling_area_m2*10000,d.conditional_manual_density_ha);near((1-d.manual_count_mean/d.untreated_count_mean)*100,d.relative_manual_reduction_pct);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
