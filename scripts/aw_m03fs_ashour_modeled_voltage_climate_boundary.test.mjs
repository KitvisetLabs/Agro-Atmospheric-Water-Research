import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03fs_ashour_modeled_voltage_climate_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03FS");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/pii/S194439862500195X");});
test('source arithmetic and negative controls',()=>{near(d.modeled_cold_humid_g_h/d.modeled_hot_dry_g_h,2.5);near(d.modeled_cold_humid_g_h*24/1000,1.2);near(d.modeled_hot_dry_g_h*24/1000,.48);near(d.synthetic_air_kg_h*(d.synthetic_outlet_humidity_ratio-d.synthetic_inlet_humidity_ratio),-1);near(d.synthetic_air_kg_h*(d.synthetic_inlet_humidity_ratio-d.synthetic_outlet_humidity_ratio),1);assert.equal(d.actual_wall_SEC,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
