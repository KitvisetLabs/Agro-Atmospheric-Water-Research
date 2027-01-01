import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01lf_galapagos_fog_versus_mixed_yield.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M01LF");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.fogquest.org/wp-content/uploads/2024/04/Ecuador-Dominguez-et-al-2019-Evaluacion.pdf#page=24");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.sfc50_mixed_l_m2_day/d.sfc35_mixed_l_m2_day-1,d.mixed_relative_uplift);near(d.sfc50_model_fog_mm_day/d.sfc35_model_fog_mm_day-1,d.model_relative_uplift);assert.ok(d.mixed_relative_uplift!==d.model_relative_uplift);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
