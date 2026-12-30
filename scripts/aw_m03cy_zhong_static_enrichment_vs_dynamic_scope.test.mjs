import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m03cy_zhong_static_enrichment_vs_dynamic_scope.json',import.meta.url),'utf8'));
test('AW-M03CY control 1',()=>{assert.ok(Math.abs(d.reported_Cl_C_ratios[0]/d.reported_Cl_C_ratios[1]-d.conditional_surface_enrichment)<1e-8);});
test('AW-M03CY control 2',()=>{assert.ok(Math.abs(d.reported_saline_uptake_rate/d.reported_deliquescence_rate-d.conditional_distinct_rate_ratio)<1e-8);});
test('AW-M03CY control 3',()=>{assert.equal(d.accepted,null);assert.equal(d.actual_temporal_migration,null);assert.equal(d.actual_integrated_rate_decomposition,null);});
