import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03lv_caro_costas_irrigated_pangola_output_context.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03LV");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.46429/jaupr.v45i1.12110");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.relative_gain,d.pangola_gain_lb_acre_yr/d.guinea_napier_approx_gain_lb_acre_yr);near(d.relative_tdn,d.pangola_tdn_lb_acre_yr/d.guinea_napier_approx_tdn_lb_acre_yr);assert.ok(d.relative_gain<1);assert.ok(d.relative_tdn<1);assert.equal(d.actual_irrigation_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
