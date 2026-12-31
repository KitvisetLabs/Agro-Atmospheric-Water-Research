import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03fj_thai_pangola_sprinkler_clock.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03FJ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://ph02.tci-thaijo.org/index.php/JSET/article/download/260381/174672/1056122#page=3");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{assert.equal(d.blocks*d.treatments,20);near(d.first_dry_kg_subplot*1600/d.subplot_m2,d.first_dry_kg_rai);assert.equal(d.harvest_days[0]/d.nominal_interval_d,d.fixture_event_counts[0]);assert.equal((d.harvest_days[1]-d.harvest_days[0])/d.nominal_interval_d,d.fixture_event_counts[1]);d.fixture_event_counts.forEach((v,i)=>assert.equal(v*d.nominal_min_per_event,d.fixture_total_min[i]));assert.equal(d.actual_irrigation_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
