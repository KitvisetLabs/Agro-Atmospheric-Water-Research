import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03eq_sriphirom_rice_stage_daily_input.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03EQ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.aidic.it/cet/18/63/024.pdf");});
test('source arithmetic and negative controls',()=>{near((d.CF_mm_day[2]-d.AWD_mm_day[2])*1600,2944);near((d.CF_mm_day[3]-d.AWD_mm_day[3])*1600,528);near((d.AWD_mm_day[1]-d.CF_mm_day[1])*1600,112);near((d.CF_mm_day[7]-d.AWD_mm_day[7])*1600,1040);assert.equal(d.local_qualified_increment,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
