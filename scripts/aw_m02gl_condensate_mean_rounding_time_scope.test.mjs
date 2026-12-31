import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02gl_condensate_mean_rounding_time_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02GL");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://eventos.antac.org.br/entac/es/article/download/8721/6610/41251#page=5");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.mean_l_h*d.operating_hours,d.unrounded_daily_l);near(d.mean_l_h*d.operating_hours*d.operating_days,d.unrounded_month_l);near(d.reported_daily_l*d.operating_days,d.reported_monthly_l);near(d.unrounded_month_l-d.reported_monthly_l,d.reported_month_residual_l);near(d.max_hour_mean/d.min_hour_mean,2.21474358974359);assert.equal(d.actual_monthly_delivery,null);assert.equal(d.wall_kwh,null);assert.equal(d.accepted_cost,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
