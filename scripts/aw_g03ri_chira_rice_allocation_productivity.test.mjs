import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ri_chira_rice_allocation_productivity.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03RI");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.frontiersin.org/journals/agronomy/articles/10.3389/fagro.2026.1939924/full");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{for(let i=1;i<4;i++){near(1-d.target_m3_ha[i]/d.target_m3_ha[0],d.conditional_reduction[i-1]);near(d.wp_kg_m3[i]/d.wp_kg_m3[0]-1,d.wp_gain[i-1]);}assert.equal(d.site_season_confound,true);assert.equal(d.absolute_local_demand,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
