import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01fk_kumar_saw_wood_area_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01FK");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/pii/S0011916415002544");});
test('source arithmetic and negative controls',()=>{near(d.peak_ml_kg_day*d.nominal_mass_kg,504);near(d.nominal_mass_kg*d.box_area_m2,1.008);near(d.nominal_ml_m2_day*d.box_area_m2,180);near(d.peak_solar_W_m2[0]-d.peak_solar_W_m2[1],8);assert.equal(d.local_yield,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
