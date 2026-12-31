import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03io_hu_rice_total_water_equal_grain.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03IO");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.2166/ws.2025.104");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.water_m3_ha[0]/d.water_m3_ha[1],0.8142757674640949);near((d.grain_kg_ha[0]/d.water_m3_ha[0])/(d.grain_kg_ha[1]/d.water_m3_ha[1]),1.0619254429664107);assert.ok(Math.abs((d.grain_kg_ha[0]/d.water_m3_ha[0])/(d.grain_kg_ha[1]/d.water_m3_ha[1])-1.089)>.01);assert.equal(d.actual_AWG_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
