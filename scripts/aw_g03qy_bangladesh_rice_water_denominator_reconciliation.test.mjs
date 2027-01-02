import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03qy_bangladesh_rice_water_denominator_reconciliation.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03QY");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.banglajol.info/index.php/BRJ/article/view/20902/14373");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{for(const [i,a] of [d.kurigram_table_water_mm,d.pirgonj_table_water_mm].entries()){near((a[1]-a[0])/a[1]*100,d.conditional_table_reduction_pct[i]);near((a[1]-a[0])*1600,d.conditional_difference_l_rai[i]);assert.ok(d.conditional_table_reduction_pct[i]<d.reported_prose_saving_pct[0]);}assert.equal(d.actual_local_water,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
