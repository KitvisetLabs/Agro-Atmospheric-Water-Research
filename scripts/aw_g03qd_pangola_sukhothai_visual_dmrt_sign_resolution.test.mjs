import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03qd_pangola_sukhothai_visual_dmrt_sign_resolution.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03QD");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://nutrition.dld.go.th/images/research/research2551.pdf#page=62");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.dry_matter_last-d.dry_matter_first,d.difference);near(d.difference/d.dry_matter_first,d.relative_difference);assert.equal(new Set(d.groups).size,4);assert.ok(d.thai_abstract!==d.english_abstract);assert.equal(d.raw_anova_p,null);assert.equal(d.independent_replication,false);assert.equal(d.method_interaction,'NS');assert.equal(d.irrigation_volume,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
