import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01jj_nepal_kalpokhari_peak_storage_failure.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01JJ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.fogquest.org/wp-content/uploads/2015/08/Nepal_Fog_Report_Finalv2.pdf#page=51");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.peak_l_day/d.mesh_m2,d.peak_l_m2_day);near(d.reservoir_l/d.peak_l_day,d.reservoir_peak_days);assert.equal(d.full_year_delivery_l,null);assert.ok(d.peak_l_day<d.reservoir_l);assert.equal(d.local_accepted_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
