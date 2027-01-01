import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03kc_rungcharoen_highland_rice_irrigation_comparator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03KC");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.tropentag.de/2016/abstracts/links/Rungcharoen_jqsnHFYO.pdf#page=1");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<2;i++)near(d.nonflood_irrig_m3_ha[i]/d.flood_irrig_m3_ha[i],d.ratio_irrig[i]);near(d.nonflood_yield_kg_ha[0]/d.nonflood_irrig_m3_ha[0],.8714476021314387);near(d.flood_yield_kg_ha[1]/d.flood_irrig_m3_ha[1],.20266836086404066);assert.equal(d.actual_awg_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
