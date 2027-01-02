import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03mc_guar_nanocellulose_uptake_vapor_bound.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M03MC");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://pubs.acs.org/doi/abs/10.1021/acsanm.5c02075");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.conditional_release_lower_g_g,d.uptake_g_g*d.released_lower_fraction);near(d.relative_chamber_drop_pct,(d.chamber_start_rh-d.chamber_end_rh)/d.chamber_start_rh*100);assert.equal(d.actual_liquid_recovery_g_g,null)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
