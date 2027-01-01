import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01ki_fogquest_chanavaya_conveyance_hold.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01KI");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://cms.fogquest.org/projects/pending-projects/chile/");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.approx_pipeline_km*1000*d.synthetic_currency_per_m,d.conditional_pipeline_currency);near(d.synthetic_gross_l_day*d.synthetic_delivery_fraction,d.conditional_delivered_l_day);assert.equal(d.actual_pipeline_cost,null);assert.equal(d.actual_fog_yield,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
