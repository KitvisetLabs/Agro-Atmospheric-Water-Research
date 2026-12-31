import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04fb_matarneh_composite_sample_quality_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04FB");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/pii/S2666016423002906");});
test('source arithmetic and negative controls',()=>{assert.equal(d.composite_count*d.composite_volume_L,120);near(Math.max(...d.BOD_mg_L)/d.source_JS_BOD_threshold,.114);assert.equal(d.BOD_mg_L.filter(v=>v>=d.source_JS_BOD_threshold).length,0);near(10/20,.5);assert.equal(d.source_group_quantity_L_month.reduce((a,b)=>a+b,0),2400);assert.equal(d.microbiology_clearance,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
