import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03re_punjab_rice_drainage_and_footprint_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03RE");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://pubmed.ncbi.nlm.nih.gov/40782755/");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{assert.equal(d.unpaired_gap_lower_pp,d.ptr_drainage_fraction_pct[0]-d.dsr_drainage_fraction_pct[1]);assert.equal(d.unpaired_gap_upper_pp,d.ptr_drainage_fraction_pct[1]-d.dsr_drainage_fraction_pct[0]);assert.equal(d.blue_green_grey_footprint_pct.reduce((a,b)=>a+b),100);assert.equal(d.matched_absolute_irrigation_l,null)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
