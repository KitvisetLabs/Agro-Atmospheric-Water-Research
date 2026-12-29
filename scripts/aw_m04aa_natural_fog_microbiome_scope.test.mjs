import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04aa_natural_fog_microbiome_scope.json',import.meta.url),'utf8'));
test('bulk rate conversion and read-share denominator',()=>{const {facts:f,derived:d}=read();assert(Math.abs(f.bulk_incubation_mean_M_s*86400*1e6-d.mean_bulk_uM_day)<1e-12);assert(Math.abs(d.mean_bulk_uM_day-25.056)<1e-9);assert(Math.abs(d.sd_bulk_uM_day-15.552)<1e-9);assert(d.min_relative_read_share_ratio_vs_aerosol_max>46.6);assert(f.natural_events===32)});
test('specific viable count and bulk activity do not qualify water',()=>{const {facts:f,gates:g}=read();assert(f.selective_viable_count_CFU_ml===2620);assert(f.reported_biological_activity_pct===95);assert(f.treated_water_microbiological_result===null);assert(Object.values(g).every(v=>!v))});
