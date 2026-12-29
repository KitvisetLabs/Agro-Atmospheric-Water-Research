import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_g03r_kc_district_source_gate.json',import.meta.url),'utf8'));
test('literal count and area differences',()=>{const d=read(),w=d.well_counts,a=d.table22_area_rai;assert(w.printed_sum-w.reported===-10&&w.chart_candidate-w.reported===30);assert(Math.abs(a.row_sum-a.reported-9637.81)<1e-9);assert(a.row_sum/a.reported>1.11&&a.row_sum/a.reported<1.12);});
test('yield scope counterexample not corrected data',()=>{const d=read(),p=d.na_phu_literal,y=p.tons/p.area_rai;assert(y>.0415&&y<.0416);assert(p.reported_ton_per_rai/y>9.6&&p.reported_ton_per_rai/y<9.7);assert(d.actual_local_L===null&&d.actual_asset_count===null&&d.actual_site_supply===null&&d.actual_crop_demand===null&&!d.visual_verified);});
