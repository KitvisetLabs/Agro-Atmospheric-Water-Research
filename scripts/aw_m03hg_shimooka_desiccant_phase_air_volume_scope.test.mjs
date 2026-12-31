import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03hg_shimooka_desiccant_phase_air_volume_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03HG");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.jstage.jst.go.jp/article/jcej/advpub/0/advpub_07WE193/_pdf#page=3");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{d.airflow_m3_h.forEach((v,i)=>near(v*d.source_phase_min/60,d.conditional_phase_m3[i]));near(d.source_oa_g_kg_da-d.source_ra_g_kg_da,d.source_inlet_difference_g_kg);assert.equal(d.actual_moisture_removed_kg,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
