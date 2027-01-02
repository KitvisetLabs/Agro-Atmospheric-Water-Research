import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03rs_tanzania_rice_saving_sign_audit.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03RS");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.mdpi.com/2073-4395/11/8/1629");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near((d.cf_n60_l_pot-d.awd_n60_l_pot)/d.cf_n60_l_pot*100,d.computed_n60_saving_pct);near((d.cf_n150_l_pot-d.awd_n150_l_pot)/d.cf_n150_l_pot*100,d.computed_n150_saving_pct);assert.ok(d.computed_n150_saving_pct<0&&d.reported_n150_saving_pct>0);near(d.awd_n150_l_pot-d.cf_n150_l_pot,21);assert.equal(d.field_transfer,null);assert.equal(d.verified_sign_correction,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
