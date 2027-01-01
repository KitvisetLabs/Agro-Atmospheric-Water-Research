import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02jq_andrango_lloa_day_night_prototype.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02JQ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://dspace.ups.edu.ec/bitstream/123456789/24430/1/TTS1206.pdf#page=75");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{const s=a=>a.reduce((x,y)=>x+y,0);near(s(d.night_ml),1599.5);near(s(d.day_ml),1182.5);near(s(d.night_ml)/(5*d.hours_per_run),d.conditional_night_ml_h);near(s(d.day_ml)/(5*d.hours_per_run),d.conditional_day_ml_h);near(d.printed_eq9_ml-Math.max(...d.night_ml),5);assert.ok(6000/Math.max(...d.night_ml)>d.printed_eq9_hours);assert.equal(d.qualified_l,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
