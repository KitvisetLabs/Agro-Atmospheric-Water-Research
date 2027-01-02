import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01me_reko_parallel_lab_fog.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M01ME");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://cctval.cl/comunicaciones/noticias/cctval-y-reko-water-apuestan-por-innovadora-tecnologia-para-transformar-la-niebla-en-una-solucion-frente-a-la-sequia/");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.active_l_m2_h/d.traditional_l_m2_h,d.ratio);assert.equal(d.field_pilot_result,null);assert.equal(d.wall_energy,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
