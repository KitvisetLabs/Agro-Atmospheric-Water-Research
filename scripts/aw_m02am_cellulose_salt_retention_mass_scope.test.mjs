import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02am_cellulose_salt_retention_mass_scope.json',import.meta.url),'utf8'));
test('relative composition and absolute mass differ under conditional stable non-salt mass',()=>{const {facts:f,derived:d}=read();assert(Math.abs(f.stabilized_10cycles_g/f.stabilized_24h_g-d.stabilized_uptake_retention)<1e-12);assert(d.stabilized_uptake_retention>d.unstabilized_uptake_retention);assert(Math.abs(d.stabilized_salt_fraction_ratio-.706/.826)<1e-12);assert(d.stabilized_hypothetical_salt_mass_ratio<.51&&d.stabilized_salt_fraction_ratio>.85);assert(d.unstabilized_hypothetical_salt_mass_ratio<.48&&d.unstabilized_salt_fraction_ratio>.75)});
test('cycle is 36 h and support-normalized not full device liquid',()=>{const {facts:f,derived:d,gates:g}=read();assert((f.sorption_h+f.release_h)*f.cycles===360);assert(d.duration_h/24===15);assert(Math.abs(f.stabilized_24h_g/1.5-d.stabilized_uptake_per_calendar_day_g)<1e-12);assert(f.actual_total_dry_mass_end===null&&f.collection_fraction===null);assert(Object.values(g).every(v=>!v))});
