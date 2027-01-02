import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03me_feng_hydrogel_adsorption_vapor_release.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M03ME");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://opus.lib.uts.edu.au/handle/10453/176584");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.conditional_vapor_release_g_g,d.uptake_g_g*d.release_lower_fraction);near(d.conditional_swelling_ratio_pnipam_pdaa,d.swelling_ratio_pnipam/d.swelling_ratio_pdaa);assert.equal(d.collected_liquid_g_g,null)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
