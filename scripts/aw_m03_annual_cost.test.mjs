import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03g_annual_energy_cost.json',import.meta.url),'utf8'));
const near=(a,b,t=1e-8)=>assert(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=t);
function aggregate(days) {
 if(!Array.isArray(days)||!days.length||days.some(r=>!Number.isFinite(r.gross)||!Number.isFinite(r.energy)||r.gross<0||r.energy<0))return null;
 const gross=days.reduce((s,r)=>s+r.gross,0),energy=days.reduce((s,r)=>s+r.energy,0);
 return gross>0?energy/gross:null;
}
test('published historical electricity-only fee and range',()=>{
 const x=read(),r=x.reported,d=x.derived;
 near(r.monthly_low_sec_feb_kWh_L*r.source_tariff_USD_kWh,d.feb_electricity_cost_USD_L);
 near(r.monthly_max_sec_may_kWh_L*r.source_tariff_USD_kWh,d.may_electricity_cost_USD_L);
 near(r.year_average_sec_kWh_L*r.source_tariff_USD_kWh,d.year_electricity_cost_USD_L);
 assert(Math.abs(d.feb_electricity_cost_USD_L-r.feb_price_USD_L)<.005);
 assert(Math.abs(d.may_electricity_cost_USD_L-r.may_price_USD_L)<.005);
 assert(Math.abs(d.year_electricity_cost_USD_L-r.year_average_reported_price_USD_L)<.005);
 near(r.monthly_max_sec_may_kWh_L/r.monthly_low_sec_feb_kWh_L,d.may_to_feb_SEC);
 near(r.rated_power_W*24/1000,d.rated_constant_24h_kWh);
 assert(r.zero_output_days_january===2&&r.zero_day_energy_kWh===null);
});
test('ratio of total energy to total gross volume, zero days and missingness',()=>{
 const x=read();for(const z of x.synthetic_aggregation){let actual=aggregate(z.days);if(z.expect===null)assert(actual===null);else near(actual,z.expect);}
 assert(aggregate([{gross:-1,energy:1}])===null);
 assert(x.actual_annual_energy_total===null&&x.actual_annual_water_total===null&&x.actual_LCOW===null);
});
