import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read=(n)=>JSON.parse(readFileSync(new URL('../docs/'+n+'.json',import.meta.url),'utf8'));
const close=(a,b,t=1e-8)=>assert(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=t, `mismatch ${a} vs ${b}`);
const strictWeighted=(volumes,values)=>volumes.length===values.length && volumes.length>0 && volumes.every(v=>Number.isFinite(v)&&v>0) && values.every(v=>Number.isFinite(v)&&v>=0) ? volumes.reduce((s,v,i)=>s+v*values[i],0)/volumes.reduce((s,v)=>s+v,0) : null;
const mix=(lo,hi,w)=>Number.isFinite(w)&&w>=0&&w<=1?lo*w+hi*(1-w):null;
test('E030 source, actual device scale, energy and null boundary',()=>{
  const x=read('aw_m01g_hydrogel_scale');
  assert(x.source.doi==='https://doi.org/10.1038/s41467-026-79345-4');
  close(x.field.gross_L_day/x.field.mass_kg_approx,x.field.reported_L_kg_day,.01);
  close(x.field.gross_L_day*x.field.energy_reported_kWh_gross_L,x.derived.reported_energy_times_output_kWh_day);
  close(x.field.reported_L_kg_day/x.theory.liters_per_kg_day,x.derived.field_to_theory_ratio);
  assert(x.field.rh_abstract_pdf_percent!==x.field.rh_body_percent);
  assert(x.actual_local_LCOW===null&&x.actual_quality_gate===null&&x.actual_local_device_output===null);
});
test('E023 paired mass arithmetic and missingness not zero',()=>{
  const x=read('aw_m04c_fraction_quality');
  assert(x.source.authors.includes('Igal Gozlan'));
  for(const r of x.rows){
    close(strictWeighted([r.each_volume_L,r.each_volume_L],[r.first_ug_L,r.second_ug_L]),r.first_two_mean_ug_L);
    close(r.first_ug_L/(r.first_ug_L+r.second_ug_L),r.first_two_mass_share);
    close(r.first_ug_L*r.each_volume_L,r.first_mass_ug);
    assert(r.first_two_mass_share>.85);
  }
  assert(strictWeighted([.005,.005],[3,null])===null);
  assert(strictWeighted([.005,.005,.005],[1,2])===null);
  assert(strictWeighted([0,.005],[1,2])===null);
  close(strictWeighted([.005,.005],[1,0]),.5);
  assert(x.unresolved.whole_cycle_concentration===null&&x.unresolved.actual_LCOW===null);
});
test('E031 conditional observed reversal, hypothetical weighting not time',()=>{
  const x=read('aw_m01h_fog_mesh_context');
  const lo=1+x.reported.raschel_vs_foghatin_low_more_percent/100;
  const hi=1-x.reported.raschel_vs_foghatin_high_less_percent/100;
  close(lo,x.derived.low_ratio);close(hi,x.derived.high_ratio);
  close((1-hi)/(lo-hi),x.derived.synthetic_two_bin_crossover_reference_volume_share);
  for(const r of x.cases)close(mix(lo,hi,r.low_bin_fraction_of_reference_volume),r.synthetic_raschel_to_foghatin_ratio);
  assert(mix(lo,hi,.1)<1&&mix(lo,hi,.5)>1);
  assert(mix(lo,hi,-.1)===null&&mix(lo,hi,null)===null);
  assert(x.actual_local_wind_fog_mix===null&&x.actual_lifetime_LCOW===null);
});
test('E032 gross vs modeled demand and unresolved energy discrepancy',()=>{
  const x=read('aw_g03b_fog_agriculture');
  const labels=[['Alto_Patache','Alto_Patache'],['Falda_Verde_label_Las_Lomitas_data','Falda_Verde']];
  for(const [input,output] of labels){
    const s=x.field_source_gross_yield[input],d=x.derived_cross_month_gross_screen[output];
    close(s.max_modeled_ET/s.annual,d.annual_mean_screen_ratio);
    close(s.max_modeled_ET/s.min_month_mean,d.low_month_screen_ratio);
    close(s.annual/s.min_month_mean,d.ratio_change);
    assert(s.max_ET_month!==s.min_month);
  }
  const p=x.source_power_model;
  assert(2*p.initial_DC_W===p.arithmetic_double_DC_W);
  assert(p.claimed_doubled_DC_W!==p.arithmetic_double_DC_W);
  close(p.claimed_doubled_DC_W/p.initial_DC_W,2.5);
  assert(x.actual_matched_daily_supply_demand===null&&x.actual_farm_LCOW===null);
});
