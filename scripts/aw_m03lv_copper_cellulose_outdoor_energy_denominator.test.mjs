import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03lv_copper_cellulose_outdoor_energy_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M03LV");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://pubs.acs.org/doi/10.1021/acsami.6c14519");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.reported_l_kg_day*d.reported_kwh_l,d.conditional_kwh_kg_day);assert.ok(d.rh_pct[1]>d.rh_pct[0]);assert.equal(d.energy_boundary_verified,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
