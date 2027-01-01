import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02jp_garcia_moreno_peltier_short_run.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02JP");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://repository.udistrital.edu.co/server/api/core/bitstreams/2a280014-90cc-456b-a746-8152136161a6/content#page=98");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{const s=a=>a.reduce((x,y)=>x+y,0);near(s(d.ml),5.3);near(s(d.minutes),121);near(s(d.ml)*60/s(d.minutes),d.pooled_ml_h);near(d.ml[4]*60/d.minutes[4],4.8);assert.ok(Math.abs(d.ml.map((m,i)=>m*60/d.minutes[i]).reduce((a,b)=>a+b,0)/5-d.pooled_ml_h)>0.1);assert.equal(d.wall_kwh,null);assert.equal(d.qualified_l,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
