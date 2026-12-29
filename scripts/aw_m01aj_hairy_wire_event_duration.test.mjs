import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01aj_hairy_wire_event_duration.json',import.meta.url),'utf8'));
test('steady rate ratio distinct from early deposition',()=>{const d=read(),l=d.lab.steady_g_hour,r=d.results;assert(Math.abs(l.hairy/l.smooth_outer-r.steady_ratio_outer)<1e-10);assert(Math.abs(l.hairy/l.mesh-r.steady_ratio_mesh)<1e-10);assert(r.steady_ratio_outer!==d.lab.early_deposition_ratio);assert(d.lab.explicit_actual_onset_minutes===null);});
test('short event may reverse steady ranking',()=>{const d=read(),l=d.lab.steady_g_hour,f=d.fixture,r=d.results;f.events_min.forEach((t,i)=>{assert(Math.abs(l.hairy*Math.max(0,t-f.hairy_onset_min)/60-r.hairy_g[i])<1e-10);assert(Math.abs(l.smooth_outer*Math.max(0,t-f.smooth_onset_min)/60-r.smooth_g[i])<1e-10)});assert(r.hairy_g[0]<r.smooth_g[0]&&r.hairy_g[1]>r.smooth_g[1]);assert(Math.abs((l.hairy*f.hairy_onset_min-l.smooth_outer*f.smooth_onset_min)/(l.hairy-l.smooth_outer)-r.break_even_minutes)<1e-9);assert(Object.values(d.gates).every(x=>!x));});
