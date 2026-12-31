import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02fr_deng_modular_manufacturing_cost_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02FR");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/abs/pii/S2666998624002849");});
test('source arithmetic and negative controls',()=>{near(d.sorbent_USD/d.estimated_manufacturing_USD,1.11/35.3);near(d.device_L_volume*d.reported_volumetric_kg_L_day,.141);near(d.estimated_manufacturing_USD/(d.reported_peak_collected_g/1000),35.3/.144);near(d.estimated_manufacturing_USD/(d.low_collected_g/1000),35.3/.035);assert.equal(d.actual_LCOW,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
