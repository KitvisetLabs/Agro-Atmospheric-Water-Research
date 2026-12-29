import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03ab_heat_recovery_window.json',import.meta.url),'utf8'));
test('recompute distinct daily and matched-window comparisons',()=>{const d=read(),b=d.recovered_heat_24h_g/d.sorbent_g,s=d.solar_12h_g/d.sorbent_g,q=d.recovered_heat_12h_normalized;assert(Math.abs(b-1.39)<1e-12);assert(Math.abs(s-.64)<1e-12);assert(Math.abs((b/s-1)*100-117.1875)<1e-10);assert(Math.abs((q/s-1)*100-9.375)<1e-10);assert(Math.abs(s+q-d.source_hybrid_proposed_normalized)<1e-12);assert(Math.abs((b-q)/b-.49640287769784175)<1e-12);});
test('incremental cost reversal and evidence hold',()=>{const d=read();assert(1.1/d.recovered_heat_12h_normalized>1/.64);assert(d.active_cooling_present);assert(d.actual_full_paid_energy_kWh===null&&d.actual_field_cost===null&&d.actual_quality===null&&d.actual_local_L===null);});
