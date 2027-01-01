import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04ic_saikh_airborne_microbe_denominator_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04IC");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1128/aem.01367-22");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near((d.mean_fog_cells_1e5_m3/d.mean_prefog_cells_1e5_m3-1)*100,d.conditional_fog_vs_pre_pct);near((1-d.mean_postfog_cells_1e5_m3/d.mean_fog_cells_1e5_m3)*100,d.conditional_post_vs_fog_pct);near(d.foggy_morning_1e5_m3/d.typical_morning_1e5_m3,d.conditional_morning_ratio);assert.equal(d.actual_water_cells_ml,null);assert.equal(d.actual_viability,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
