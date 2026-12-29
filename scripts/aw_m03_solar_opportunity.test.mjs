import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03i_solar_opportunity.json',import.meta.url),'utf8'));
const near=(a,b,t=1e-8)=>assert(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=t);
function addOpportunity(base,energy,price){return [base,energy,price].every(v=>Number.isFinite(v)&&v>=0)?base+energy*price:null}
test('source annual alternatives and explicitly zero existing-PV operating charge',()=>{
 const x=read(),r=x.reported_scenario_model;
 for(const z of r.annual_model){near(z.grid_USD_L-z.existing_PV_USD_L,z.grid_less_existing_gap_USD_L);near(z.new_PV_USD_L-z.grid_USD_L,z.new_minus_grid_USD_L);assert(z.new_PV_USD_L>z.grid_USD_L);}
 assert(r.existing_PV_electricity_operating_cost_USD_kWh===0&&r.monthly_analysis_existing_AWG===true);
});
test('synthetic opportunity price can reverse existing-PV rank',()=>{
 const x=read(),s=x.synthetic_opportunity_cost;
 near((s.tropical_grid_USD_L-s.tropical_base_existing_PV_USD_L)/s.assumed_energy_kWh_L,s.tropical_threshold_hypothetical_USD_kWh);
 for(let i=0;i<s.example_opportunity_prices_USD_kWh.length;i++)near(addOpportunity(s.tropical_base_existing_PV_USD_L,s.assumed_energy_kWh_L,s.example_opportunity_prices_USD_kWh[i]),s.example_results[i]);
 assert(s.example_results[0]<s.tropical_grid_USD_L&&s.example_results[2]>s.tropical_grid_USD_L);
 assert(addOpportunity(.02,null,.1)===null&&addOpportunity(.02,.8,null)===null);
 assert(x.actual_local_LCOW===null&&x.actual_local_energy_per_usable_L===null&&x.actual_local_PV_opportunity_price===null);
});
