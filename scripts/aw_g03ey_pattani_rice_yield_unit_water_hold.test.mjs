import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ey_pattani_rice_yield_unit_water_hold.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03EY");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://files.ricethailand.go.th/files/69/documents/page_doc/files-rice-1766129348912.pdf#page=1");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<2;i++)near((d.Thai_AWD_kg_rai[i]/d.Thai_FP_kg_rai[i]-1)*100,d.conditional_yield_gain_pct[i]);assert.equal(d.measured_irrigation_volume,null);assert.equal(d.actual_AWG_delivery,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
