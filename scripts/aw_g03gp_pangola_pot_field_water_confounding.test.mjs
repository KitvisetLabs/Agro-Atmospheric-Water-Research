import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03gp_pangola_pot_field_water_confounding.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03GP");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://revistas.upr.edu/index.php/jaupr/article/download/10243/8575#page=12");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.mucara_field_pot_pct.reduce((a,b)=>a+b)/4,d.unweighted_means_pct[0]);near(d.pandura_field_pot_pct.reduce((a,b)=>a+b)/4,d.unweighted_means_pct[1]);assert.notEqual(d.unweighted_means_pct[0],d.mucara_printed_aggregate_pct);assert.notEqual(d.unweighted_means_pct[1],d.pandura_printed_aggregate_pct);assert.equal(d.pot_flood_hours*d.pot_weekly_events,d.conditional_flood_hours_week);assert.equal(d.field_irrigated,false);assert.equal(d.actual_water_volume,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
