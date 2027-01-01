import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04in_beem_cloud_sample_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04IN");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://meetingorganizer.copernicus.org/FOGDEW2010/FOGDEW2010-102-3.pdf#page=1");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.samples/d.flights,d.average_samples_per_flight);near(10**(d.ph_high-d.ph_low),d.hydrogen_activity_ratio);near(d.organic_mass_fraction*d.identified_four_organic_fraction,d.conditional_four_fraction_total_mass);assert.equal(d.local_water_assay,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
