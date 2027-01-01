import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01jb_wrc_bucket_channel_nonindependence.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01JB");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.wrc.org.za/wp-content/uploads/mdocs/902-1-02.pdf");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.tip_l*d.channel_intervals[0],d.channel_nominal_l[0]);near(d.tip_l*d.channel_intervals[1],d.channel_nominal_l[1]);near(d.illustrative_true_tips/d.channel_intervals[0]*d.channel_nominal_l[0],d.channel_reconstructed_l[0]);near(d.illustrative_true_tips/d.channel_intervals[1]*d.channel_nominal_l[1],d.channel_reconstructed_l[1]);near(d.channel_reconstructed_l[0]+d.channel_reconstructed_l[1],d.naive_double_count_l);assert.equal(d.actual_unrecorded_water,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
