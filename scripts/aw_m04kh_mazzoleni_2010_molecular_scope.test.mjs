import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04kh_mazzoleni_2010_molecular_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M04KH");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://pubmed.ncbi.nlm.nih.gov/20397689/");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.source_mass_range_da[1]-d.source_mass_range_da[0],d.conditional_span_da);near(d.source_oc_range[1]/d.source_oc_range[0],d.conditional_oc_range_ratio);assert.ok(d.source_average_oc>d.source_oc_range[0]&&d.source_average_oc<d.source_oc_range[1]);assert.equal(d.actual_compound_count,null);assert.equal(d.actual_total_concentration,null);assert.equal(d.suau_original_lab_record,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
