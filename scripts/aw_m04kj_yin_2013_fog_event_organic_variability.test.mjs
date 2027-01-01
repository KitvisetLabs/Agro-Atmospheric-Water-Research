import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04kj_yin_2013_fog_event_organic_variability.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M04KJ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://pubmed.ncbi.nlm.nih.gov/24520725/");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.source_alkane_mature_ng_ml/d.source_alkane_formation_ng_ml,d.conditional_mature_formation_ratio);near(d.source_alkane_mature_ng_ml/d.source_alkane_dissipation_ng_ml,d.conditional_mature_dissipation_ratio);near(d.source_alkane_mature_ng_ml*1000/1000,d.conditional_mature_ug_l);assert.equal(d.actual_site_qualified_water,null);assert.equal(d.suau_original_lab_record,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
