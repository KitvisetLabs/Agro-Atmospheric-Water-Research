import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04bk_choachi_missing_chloride_flag.json',import.meta.url),'utf8'));
test("threshold edge",()=>{const d=read();assert.ok(Math.abs(d.fog_pH-d.pH_range[0]-d.derived.fog_pH_margin)<1e-9);assert.equal(d.fog_phosphate_mg_L,d.historical_phosphate_threshold)});
test("flag and missingness",()=>{const d=read();assert.ok(d.spring_iron_mg_L<d.iron_threshold_mg_L&&d.derived.spring_iron_numeric_pass);assert.equal(d.source_iron_flag,"fail");assert.equal(d.fog_chloride_mg_L,null)});
test("no acceptance",()=>{const d=read();assert.equal(d.derived.spring_turbidity_multiple,d.other_turbidity_NTU/d.historical_turbidity_threshold);assert.equal(d.accepted,null)});
