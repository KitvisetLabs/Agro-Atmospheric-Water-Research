import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03cd_salt_locking_area_energy_boundary.json',import.meta.url),'utf8'));
test("separate uptake denominator",()=>{const d=read();assert.ok(d.derived.conditional_collection_fraction_range[0]<d.derived.conditional_collection_fraction_range[1]);assert.equal(d.actual_paired_recovery,null)});
test("conditional latent flux",()=>{const d=read();assert.ok(Math.abs(d.derived.conditional_latent_kW_m2-3.1*2.45/3.6)<1e-9);assert.ok(d.derived.conditional_equal_area_ratio>2)});
test("not total performance",()=>{const d=read();assert.equal(d.actual_energy_balance,null);assert.equal(d.accepted,null)});
