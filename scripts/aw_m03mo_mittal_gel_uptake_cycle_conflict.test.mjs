import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03mo_mittal_gel_uptake_cycle_conflict.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M03MO");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.nature.com/articles/s41598-022-08191-3.pdf");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.fig1_nam3_90_g_g/d.fig1_nam3_70_g_g,4.4705882353);assert.ok(d.reported_max_g_g!==d.fig1_nam3_90_g_g);assert.ok(d.methods_cycles!==d.results_cycles);near(d.reported_max_g_g*d.tenth_cycle_retention_pct[0]/100,d.conditional_retained_g_g[0]);near(d.reported_max_g_g*d.tenth_cycle_retention_pct[1]/100,d.conditional_retained_g_g[1]);assert.equal(d.recovered_liquid,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
