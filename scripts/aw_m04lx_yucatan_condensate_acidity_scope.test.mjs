import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04lx_yucatan_condensate_acidity_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M04LX");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.revista.ingenieria.uady.mx/ojs/index.php/ingenieria/article/download/90/107/");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.rate_ml_h.mean/1000,.49706);near(10**(d.ph[1]-d.ph[0]),d.conditional_h_activity_ratio);assert.ok(d.rate_ml_h.mean>d.rate_ml_h.median);assert.equal(d.microbial_test,null);assert.equal(d.metal_panel,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
