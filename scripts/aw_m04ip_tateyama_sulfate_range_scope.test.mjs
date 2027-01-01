import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04ip_tateyama_sulfate_range_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04IP");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://meetingorganizer.copernicus.org/FOGDEW2010/FOGDEW2010-84-1.pdf#page=2");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.nss_sulfate_2008_ueq_l[0]-d.nss_sulfate_2004_ueq_l[1],d.min_between_range_gap);near(d.nss_sulfate_2008_ueq_l[0]/d.nss_sulfate_2004_ueq_l[1],d.conditional_endpoint_ratio);assert.equal(d.weighted_mean_ratio,null);assert.equal(d.local_tank,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
