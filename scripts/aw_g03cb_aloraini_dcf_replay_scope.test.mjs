import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_g03cb_aloraini_dcf_replay_scope.json',import.meta.url),'utf8'));
test('AW-G03CB control 1',()=>{assert.equal(d.reported_capex_components_SAR.reduce((a,b)=>a+b),d.reported_capex_SAR);assert.ok(Math.abs(d.reported_gross_L_year*d.reported_availability/1000-d.conditional_year1_m3)<1e-8);});
test('AW-G03CB control 2',()=>{const years=Array.from({length:d.reported_life_years},(_,i)=>i+1);const pv=d.reported_capex_SAR+d.reported_replacement_SAR/(1+d.reported_discount)**d.reported_replacement_year+years.reduce((a,y)=>a+d.reported_annual_opex_SAR/(1+d.reported_discount)**y,0);const vol=years.reduce((a,y)=>a+d.conditional_year1_m3*(1-d.reported_deg)**(y-1)/(1+d.reported_discount)**y,0);assert.ok(Math.abs(pv-d.conditional_discounted_cost_SAR)<1e-8);assert.ok(Math.abs(vol-d.conditional_discounted_output_m3)<1e-8);assert.ok(Math.abs(pv/vol-d.conditional_LCOW_SAR_m3)<1e-8);});
test('AW-G03CB control 3',()=>{assert.equal(d.actual_accepted_yield,null);assert.equal(d.actual_vendor_cost,null);assert.equal(d.actual_LCOW,null);assert.equal(d.accepted,null);});
