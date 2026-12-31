import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03it_ladeira_irrigation_fertilizer_interaction.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03IT");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://revistaceres.ufv.br/ceres/article/view/6477");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.plot_dims_m[0]*d.plot_dims_m[1],27);near(d.dry_aggregate_t_ha[1]-d.dry_aggregate_t_ha[0],1.3);near(d.dry_aggregate_t_ha[2]-d.dry_aggregate_t_ha[0],1.7);near(d.dry_aggregate_t_ha[3]-d.dry_aggregate_t_ha[1]-d.dry_aggregate_t_ha[2]+d.dry_aggregate_t_ha[0],1.5);assert.equal(d.pangola_only_water_response,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
