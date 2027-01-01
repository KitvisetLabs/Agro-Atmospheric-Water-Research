import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03ih_wang_hollow_fiber_humidity_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03IH");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1002/adfm.74928");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.uptake_high_g_g/d.uptake_low_g_g,d.uptake_ratio);near(d.reported_water_g_g_day/24,d.conditional_hourly_equivalent);assert.equal(d.tank_qualified_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
