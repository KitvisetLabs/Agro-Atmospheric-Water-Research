import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02cc_rashad_vcr_airflow_absolute_power.json',import.meta.url),'utf8'));
test("source boundary",()=>{const d=read();assert.equal(d.id,"AW-M02CC");assert.ok(d.source.startsWith("https://doi.org/"));});
test("conditional arithmetic",()=>{const d=read();assert.ok(d.higher_SEC_kWh_kg<d.lower_SEC_kWh_kg&&d.derived.higher_conditional_power_W>d.derived.lower_conditional_power_W);assert.ok(Math.abs(d.derived.humid_peak_conditional_W-313.29)<1e-10);assert.equal(d.actual_matched_meter_W,null);});
test("accepted unknown",()=>{const d=read();assert.equal(d.accepted,null)});
