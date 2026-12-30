import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04bl_delta_barrage_sample_and_campaign_scope.json',import.meta.url),'utf8'));
test("count scope",()=>{const d=read();assert.equal(d.fog_samples+d.rain_samples,d.derived.results_total_samples);assert.equal(d.derived.results_total_samples-d.conclusion_mentions_samples,d.derived.conclusion_difference)});
test("pH overlap",()=>{const d=read();assert.equal(Math.max(d.fog_pH_range[0],d.rain_pH_range[0]),d.derived.pH_overlap[0]);assert.equal(Math.min(d.fog_pH_range[1],d.rain_pH_range[1]),d.derived.pH_overlap[1])});
test("campaign mismatch",()=>{const d=read();assert.notEqual(d.installation_period,d.quality_sampling_period);assert.equal(d.actual_paired_yield_quality,null);assert.equal(d.accepted,null)});
