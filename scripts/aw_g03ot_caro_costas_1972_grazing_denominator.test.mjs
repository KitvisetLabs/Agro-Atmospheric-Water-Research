import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ot_caro_costas_1972_grazing_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03OT");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://dialnet.unirioja.es/servlet/articulo?codigo=10849480&info=resumen");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.reported_daily_gain_lb_head*d.reported_equivalent_steers_acre*365,d.conditional_365d_lb_acre);near(d.conditional_365d_lb_acre-d.reported_annual_gain_lb_acre,d.conditional_rounded_residual_lb);near(d.reported_annual_gain_lb_acre/d.reported_daily_gain_lb_head,d.conditional_implied_head_days);assert.equal(d.actual_irrigation_volume,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
