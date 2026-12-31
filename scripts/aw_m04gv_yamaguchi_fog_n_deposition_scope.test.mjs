import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04gv_yamaguchi_fog_n_deposition_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04GV");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/abs/pii/S016980951400057X");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.samples*d.reported_percent_at_or_above/100,d.conditional_count);assert.ok(!Number.isInteger(d.conditional_count));for(let i=0;i<2;i++){near(d.estimated_growing_season_fog_mm[i]*10,d.conditional_m3_ha[i]);near(d.estimated_growing_season_n_meq_m2[i]*.14,d.conditional_kg_n_ha[i]);}assert.ok(d.highlight_annual_n_meq_m2[1]>d.estimated_growing_season_n_meq_m2[1]);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
