import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02gm_condensate_prototype_storage_pv_nameplate.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02GM");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://periodicos.ufes.br/bjpe/pt_BR/article/download/44255/30058");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.panel_v*d.panel_a,d.nominal_panel_w);near(d.nominal_panel_w*d.synthetic_sun_h,d.synthetic_nameplate_wh);near(Math.max(0,d.synthetic_opening_l+d.synthetic_inflow_l-d.synthetic_demand_l-d.storage_l),d.synthetic_overflow_l);assert.equal(d.actual_pump_energy,null);assert.equal(d.actual_autonomy,null);assert.equal(d.actual_delivered_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
