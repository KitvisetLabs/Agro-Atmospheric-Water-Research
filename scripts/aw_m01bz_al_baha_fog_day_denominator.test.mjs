import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01bz_al_baha_fog_day_denominator.json',import.meta.url),'utf8'));
test("source boundary",()=>{const d=read();assert.equal(d.id,"AW-M01BZ");assert.ok(d.source.startsWith("https://doi.org/"));});
test("conditional arithmetic",()=>{const d=read();assert.equal(d.derived.campaign_days,d.weeks*7);assert.equal(d.derived.conditional_total_L_m2,d.fog_days*d.estimated_fog_day_L_m2);assert.ok(Math.abs(d.derived.conditional_calendar_L_m2_day-12/49)<1e-12);});
test("accepted unknown",()=>{const d=read();assert.equal(d.accepted,null)});
