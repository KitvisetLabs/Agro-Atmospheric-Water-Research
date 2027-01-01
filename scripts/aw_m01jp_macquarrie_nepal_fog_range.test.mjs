import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01jp_macquarrie_nepal_fog_range.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01JP");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://ncdf.wpcomstaging.com/wp-content/uploads/2018/07/conf_2001_macquarrie_high_elevation_fw_supply.pdf#page=1");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.naya_min_mean_max_l_m2_d[2]/d.naya_min_mean_max_l_m2_d[0],d.naya_max_min_ratio);near(d.megma_monthly_mean_range_l_m2_d[1]/d.megma_monthly_mean_range_l_m2_d[0],41.8/17.4);near(d.sites_total-d.sites_table,3);assert.ok(d.naya_abstract_start!==d.naya_site_list_start);assert.equal(d.qualified_l,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
