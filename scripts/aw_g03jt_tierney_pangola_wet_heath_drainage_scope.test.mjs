import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03jt_tierney_pangola_wet_heath_drainage_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03JT");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.tropicalgrasslands.info/public/journals/4/Historic/Tropical%20Grasslands%20Journal%20archive/PDFs/Vol_17_1983/Vol_17_03_83_pp132_138.pdf#page=3");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.observed_wet_period_rain_mm/d.reported_mean_multiple,d.conditional_mean_rain_mm);near(d.actual_n_kg_ha[0]/d.intended_n_kg_ha[0],d.application_fraction);near(d.actual_n_kg_ha[1]/d.intended_n_kg_ha[1],d.application_fraction);near(d.highest_stock_kg_dm_ha/d.lowest_stock_kg_dm_ha,d.cross_scope_ratio);assert.equal(d.actual_irrigation_m3,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
