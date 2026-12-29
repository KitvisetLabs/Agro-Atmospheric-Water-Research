import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01aw_peltier_condition_rows.json',import.meta.url),'utf8'));
test('independent condition ordering',()=>{const d=read(),r=d.rows;assert(r[0].rh<r[1].rh&&r[0].l_day>r[1].l_day);assert(r[3].t>r[2].t&&r[3].l_day<r[2].l_day);assert(r[0].t>r[1].t)});test('case count and matched point',()=>{const d=read();assert(d.rows.length===5);assert(d.rows.length!==d.highlight_scenarios);assert(d.rows[0].l_day===d.first_modeled_l_day)});test('no general model validation',()=>{const d=read();assert(d.actual_pair_energy===null);assert(d.actual_accepted===null)})
