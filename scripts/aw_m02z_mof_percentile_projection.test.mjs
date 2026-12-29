import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02z_mof_percentile_projection.json',import.meta.url),'utf8'));
test('material projection arithmetic and ranking',()=>{const d=read(),[co,ni]=d.materials;assert(Math.abs(co.wt_pct_min/100*1440-4.49136)<1e-10);assert(Math.abs(ni.wt_pct_min/100*1440-4.38336)<1e-10);assert(co.reported_kg_kg_day>ni.reported_kg_kg_day);assert(co.projected_kg_L_day===ni.projected_kg_L_day);assert(d.benchmark_projected_MOF303>ni.reported_kg_kg_day);});
test('scale and hypothetical recovery reversal',()=>{const d=read(),[co,ni]=d.materials;assert(Math.abs(ni.reported_kg_kg_day*d.sample_mg/1000-.0438)<1e-10);assert(co.reported_kg_kg_day*.95<ni.reported_kg_kg_day);assert(d.actual_liquid_output_L===null&&d.actual_full_cost===null&&d.actual_quality===null&&d.actual_local_L===null);});
