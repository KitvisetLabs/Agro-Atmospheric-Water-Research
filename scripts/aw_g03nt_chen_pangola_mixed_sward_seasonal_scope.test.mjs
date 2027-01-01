import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03nt_chen_pangola_mixed_sward_seasonal_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03NT");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.tlri.gov.tw/view.php?id=1388&print=Y&subtheme=&theme=livestock_research");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{assert.equal(100-d.mixed_legume_dm_share_pct[1],d.conditional_nonlegume_pct[0]);assert.equal(100-d.mixed_legume_dm_share_pct[0],d.conditional_nonlegume_pct[1]);near(d.mixed_annual_aboveground_n_kg_ha[0]*.16,d.conditional_n_kg_rai[0]);near(d.mixed_annual_aboveground_n_kg_ha[1]*.16,d.conditional_n_kg_rai[1]);assert.equal(d.actual_pangola_only_yield,null);assert.equal(d.actual_applied_water_l,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
