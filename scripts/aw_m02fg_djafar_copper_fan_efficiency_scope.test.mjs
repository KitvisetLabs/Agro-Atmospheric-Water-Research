import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02fg_djafar_copper_fan_efficiency_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02FG");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1088/1742-6596/2972/1/012039");});
test('source-scope arithmetic and controls',()=>{for(let i=0;i<4;i++)near(d.reported_water_mL[i]/d.reported_window_h,d.conditional_rate_mL_h[i]);near(d.reported_water_mL[0]/d.reported_water_mL[1],d.conditional_water_ratio_inlet[0]);near(d.reported_water_mL[2]/d.reported_water_mL[3],d.conditional_water_ratio_inlet[1]);near(d.reported_abstract_eff_percent-d.reported_double_inlet_eff_percent,d.conditional_eff_difference_pp);for(let i=0;i<2;i++)near(d.synthetic_energy_inlet_over_no[i]/d.conditional_water_ratio_inlet[0],d.synthetic_sec_ratio[i]);assert.ok(d.synthetic_sec_ratio[0]<1&&d.synthetic_sec_ratio[1]>1);assert.equal(d.actual_lcow,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
