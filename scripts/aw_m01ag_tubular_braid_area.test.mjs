import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01ag_tubular_braid_area.json',import.meta.url),'utf8'));
test('frame area and synthetic cost reversal',()=>{const d=read(),b=d.best_frame,v=b.volume_mL/1000;assert(Math.abs(v/(d.duration_h*b.flux_L_m2_h)-.05)<1e-12);const ctl=b.volume_mL/(1+d.gain_over_raschel_pct/100);assert(Math.abs(ctl-27)<.01);assert(1.4/b.volume_mL>1/ctl);assert(b.id!==d.best_cover_normalized);});
test('no field admission from lab metric',()=>{const d=read();assert(d.test_count===12);assert(d.actual_local_L===null&&d.actual_quality===null&&d.actual_field_life===null&&d.actual_paid_cost===null);});
