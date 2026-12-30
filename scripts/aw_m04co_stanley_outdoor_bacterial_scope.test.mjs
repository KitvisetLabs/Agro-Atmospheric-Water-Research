import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m04co_stanley_outdoor_bacterial_scope.json',import.meta.url),'utf8'));
test('AW-M04CO control 1',()=>{assert.equal(d.reported_culturable_CFU_mL[1]/d.reported_culturable_CFU_mL[0],d.conditional_max_min_ratio);});
test('AW-M04CO control 2',()=>{assert.equal(d.reported_chemical_samples_n,15);assert.equal(d.actual_microbiological_sample_count,null);assert.equal(d.actual_taxonomic_identity,null);});
test('AW-M04CO control 3',()=>{assert.equal(d.actual_regulatory_clearance,null);assert.equal(d.actual_pair_mapping,null);assert.equal(d.actual_potability,null);assert.equal(d.accepted,null);});
