import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01jm_eritrea_fog_intensity_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01JM");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://meetingorganizer.copernicus.org/FOGDEW2010/FOGDEW2010-123.pdf#page=1");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.high_printed_l[0]/d.low_l_m2_day[1],d.hypothetical_high_same_unit_ratio_bounds[0]);near(d.high_printed_l[1]/d.low_l_m2_day[0],d.hypothetical_high_same_unit_ratio_bounds[1]);assert.equal(d.high_denominator_confirmed,false);assert.equal(d.annual_service_l,null);assert.equal(d.local_accepted_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
