import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03lu_cellulose_graphite_daily_yield_climate_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M03LU");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://bpb-us-e1.wpmucdn.com/blog.umd.edu/dist/7/477/files/2023/03/1-s2.0-S2211285523002082-main.pdf#page=1");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.nonarid_yield_g_g_day/d.arid_yield_g_g_day,d.conditional_yield_ratio);assert.equal(d.actual_recovery_ratio,null);assert.equal(d.pangola_material,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
