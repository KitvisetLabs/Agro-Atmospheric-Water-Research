import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04gu_michna_fog_deposition_exposure_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04GU");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/abs/pii/S0169809514000866");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<2;i++){near(d.estimated_high_site_kg_n_ha_y[i]/d.rain_kg_n_ha_y,d.conditional_fog_rain_fraction[i]);near(d.fog_hours[i]*d.sample_possible_fraction[i],d.conditional_sample_hours[i]);}near(d.conditional_sample_hours.reduce((a,b)=>a+b)/d.fog_hours.reduce((a,b)=>a+b),d.conditional_pooled_fraction);assert.ok(d.conditional_pooled_fraction!==.3475);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
