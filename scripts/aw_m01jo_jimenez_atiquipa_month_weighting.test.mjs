import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01jo_jimenez_atiquipa_month_weighting.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01JO");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://cms.fogquest.org/wp-content/uploads/2023/06/i-Jimenez-et-al-2001-Fog-as-a-water.pdf#page=2");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{const a=d.monthly_daily_l_m2;near(a.reduce((x,y)=>x+y,0)/a.length,19.275);near(d.collector_count*d.each_area_m2,d.conditional_area_m2);near(Math.max(...a)/Math.min(...a),48.8/3.1);assert.ok(Math.abs(a.reduce((s,v,i)=>s+v*d.calendar_days[i],0)/d.calendar_days.reduce((x,y)=>x+y,0)-19.275)>0.01);assert.equal(d.qualified_l,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
