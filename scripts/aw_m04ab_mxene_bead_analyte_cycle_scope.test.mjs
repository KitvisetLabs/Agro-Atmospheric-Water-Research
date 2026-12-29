import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04ab_mxene_bead_analyte_cycle_scope.json',import.meta.url),'utf8'));
test('concentration directions distinct and not mass leached',()=>{const {facts:f,derived:d}=read();assert(d.Li_relative_change<0&&d.Ti_relative_change>0);assert(Math.abs(d.Li_relative_change-(f.water_Li_mg_L[1]/f.water_Li_mg_L[0]-1))<1e-12);assert(Math.abs(d.Ti_relative_change-(f.water_Ti_mg_L[1]/f.water_Ti_mg_L[0]-1))<1e-12);assert(d.Ti_to_Li_ratio_change>2.8&&d.EC_relative<.5);assert(f.bead_Ti_reported_pct>100&&d.Ca_ratio<1)});
test('censored Al, unmatched volumes and unmeasured microbial quality hold',()=>{const {facts:f,gates:g}=read();assert(!f.water_Al_detected&&f.water_Al_LOQ_mg_L>0);assert(f.paired_collected_volume_for_pre_post===null&&f.microbiological_result===null);assert(Object.values(g).every(v=>!v))});
