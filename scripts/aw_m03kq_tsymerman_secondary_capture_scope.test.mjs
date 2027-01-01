import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03kq_tsymerman_secondary_capture_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03KQ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://patents.justia.com/patent/6336957");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.synthetic_vented_g*d.synthetic_secondary_fraction,d.conditional_secondary_g);near(d.synthetic_primary_g+d.conditional_secondary_g,d.conditional_combined_g);near(d.synthetic_vented_g-d.conditional_secondary_g,d.conditional_remaining_g);near(d.conditional_combined_g+d.conditional_remaining_g,d.synthetic_primary_g+d.synthetic_vented_g);assert.equal(d.actual_secondary_yield,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
