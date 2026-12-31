import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04en_kanooni_quality_sar_unit_hold.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04EN");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.2166/ws.2023.217");});
test('source-scope arithmetic and controls',()=>{const [na,ca,mg]=[d.sodium_mg_L,d.calcium_mg_L,d.magnesium_mg_L].map((v,i)=>v/d.equivalent_mass_mg_meq[i]);near(na/Math.sqrt((ca+mg)/2),d.conditional_SAR);assert.equal(d.actual_EC_unit,null);assert.equal(d.actual_crop_clearance,null);assert.equal(d.actual_safe_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
