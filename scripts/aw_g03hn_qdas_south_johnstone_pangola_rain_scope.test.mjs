import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03hn_qdas_south_johnstone_pangola_rain_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03HN");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://era.dpi.qld.gov.au/id/eprint/10376/1/QDAS_Annual%20Report_1960-1961.pdf#page=15");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.annual_rainfall_under_in*25.4,d.conditional_rain_upper_mm[0]);near(d.spring_3_month_rain_under_in*25.4,d.conditional_rain_upper_mm[1]);near(d.pangola_liveweight_gain_lb_ac_yr*0.45359237/0.40468564224,d.conditional_gain_kg_ha_yr);assert.ok(d.other_site_guinea_centro_lb_ac_yr!==d.pangola_liveweight_gain_lb_ac_yr);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
