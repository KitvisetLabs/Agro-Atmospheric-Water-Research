import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04hi_eckardt_namib_event_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04HI");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/pii/S1352231097004986");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.samples/d.events,7/6);assert.equal(d.samples-d.events,1);assert.ok(d.prior_roof_samples+d.prior_rain_gauge_samples!==d.events);assert.equal(d.continuous,false);assert.equal(d.actual_qualified,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
