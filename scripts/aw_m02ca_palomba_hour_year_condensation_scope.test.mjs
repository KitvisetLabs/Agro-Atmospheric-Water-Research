import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02ca_palomba_hour_year_condensation_scope.json',import.meta.url),'utf8'));
test("source boundary",()=>{const d=read();assert.equal(d.id,"AW-M02CA");assert.ok(d.source.startsWith("https://doi.org/"));});
test("conditional arithmetic",()=>{const d=read();assert.ok(d.highlights_yearly_L_kg[0]===d.section_6_1_hourly_L_kg[0]);assert.equal(d.derived.conditional_collected_L_kg_year,d.section_6_1_yearly_L_kg*d.reported_condensation_efficiency);assert.ok(Math.abs(d.derived.conditional_heat_kWh_per_collected_L[1]-4)<1e-12);});
test("accepted unknown",()=>{const d=read();assert.equal(d.accepted,null)});
