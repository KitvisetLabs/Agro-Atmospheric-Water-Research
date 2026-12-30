import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02cd_parra_dew_slide_vs_total_scope.json',import.meta.url),'utf8'));
test("source boundary",()=>{const d=read();assert.equal(d.id,"AW-M02CD");assert.ok(d.source.startsWith("https://"));});
test("conditional arithmetic",()=>{const d=read();assert.ok(d.REF.slide_min>d.Dupont.slide_min&&d.REF.collected_L_m2>d.Dupont.collected_L_m2);assert.ok(Math.abs(d.derived.REF_average_L_m2_h-.1045)<1e-12);assert.equal(d.Shydrophilic.reported_collected,null);});
test("accepted unknown",()=>{const d=read();assert.equal(d.accepted,null)});
