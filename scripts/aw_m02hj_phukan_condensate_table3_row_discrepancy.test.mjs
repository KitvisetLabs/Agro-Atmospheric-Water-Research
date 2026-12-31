import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02hj_phukan_condensate_table3_row_discrepancy.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02HJ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://iarjset.com/wp-content/uploads/2023/09/IARJSET.2023.10905.pdf#page=5");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<4;i++){const s=d.rates_l_h[i].reduce((a,b)=>a+b,0)*d.interval_h;near(s,d.conditional_row_total_l[i]);near(s/12,d.conditional_row_average_l_h[i]);near(s-d.printed_total_l[i],d.residual_l[i]);}near(d.conditional_row_total_l[2]/d.conditional_row_total_l[0]-1,d.conditional_measured_gain_fraction);near(d.printed_total_l[2]/d.printed_total_l[0]-1,d.printed_total_gain_fraction);assert.ok(d.conditional_measured_gain_fraction!==d.printed_total_gain_fraction);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
