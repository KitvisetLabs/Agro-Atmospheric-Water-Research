import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03eu_rid_phitsanulok_irrigation_rain_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03EU");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://water.rid.go.th/hwm/cropwater/iwmd/db/banner/118.pdf");});
test('source arithmetic and negative controls',()=>{for(const v of [d.CF,d.AWD_cont,d.AWD_twice])near(v.irrig_mm+v.rain_mm,v.total_mm);near(d.CF.irrig_mm-d.AWD_cont.irrig_mm,d.difference_mm);near(d.difference_mm*d.L_per_mm_rai,d.difference_L_rai);near(d.difference_mm/d.CF.irrig_mm,d.irrig_rel);near(d.difference_mm/d.CF.total_mm,d.total_rel);assert.notEqual(d.irrig_rel,d.total_rel);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
