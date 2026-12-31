import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01ga_paramo_mixed_precipitation.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01GA");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://revistas.udca.edu.co/index.php/ruadc/article/download/1994/2613/24581#page=1");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.metered/d.installed,.4);assert.equal(d.metered*d.observation_days,d.potential_meter_days);assert.equal(d.actual_paired_count,null);assert.equal(d.actual_pure_fog_tank_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
