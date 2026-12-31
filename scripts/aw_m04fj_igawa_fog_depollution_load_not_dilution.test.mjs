import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04fj_igawa_fog_depollution_load_not_dilution.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04FJ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1021/es970213x");});
test('source arithmetic and negative controls',()=>{near(d.synthetic_fog_L*d.synthetic_fog_mg_L,d.synthetic_load_mg[0]);near(d.synthetic_rain_L*d.synthetic_rain_mg_L,d.synthetic_load_mg[1]);assert.equal(d.synthetic_load_mg[0],d.synthetic_load_mg[1]);assert.equal(d.actual_local_water_quality,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
