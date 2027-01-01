import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04ju_igawa_fog_throughfall_pollutant_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04JU");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1021/es0105358");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.fog_duration_fraction*365*24,d.conditional_hours_365d);near(d.synthetic_deposition_ratio/d.source_throughfall_to_rain_water_approx,d.conditional_concentration_ratio);assert.equal(d.actual_concentration_ratio,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
