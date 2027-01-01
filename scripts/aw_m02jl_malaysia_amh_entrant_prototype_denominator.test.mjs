import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02jl_malaysia_amh_entrant_prototype_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02JL");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://authoring.jamesdysonaward.org/en-US/2026/project/atmospheric-moisture-havester");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.gross_ml_day/1000,d.gross_l_day);near(d.gross_ml_day/24,d.calendar_rate_ml_h);near(d.gross_l_day*30,d.conditional_30day_l);assert.equal(d.wall_kwh,null);assert.equal(d.certification,null);assert.equal(d.local_accepted_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
