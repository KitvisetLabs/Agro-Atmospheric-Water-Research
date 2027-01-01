import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04hz_sasakawa_coarse_aerosol_sampling_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04HZ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1029/2002JD002329");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.fog_samples/d.fog_periods,d.average_samples_per_period);near(1-d.coarse_fog_cm3/d.coarse_no_fog_cm3,d.coarse_relative_decrease);near(d.fine_fog_cm3/d.fine_no_fog_cm3-1,d.fine_relative_increase);assert.equal(d.actual_water_treatment_clearance,null);assert.equal(d.independent_campaign_from_2005,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
