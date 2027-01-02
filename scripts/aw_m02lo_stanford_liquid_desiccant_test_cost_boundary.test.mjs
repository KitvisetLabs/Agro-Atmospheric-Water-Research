import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02lo_stanford_liquid_desiccant_test_cost_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M02LO");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://web.stanford.edu/group/me310/Examples/Immerse08_Spring_Doc_10M.pdf#page=78");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.water_g_per_hour_approx*d.test_h,d.conditional_test_water_g);near(d.sec_kwh_l_approx*d.assumed_usd_kwh,d.conditional_energy_cost_usd_l);assert.equal(d.prototype_purity_verified,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
