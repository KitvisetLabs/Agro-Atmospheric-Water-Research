import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03hb_chai_solar_desiccant_moisture_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03HB");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/pii/S0360544222018813");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(1/d.moisture_kg_per_kwh,d.conditional_kwh_per_kg);near(d.humidity_drop_g_per_kg_da*d.synthetic_da_kg/1000,d.synthetic_water_removed_kg);near(d.synthetic_water_removed_kg*d.synthetic_condense_fraction,d.synthetic_collected_kg);assert.equal(d.actual_wall_kwh_per_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
