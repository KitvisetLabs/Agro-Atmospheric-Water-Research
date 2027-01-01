import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03jt_tiwari_desiccant_regeneration_duration.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03JT");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.tandfonline.com/doi/abs/10.1080/01496395.2026.2652496");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near((d.desorb_h[0]-d.desorb_h[1])/d.desorb_h[0],3/7);near(d.rate_kg_h[1]/d.rate_kg_h[0],2);near(d.reported_l_day/d.two_bed_desorption_kg_h,d.conditional_desorb_h);assert.equal(d.wall_kwh,null);assert.equal(d.qualified_l,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
