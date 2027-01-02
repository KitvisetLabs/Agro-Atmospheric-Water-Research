import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01ly_ensenada_fog_abstract_calendar_hold.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M01LY");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://repositorioinstitucional.uabc.mx/server/api/core/bitstreams/536311a7-caa8-41ab-aeb2-61f60d6107a5/content");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.site_daily_l_m2[0],d.site_total_l[0]/d.days_each/d.mesh_each_m2);near(d.site_daily_l_m2[1],d.site_total_l[1]/d.days_each/d.mesh_each_m2);near(d.combined_equal_site_daily_l_m2,(d.site_total_l[0]+d.site_total_l[1])/2/d.days_each/d.mesh_each_m2);near(d.abstract_to_calendar_ratio,d.abstract_daily_l_m2/d.combined_equal_site_daily_l_m2);assert.equal(d.collection_basis,null)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
