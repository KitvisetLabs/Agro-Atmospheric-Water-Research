import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03fn_jafri_heater_power_label_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03FN");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.30811/jpl.v21i3.3364");});
test('source arithmetic and negative controls',()=>{near(d.max_ml_h/d.reported_max_specific_ml_Wh,d.conditional_implied_system_W);near(d.max_ml_h/d.heater_W[0],d.conditional_heater_only_ml_Wh);near(d.heater_W[1]-d.reported_COP_best_heater_W,d.label_delta_W);assert.equal(d.paired_metric_verified,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
