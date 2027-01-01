import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01jn_pinche_peru_fog_control_days.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01JN");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.fogquest.org/wp-content/uploads/2022/08/c-Pinche-1989-Fog-as-a-source.pdf#page=4");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{const s=a=>a.reduce((x,y)=>x+y,0);near(s(d.lachay_l),d.printed_lachay_table_l);near(s(d.atiquipa_l),742.5);near(s(d.lachay_l)/d.area_m2/d.control_days[0],d.conditional_control_l_m2_day[0]);near(s(d.atiquipa_l)/d.area_m2/d.control_days[1],d.conditional_control_l_m2_day[1]);near(d.printed_lachay_conclusion_l-d.printed_lachay_table_l,5);assert.ok(d.area_m2!==d.conclusion_area_m2);assert.equal(d.qualified_l,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
