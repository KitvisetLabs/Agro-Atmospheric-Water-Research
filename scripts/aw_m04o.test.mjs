import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04o_aerogel_biological_scope.json',import.meta.url),'utf8'));
test('different endpoint and percentage guard',()=>{const d=read(),r=d.synthetic_remaining_shares;assert(d.source_inactivation_strictly_greater);assert(r.every(x=>100*(1-x)>d.reported_inactivation_lower_pct));assert(r[0]>r[1]&&r[1]>r[2]);assert(1-r[0]>.9&&r[0]>0);assert(d.source_cell_growth_reported&&d.source_rat_tissue_damage_absent_reported);assert(!d.source_human_clearance_observed);assert(Math.abs(d.reported_uptake_g_g/d.reported_rate_g_g_h-3.3707865)<.0001);assert(d.reported_RH_pct===95);assert(d.source_full_analyte_panel===null&&d.source_detection_limits===null&&d.source_storage_duration===null&&d.actual_site===null);});
