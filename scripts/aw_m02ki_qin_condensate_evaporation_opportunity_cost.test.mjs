import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02ki_qin_condensate_evaporation_opportunity_cost.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02KI");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://asme.onlinelibrary.wiley.com/doi/epdf/10.1115/1.4070932");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.reported_max_evaporation_g_s[0]*3.6,d.conditional_max_evaporation_kg_h[0]);near(d.reported_max_evaporation_g_s[1]*3.6,d.conditional_max_evaporation_kg_h[1]);near(d.reported_max_evaporation_g_s[1]/d.reported_max_evaporation_g_s[0],d.conditional_ratio);assert.equal(d.actual_new_water_l,null);assert.equal(d.actual_net_water_to_crop_l,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
