import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ec_moroizumi_soil_upflux_crop_comparator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03EC");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.agwat.2008.07.007");});
test('source-scope arithmetic and controls',()=>{for(let i=0;i<2;i++)near(d.study_ET_mm_d[i]*1600,d.conditional_ET_L_rai_d[i]);near(d.study_dry_upflow_mm*1600,d.conditional_upflow_L_rai);near(d.study_dry_upflow_mm_d*1600,d.conditional_upflow_L_rai_d);near(d.study_dry_upflow_mm/d.study_dry_upflow_mm_d,d.conditional_duration_d);near(d.pangola_historical_event_L_rai/1600,d.conditional_event_mm);assert.equal(d.actual_crop_deficit_L,null);assert.equal(d.actual_AWG_field_supply_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
