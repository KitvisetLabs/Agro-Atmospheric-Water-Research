import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01al_tpms_coating_drainage_blank.json',import.meta.url),'utf8'));
test('synthetic smaller total can shed more then blank correction can reverse',()=>{const {synthetic:s}=read();assert(s.pretreatment_total>s.posttreatment_total);assert(Math.abs(s.pretreatment_total*s.pre_shed_fraction-s.pre_beaker)<1e-12);assert(Math.abs(s.posttreatment_total*s.post_shed_fraction-s.post_beaker)<1e-12);assert(s.post_beaker>s.pre_beaker);assert(Math.abs(s.post_beaker-s.post_blank-s.post_net)<1e-12);assert(s.post_net<s.pre_net)});
test('source single-run combined conditions and failure boundary',()=>{const {facts:f,gates:g}=read();assert(f.increase_geometry.length+f.decrease_geometry.length===f.geometry_count);assert(f.warmup_min+f.steady_min===f.total_min&&f.runs_per_condition===1);assert(f.cooling_upper_untreated_C!==f.cooling_upper_most_treated_C&&f.schwarz_same_range);assert(f.blank_non_TPMS===null&&f.full_energy===null);assert(f.total_min<f.fan_overheat_beyond_approx_min);assert(Object.values(g).every(v=>!v))});
