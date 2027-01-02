import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04le_maranhao_physical_quality_annual_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M04LE");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://periodicoscientificos.itp.ifsp.edu.br/index.php/rbic/en/article/download/840/503/4422#page=1");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.source_daily_l*d.days_week*d.weeks_month*d.months_year,d.source_annual_l);near(d.source_hourly_l.reduce((a,b)=>a+b,0),d.total_hourly_rounded_l);near(d.total_hourly_rounded_l*d.source_operating_hours_day-d.source_daily_l,.1);assert.equal(d.microbiology_result,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
