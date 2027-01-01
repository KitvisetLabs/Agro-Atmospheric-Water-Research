import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ox_rivera_1961_lajas_seasonal_hay_basis.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03OX");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://dialnet.unirioja.es/servlet/articulo?codigo=10850315&info=resumen");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.historical_cut_interval_days*d.reported_applications_per_year,d.conditional_calendar_days);near(d.synthetic_standardized_hay_kg*(1-d.source_hay_moisture_fraction),d.synthetic_dry_matter_kg);near(d.synthetic_standardized_hay_kg*d.source_hay_moisture_fraction,d.synthetic_water_in_hay_kg);assert.ok(d.conditional_calendar_days<365);assert.equal(d.actual_irrigation_volume,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
