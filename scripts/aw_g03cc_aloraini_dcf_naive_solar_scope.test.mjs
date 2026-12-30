import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_g03cc_aloraini_dcf_naive_solar_scope.json',import.meta.url),'utf8'));
test('AW-G03CC control 1',()=>{const ys=Array.from({length:d.reported_life_year},(_,i)=>i+1);const recurring=ys.reduce((a,y)=>a+d.reported_opex_SAR_year/(1+d.reported_discount)**y,0);const vol=L=>ys.reduce((a,y)=>a+L*d.reported_availability/1000*(1-d.reported_deg)**(y-1)/(1+d.reported_discount)**y,0);assert.ok(Math.abs((d.reported_optimal_capex_SAR+d.reported_battery_component_SAR/(1+d.reported_discount)**d.reported_replacement_year+recurring)/vol(d.reported_naive_gross_L_year)-d.conditional_naive_LCOW)<1e-8);assert.ok(Math.abs((d.reported_optimal_capex_SAR-d.reported_battery_component_SAR+recurring)/vol(d.reported_solar_gross_L_year)-d.conditional_solar_LCOW)<1e-8);});
test('AW-G03CC control 2',()=>{assert.ok(Math.abs(1-d.reported_naive_gross_L_year/d.reported_optimal_gross_L_year-d.conditional_relative_reduction)<1e-8);});
test('AW-G03CC control 3',()=>{assert.equal(d.actual_equal_cost_accounting,null);assert.equal(d.actual_accepted_LCOW,null);assert.equal(d.accepted,null);});
