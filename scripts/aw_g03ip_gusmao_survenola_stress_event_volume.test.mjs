import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ip_gusmao_survenola_stress_event_volume.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03IP");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.22319/rmcp.v11i1.4913");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.plot_m2*d.event_mm,26);near(d.plot_m2*d.n_plots*d.event_mm,416);near(d.established_area_m2-d.n_plots*d.plot_m2,6.8);assert.equal(d.actual_event_count,null);assert.equal(d.actual_AWG_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
