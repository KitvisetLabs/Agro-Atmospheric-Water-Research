import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01mc_kuntur_wasi_event_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M01MC");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://alicia.concytec.gob.pe/vufind/Record/UUPN_9f128e6ef07c180e909ecb4c0a217d89/Details");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.fog_only_l_m2_day/d.general_l_m2_day,d.rate_ratio);near(2*d.general_l_m2_day,d.conditional_2m2_l_day[0]);near(2*d.fog_only_l_m2_day,d.conditional_2m2_l_day[1]);assert.equal(d.calendar_fog_fraction,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
