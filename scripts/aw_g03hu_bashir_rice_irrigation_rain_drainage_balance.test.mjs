import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03hu_bashir_rice_irrigation_rain_drainage_balance.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03HU");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://pmc.ncbi.nlm.nih.gov/articles/PMC13369150/pdf/#page=8");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<2;i++){for(const t of [d.I1,d.I2]){near(t.ir[i]+t.rain[i],t.total[i]);near(t.etc[i]+t.ds[i]+t.drain[i],t.total[i]);}near(d.I1.ir[i]-d.I2.ir[i],d.ir_reduction_mm[i]);near(d.ir_reduction_mm[i]/d.I1.ir[i],d.ir_fraction[i]);near(d.ir_reduction_mm[i]/d.I1.total[i],d.total_fraction[i]);assert.ok(d.ir_fraction[i]>d.total_fraction[i]);}});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
