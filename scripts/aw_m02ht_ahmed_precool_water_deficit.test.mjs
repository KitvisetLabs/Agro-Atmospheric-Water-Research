import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02ht_ahmed_precool_water_deficit.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02HT");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1038/s41598-024-82863-0");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.pad_demand_kg_h[0]-d.condensate_kg_h[1],.38);near(d.pad_demand_kg_h[1]-d.condensate_kg_h[0],1.1);near(d.condensate_kg_h[0]/d.pad_demand_kg_h[1],.35294117647);near(d.condensate_kg_h[1]/d.pad_demand_kg_h[0],.70769230769);assert.equal(d.actual_matched_net_kg_h,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
