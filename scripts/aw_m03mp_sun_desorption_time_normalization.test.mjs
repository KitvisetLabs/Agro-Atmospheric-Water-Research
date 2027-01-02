import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03mp_sun_desorption_time_normalization.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M03MP");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://advanced.onlinelibrary.wiley.com/doi/10.1002/adma.75958");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<2;i++)near(d.normalized_desorption_l_kg_d[i]*d.outdoor_measurement_h/24,d.back_calculated_22h_l_kg[i]);assert.ok(d.back_calculated_22h_l_kg[1]<d.normalized_desorption_l_kg_d[1]);assert.equal(d.actual_recovered_l,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
