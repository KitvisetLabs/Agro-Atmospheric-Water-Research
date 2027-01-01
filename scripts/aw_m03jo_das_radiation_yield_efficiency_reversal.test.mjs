import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03jo_das_radiation_yield_efficiency_reversal.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03JO");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1007/s10973-021-10558-z");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.relative_low_to_high_yield,d.collector_ml_kg_day[1]/d.collector_ml_kg_day[0]);near(d.relative_low_to_high_beam,d.beam_w_m2[1]/d.beam_w_m2[0]);near(d.relative_low_to_high_efficiency,d.reported_system_efficiency_pct[1]/d.reported_system_efficiency_pct[0]);assert.ok(d.relative_low_to_high_yield<1&&d.relative_low_to_high_efficiency>1);assert.equal(d.actual_qualified_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
