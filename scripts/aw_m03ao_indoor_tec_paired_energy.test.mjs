import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03ao_indoor_tec_paired_energy.json',import.meta.url),'utf8'));
test('complete pairs reproduce published supplemental SEC',()=>{const {facts:f,derived:d}=read();const complete=f.day_rows.filter(x=>x.e_kWh!==null);const v=complete.reduce((a,x)=>a+x.v_ml,0)/1000,e=complete.reduce((a,x)=>a+x.e_kWh,0);assert(complete.length===3&&Math.abs(e-1.89)<1e-12);assert(Math.abs(v-.0812)<1e-12);assert(Math.abs(e/v-d.complete_ratio_SEC)<1e-12);assert(Math.abs(e/v-f.reported_SEC)<.01);assert(d.invalid_unpaired_ratio_SEC<17);assert(d.simple_unweighted_daily_SEC>d.complete_ratio_SEC)});
test('nonmatching years and unmeasured usage remain unknown',()=>{const {facts:f,derived:d,gates:g}=read();assert(Math.abs(d.growth_volume_check_L-f.growth_volume_total_L)<.0001);assert(f.growth_year!==f.energy_year);assert(f.growth_power_kWh===null&&f.actual_irrigation_per_pot===null&&f.airflow_moisture_balance===null);assert(Object.values(g).every(v=>!v))});
