import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04w_mexico_condensate_quality_reuse.json',import.meta.url),'utf8'));
test('reported network raw yield and allocation denominators',()=>{const d=read(),f=d.field,r=d.derived;assert(f.total_raw_L_day/f.units===r.L_unit_day);assert(Math.abs(f.total_raw_L_day/(f.units*f.operation_hours_day)-r.L_unit_hour)<1e-10);assert(Math.abs(r.L_unit_hour/f.nominal_cooling_ton_each-r.L_TR_hour)<1e-10);assert(Math.abs(f.primary_storage_L/f.total_raw_L_day-r.nominal_storage_days)<1e-10);d.synthetic.operating_days_week.forEach((n,i)=>assert(Math.abs(f.irrigation_allocation_L_week/(f.total_raw_L_day*n)-d.synthetic.allocated_fraction[i])<1e-10));assert(d.synthetic.not_measured_displacement);});
test('dry residue is not aqueous elemental concentration and cannot be promoted',()=>{const d=read(),f=d.field;assert(f.residue_recovered_g/f.evaporation_input_L===d.derived.gross_residue_g_L);assert(f.XRF_denominator.includes('not original liquid')&&f.XRF_Fe_relative_pct===9.654);assert(Object.values(d.gates).every(x=>x===false));});
