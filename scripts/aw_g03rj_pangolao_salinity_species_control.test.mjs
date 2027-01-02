import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03rj_pangolao_salinity_species_control.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03RJ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.scielo.br/j/rbeaa/a/bRbCyJv8z6zcC6C5x9FFzQD/?lang=en");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(1-d.leaf_dm_g_plot[1]/d.leaf_dm_g_plot[0],d.recomputed_loss_fraction);near((d.leaf_fraction[0]-d.leaf_fraction[1])/d.leaf_fraction[0],d.leaf_fraction_relative_loss);assert.ok(d.recomputed_loss_fraction!==d.printed_loss_fraction);assert.equal(d.pangola_identity_match,false);assert.equal(d.local_salinity_setpoint,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
