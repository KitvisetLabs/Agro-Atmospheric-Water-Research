import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03gq_desiccant_multilayer_marginal_fan_cost.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03GQ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/abs/pii/S0960148108001419");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{const a=d.synthetic_uptake_g.slice(0,4).reduce((s,x)=>s+x,0), b=d.synthetic_uptake_g.reduce((s,x)=>s+x,0);assert.equal(d.synthetic_uptake_g.length,d.layers);near(a/1000,d.synthetic_four_kg);near(b/1000,d.synthetic_eight_kg);near(4*d.synthetic_energy_wh_layer/a,d.synthetic_four_wh_g);near(8*d.synthetic_energy_wh_layer/b,d.synthetic_eight_wh_g);near(4*d.synthetic_energy_wh_layer/(b-a),d.synthetic_marginal_wh_g);assert.equal(d.actual_adsorption,null);assert.equal(d.actual_recovered,null);assert.equal(d.actual_lcow,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
