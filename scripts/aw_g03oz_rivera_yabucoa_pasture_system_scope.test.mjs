import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03oz_rivera_yabucoa_pasture_system_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03OZ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.researchgate.net/publication/346210220_COMPARISON_OF_GUINEA_GRASS-TROPICAL_KUDZU_PARA_GRASS_PANGOLA_GRASS_AND_ST_AUGUSTINE_GRASS_AS_PASTURE_CROPS_IN_THE_YABUCOA_VALLEY_IN_EASTERN_PUERTO_RICO");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.source_guinea_kudzu_head_acre-d.source_pangola_head_acre,d.conditional_capacity_difference);near(d.source_guinea_kudzu_head_acre/d.source_pangola_head_acre,d.conditional_capacity_ratio);assert.equal(d.actual_irrigation_m3,null);assert.equal(d.actual_water_productivity,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
