import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02gk_condensate_hourly_spread_not_daily.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02GK");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.5902/2179460X87077");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.max_mL_per_hour/d.min_mL_per_hour,7.714285714285714);near(d.mean_mL_per_hour*d.synthetic_hours/1000,13.296);near(d.min_mL_per_hour*d.synthetic_hours/1000,2.8);near(d.max_mL_per_hour*d.synthetic_hours/1000,21.6);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
