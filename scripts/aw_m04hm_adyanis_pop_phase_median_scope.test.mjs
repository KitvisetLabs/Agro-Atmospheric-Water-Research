import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04hm_adyanis_pop_phase_median_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04HM");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1021/acs.est.5c14333");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.particle_median_pg_L/1000,7.5);near(d.aqueous_median_pg_L/1000,1.3);near(d.particle_median_pg_L/d.aqueous_median_pg_L,75/13);near(d.particle_max_pg_L/1000,71);assert.equal(d.paired_total_median,null);assert.equal(d.qualified_water,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
