import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03fz_pangola_depth_target_not_metered_irrigation.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03FZ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://nutrition.dld.go.th/images/research/research2549/R4907.pdf#page=5");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{const area=d.plot_size_m[0]*d.plot_size_m[1],n=d.planting_rates*d.reps;near(area,15);assert.equal(n,32);near(area*d.water_depth_target_cm/100,1.5);near(area*d.water_depth_target_cm/100*n,48);near(d.rai_m2*d.water_depth_target_cm/100,160);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
