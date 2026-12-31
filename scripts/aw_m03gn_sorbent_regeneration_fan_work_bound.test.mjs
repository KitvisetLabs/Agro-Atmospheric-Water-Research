import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03gn_sorbent_regeneration_fan_work_bound.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03GN");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.18280/ijht.340115");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{const v=d.airflow_m3_h.map((x,i)=>x*d.regeneration_h[i]);near(v[0],575.3759);near(v[1],821.717);const w=v.map((x,i)=>x*d.pressure_mbar[i]*100/3600);near(w[0],15.98266388888889);near(w[1],91.3018888888889);assert.ok(w[1]>w[0]);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
