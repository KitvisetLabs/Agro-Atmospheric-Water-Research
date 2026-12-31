import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03gh_pangola_irrigated_forage_species_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03GH");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://acsess.onlinelibrary.wiley.com/doi/10.2134/agronj1959.00021962005100020016x");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.dry_forage_lb_acre_year[2]*.45359237*1600/4046.8564224,d.pangola_kg_rai_year);near(d.dry_forage_lb_acre_year[2]/d.dry_forage_lb_acre_year[0],d.pangola_napier_ratio);near(d.dry_forage_lb_acre_year[2]/d.dry_forage_lb_acre_year[1],d.pangola_guinea_ratio);assert.equal(d.actual_water_input_l,null);assert.equal(d.actual_pangola_water_productivity,null);assert.equal(d.actual_marginal_awg_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
