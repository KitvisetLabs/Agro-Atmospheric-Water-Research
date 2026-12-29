import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03aa_daytime_film_dew_boundary.json',import.meta.url),'utf8'));
test('area and acceptance crossover',()=>{const d=read(),f=d.film.reported_daytime_g_m2_day/1000,q=d.dew.mean_L_m2;assert(Math.abs(20/f-55.8659217877095)<1e-10);assert(Math.abs(20/q-153.84615384615384)<1e-10);assert(f*.5>q);assert(f*.3<q);assert(Math.abs(q/f-.3631284916201117)<1e-10);});
test('sampled ions are not acceptance',()=>{const d=read();assert(d.dew.winter_samples===30);assert(Math.abs(d.dew.sulfate_meq_L*48.03-26.4165)<1e-10);assert(Math.abs(d.dew.nitrate_meq_L*62-1.86)<1e-10);assert(d.actual_local_L===null&&d.actual_local_acceptance===null&&d.actual_field_cost===null);});
