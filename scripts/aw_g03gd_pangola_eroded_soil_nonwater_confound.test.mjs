import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03gd_pangola_eroded_soil_nonwater_confound.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03GD");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://revistas.upr.edu/index.php/jaupr/article/download/6920/5570");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.synthetic_topsoil_dm_kg*d.reported_fertilized_subsoil_topsoil_ratio,d.synthetic_subsoil_dm_kg);near(d.synthetic_topsoil_dm_kg-d.synthetic_subsoil_dm_kg,d.synthetic_gap_kg);near(d.synthetic_gap_kg/d.synthetic_subsoil_dm_kg,d.synthetic_relative_increase);assert.equal(d.actual_irrigated_l,null);assert.equal(d.actual_water_response,null);assert.equal(d.actual_marginal_awg_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
