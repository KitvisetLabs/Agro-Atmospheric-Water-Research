import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01jf_montecinos_fog_event_gutter_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01JF");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.atmosres.2018.04.004");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.events_minutes[1],11*60+40);near(d.hypothetical_gutter_kg[1],d.hypothetical_incoming_kg*d.efficiency_fraction[1]);near(d.hypothetical_gutter_kg[0],0);assert.ok(d.max_lag_minutes>d.isolated_zero_max_minutes);assert.equal(d.actual_event_water_kg,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
