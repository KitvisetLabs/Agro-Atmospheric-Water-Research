import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ez_maelao_rice_blue_vs_total_water_footprint.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03EZ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.rid.go.th/Thaicid/_7_news/doc/05-Proceeding.pdf#page=120");});
test('source arithmetic and negative controls',()=>{for(const v of [d.AWD,d.CF])near(v.green+v.blue+v.gray,v.total);near((d.CF.total-d.AWD.total)/d.CF.total*100,d.conditional_total_reduction_pct);near((d.AWD.blue-d.CF.blue)/d.CF.blue*100,d.conditional_blue_increase_pct);near(d.AWD.blue*d.AWD.yield_t_rai,d.conditional_blue_m3_rai[0]);near(d.CF.blue*d.CF.yield_t_rai,d.conditional_blue_m3_rai[1]);assert.ok(d.AWD.total<d.CF.total&&d.AWD.blue>d.CF.blue);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
