import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03jh_ppu_silica_gel_prototype_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03JH");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://scholar.ppu.edu/items/1d70f058-bc46-481e-a792-9e31f400e480/full");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.prototype_ml_day/d.cycles_day,d.conditional_ml_cycle);near(d.prototype_ml_day/d.sorbent_ml_kg_day,d.conditional_sorbent_kg);near(d.prototype_ml_day/d.goal_ml_day,d.goal_fraction);assert.equal(d.actual_sorbent_kg,null);assert.equal(d.measured_wall_kwh,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
