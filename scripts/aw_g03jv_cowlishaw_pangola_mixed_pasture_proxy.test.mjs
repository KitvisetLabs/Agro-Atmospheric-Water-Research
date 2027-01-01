import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03jv_cowlishaw_pangola_mixed_pasture_proxy.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03JV");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://journals.sta.uwi.edu/ojs/index.php/ta/article/view/3421");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.calves/d.area_ha,12.371134020618557);near(d.marker_kg_calf_day_trial2/d.herbage_cut_kg_calf_day,1.1555555555555557);assert.ok(d.pangola_fraction[1]<1);assert.equal(d.applied_water_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
