import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03jn_kumar_composite_peak_adsorption_vs_day.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03JN");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1080/01430750.2017.1392350");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.conditional_one_kg_l_day,d.best_water_ml_kg_day/1000);near(d.conditional_10kg_l_day,d.best_water_ml_kg_day*10/1000);near(d.conditional_peak_adsorbed_kg,d.peak_adsorption_kg_h*d.hypothetical_hours_peak);assert.equal(d.actual_recovery_fraction,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
