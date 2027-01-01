import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04ib_aleksic_ion_balance_screen_not_potability.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04IB");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.atmosenv.2009.02.053");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{for(const q of d.cases){if(q.a!==null&&q.c!==null)near(200*Math.abs(q.a-q.c)/(q.a+q.c),q.rpd);const excluded=q.a===null||q.c===null||q.rpd>(Math.max(q.a,q.c)<=d.source_threshold_ueq_l?d.low_rpd_max_pct:d.high_rpd_max_pct);assert.equal(excluded,q.excluded);}assert.equal(d.cases.filter(q=>q.excluded).length,3);assert.equal(d.actual_potability,null);assert.equal(d.actual_water_release,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
