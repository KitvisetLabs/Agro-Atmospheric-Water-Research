import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03rx_senegal_rice_unpaired_range_weed_control.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03RX");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://gala.gre.ac.uk/id/eprint/19063/");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<2;i++){assert.equal(d.water_saving_irrig_mm[i]*10000,d.water_saving_irrig_l_ha[i]);assert.equal(d.flood_irrig_mm[i]*10000,d.flood_irrig_l_ha[i]);}near(d.ndiaye_weed_control_dry_t_ha[1]/d.ndiaye_weed_control_dry_t_ha[0],3.7);near(d.ndiaye_weed_control_wet_t_ha[1]/d.ndiaye_weed_control_wet_t_ha[0],3.5);assert.equal(d.paired_pct_saving,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
