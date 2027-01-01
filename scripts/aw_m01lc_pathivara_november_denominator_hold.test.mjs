import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01lc_pathivara_november_denominator_hold.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M01LC");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.fogquest.org/wp-content/uploads/2015/08/Nepal_Fog_Report_Finalv2.pdf#page=106");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.nov_daily_l*12,d.conditional_day12_l);near(d.nov_daily_l*30,d.conditional_day30_l);near(d.p107_total_l-d.p105_total_l,d.total_discrepancy);near(d.nov_monthly_p107_l-d.nov_monthly_p105_l,d.total_discrepancy);assert.ok(d.nov_monthly_p105_l!==d.conditional_day12_l);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
