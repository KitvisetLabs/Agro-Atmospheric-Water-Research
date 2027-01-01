import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01jq_escobar_colombia_fog_school.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01JQ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://meetingorganizer.copernicus.org/FOGDEW2010/FOGDEW2010-67.pdf#page=1");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.best_month_rate_l_m2_d*d.large_collector_m2,d.conditional_large_l_d);near(d.altitude_m[1]-d.altitude_m[0],200);assert.equal(d.sfc_count,8);assert.equal(d.actual_large_output_l,null);assert.equal(d.qualified_l,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
