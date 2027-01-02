import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04lv_india_collection_tank_microbe_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M04LV");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.scirp.org/html/1-9403935_97992.htm");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<2;i++)near(d.vashi_total_l[i]/d.vashi_units/d.vashi_hours,d.conditional_l_unit_h[i]);assert.ok(d.tds_mg_l[1]<d.source_tds_limit_mg_l);assert.equal(d.kochi_open_tank_bacteria,true);assert.equal(d.matched_blank,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
