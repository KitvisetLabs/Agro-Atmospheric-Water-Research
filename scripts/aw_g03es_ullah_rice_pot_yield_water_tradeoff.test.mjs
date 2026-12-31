import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03es_ullah_rice_pot_yield_water_tradeoff.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03ES");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://onlinelibrary.wiley.com/doi/10.1111/aab.12463");});
test('source arithmetic and negative controls',()=>{near(d.DDS_grain_g_pot[0]*(1-d.WDS_reduction[0]),62.9);near(d.DDS_grain_g_pot[1]*(1-d.WDS_reduction[1]),57.8);near(d.DDS_grain_g_pot[0]*(1-d.TP_reduction[0]),48.84);near(d.DDS_grain_g_pot[1]*(1-d.TP_reduction[1]),48.96);assert.equal(d.local_crop_daily_water,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
