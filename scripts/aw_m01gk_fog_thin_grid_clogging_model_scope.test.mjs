import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01gk_fog_thin_grid_clogging_model_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01GK");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/abs/pii/S1383586624028764");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.diameter_um[1]/d.diameter_um[0],100);near(d.spacing_mm[1]/d.spacing_mm[0],3200);near(d.synthetic_passing_ratio*d.synthetic_shade*d.synthetic_capture,d.synthetic_model_eff);near(d.synthetic_model_eff*d.synthetic_actual_drain,d.synthetic_net);assert.ok(d.synthetic_net<d.synthetic_model_eff);assert.equal(d.actual_drain,null);assert.equal(d.actual_collected,null);assert.equal(d.actual_lcow,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
