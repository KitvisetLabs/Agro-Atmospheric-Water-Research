import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03qw_laos_rice_awd_range_pairing_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03QW");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.aciar.gov.au/sites/default/files/2021-12/cse-2009-004_final_report.pdf#page=47");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<2;i++){near(d.flood_ml_ha_range[i]*1e6*.16,d.flood_l_rai_range[i]);near(d.awd_ml_ha_range[i]*1e6*.16,d.awd_l_rai_range[i]);}near((d.flood_ml_ha_range[0]-d.awd_ml_ha_range[1])/d.flood_ml_ha_range[0]*100,d.cross_extreme_saving_pct_range[0]);near((d.flood_ml_ha_range[1]-d.awd_ml_ha_range[0])/d.flood_ml_ha_range[1]*100,d.cross_extreme_saving_pct_range[1]);assert.equal(d.pairing_known,false);assert.equal(d.actual_local_awg_service,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
