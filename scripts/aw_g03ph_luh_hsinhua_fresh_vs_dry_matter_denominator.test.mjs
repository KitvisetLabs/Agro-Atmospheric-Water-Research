import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ph_luh_hsinhua_fresh_vs_dry_matter_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03PH");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.moa.gov.tw/redirect_files.php?file_name=vAtQWGEqualWGEqualbqrMluIwPmwPp1yFBz&link=H0KDfU8eocdJwgguyw4l7w9IHro4Lzebf3qIO8QWGEqualWGEqualSy2CPfwoEIlKDfcdK6aMjPwSkZ7QoZu679mh6MugyzbKWGPlusHL#page=31");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<2;i++)near(d.dm_kg_ha_day[i]/d.fresh_kg_ha_day[i],d.conditional_dm_fractions[i]);assert.ok(d.conditional_dm_fractions[1]>d.conditional_dm_fractions[0]);assert.ok(d.cuttings[0]!==d.cuttings[1]);assert.equal(d.visual_table_access,false);assert.equal(d.crude_protein_unit_held,true);assert.equal(d.actual_irrigation_l,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
