import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04am_mof_vcr_humidifier_origin.json',import.meta.url),'utf8'));
test('hypothetical origin lower bound',()=>{const d=read();assert(JSON.stringify(d.synthetic_upper_external_g.map(h=>Math.max(0,d.excess_peak_g-h)))===JSON.stringify(d.synthetic_net_lower_g))});test('sensor not provenance',()=>{const d=read();assert(d.humidifier_some_trials);assert(d.mixed_node_m===.55);assert(d.actual_external_increment_g===null)});test('closure not accepted',()=>{const d=read();assert(d.actual_net_atmospheric_increment_g===null);assert(d.actual_accepted_fraction===null)})
