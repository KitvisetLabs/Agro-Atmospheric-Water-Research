import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03qp_cauca_pangola_seasonal_mean_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03QP");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://revistas.unal.edu.co/index.php/acta_agronomica/article/download/48269/49502/236320#page=5");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.wet_dm_kg_ha/d.dry_dm_kg_ha,d.wet_dry_dm_ratio);near(100*d.dry_dm_kg_ha/d.dry_fresh_kg_ha,d.conditional_dm_ratio_pct[0]);near(100*d.wet_dm_kg_ha/d.wet_fresh_kg_ha,d.conditional_dm_ratio_pct[1]);assert.equal(d.actual_irrigation_l,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
