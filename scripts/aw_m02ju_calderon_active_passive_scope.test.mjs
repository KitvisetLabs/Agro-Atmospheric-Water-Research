import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02ju_calderon_active_passive_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02JU");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.jovenesenlaciencia.ugto.mx/index.php/jovenesenlaciencia/es/article/download/4373/3854/14202#page=3");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{assert.equal(d.active_days-d.initial_trial_days,16);assert.equal(d.active_days-d.initial_trial_days-1,15);assert.equal(d.active_days-d.passive_start_delay_days,14);assert.equal(d.passive_observed_ml,0)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
