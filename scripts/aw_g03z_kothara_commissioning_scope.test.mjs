import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_g03z_kothara_commissioning_scope.json',import.meta.url),'utf8'));
test('stage separation',()=>{const d=read();assert(d.commissioned_reported);assert(d.solar_power_planned&&d.pouching_planned);assert(d.actual_sales===null)});test('filter rating versus supply',()=>{const d=read();assert(d.installed_filter_capacity_lower_l_h===100);assert(d.actual_filter_throughput===null);assert(d.actual_accepted_dew===null)});test('conditional throughput only',()=>{const d=read();assert(20/d.installed_filter_capacity_lower_l_h===.2);assert(d.mixed_dew_rain);assert(d.report_year-d.project_year===1)})
