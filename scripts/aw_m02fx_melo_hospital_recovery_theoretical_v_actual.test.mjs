import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02fx_melo_hospital_recovery_theoretical_v_actual.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02FX");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://publicacoes.amigosdanatureza.org.br/index.php/forum_ambiental/en/article/download/3915/3775/8783#page=2");});
test('source arithmetic and negative controls',()=>{near(d.modelled_daily_L*d.days/1000,d.conditional_m3);assert.equal(Math.round(d.conditional_m3*100)/100,d.modelled_m3);assert.equal(d.actual_matching_period_fraction,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
