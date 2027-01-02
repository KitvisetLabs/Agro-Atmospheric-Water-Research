import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03lo_modified_wood_measured_night_fraction.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M03LO");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://pmc.ncbi.nlm.nih.gov/articles/PMC13334611/");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.day_ml+d.night_ml,d.total_ml);near(d.night_ml/d.total_ml,d.night_share);near(d.total_ml/d.source_l_kg_day,d.conditional_sorbent_g);for(let i=0;i<2;i++)near(d.scaled_water_ml[i]/d.scaled_masses_g[i],d.scaled_l_kg_day[i]);assert.equal(d.quality_analytes_reported.length,4);assert.equal(d.validated_complete_quality,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
