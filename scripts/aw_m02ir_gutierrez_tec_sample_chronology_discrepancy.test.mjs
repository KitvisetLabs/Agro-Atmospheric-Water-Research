import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02ir_gutierrez_tec_sample_chronology_discrepancy.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02IR");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.65011/prismaods.v5.i3.300");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<2;i++){near((d.reported_rows[i]-1)*d.interval_s,d.conditional_span_s);near(d.gross_ml[i]*3600/d.table_elapsed_s[i],d.conditional_rate_ml_h[i]);near(d.table_elapsed_s[i]-d.conditional_span_s,d.conditional_table_span_residual_s[i]);}assert.equal(d.actual_raw_trace,null);assert.equal(d.actual_wall_kwh_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
