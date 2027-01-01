import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03lr_queensland_pangola_excess_water_negative.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03LR");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://era.dpi.qld.gov.au/id/eprint/10387/1/Annual%20Reports_QDPI_1971-1972.pdf#page=28");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.parada_liveweight_lb_acre[0]/d.parada_liveweight_lb_acre[1],d.conditional_area_ratio);for(let i=0;i<2;i++)near(d.parada_liveweight_lb_acre[i]/d.parada_stocking_cows_acre[i],d.conditional_liveweight_per_stocking_unit_lb[i]);assert.equal(d.millaroo_current_amount,null);assert.equal(d.actual_pangola_water,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
