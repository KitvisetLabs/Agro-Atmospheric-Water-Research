import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ms_hossain_rice_meter_cost_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03MS");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.3390/w14071056");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near((d.cf_m3_ha[0]-d.awd_m3_ha[0])*160,204640);near((d.cf_m3_ha[1]-d.awd_m3_ha[1])*160,171520);near((d.cf_m3_ha[0]+d.cf_m3_ha[1]-d.awd_m3_ha[0]-d.awd_m3_ha[1])/(d.cf_m3_ha[0]+d.cf_m3_ha[1]),2351/9606);near(d.cf_usd_ha-d.awd_usd_ha,120.25)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
