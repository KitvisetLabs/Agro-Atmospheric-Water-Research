import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01mb_chota_mesh_rank_seasonality.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M01MB");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://unach.edu.pe/rcnorandina/index.php/ciencianorandina/article/view/248");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<3;i++)near(d.rectangular_daily_l[i]/d.mesh_area_m2,d.rectangular_l_m2_day[i]);for(let i=0;i<2;i++)near(d.low_season_l_m2_day[i]*d.mesh_area_m2,d.conditional_low_season_daily_l[i]);assert.ok(d.abstract_volume_rank!==d.abstract_conclusion_rank);assert.equal(d.matched_cost_rank,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
