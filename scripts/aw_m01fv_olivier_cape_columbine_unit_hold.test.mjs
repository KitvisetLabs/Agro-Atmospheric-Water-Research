import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01fv_olivier_cape_columbine_unit_hold.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01FV");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.10520/EJC116050");});
test('source arithmetic and negative controls',()=>{near(d.gross_L-d.fog_L,d.rain_L);near(d.fog_L/d.gross_L,d.conditional_fog_fraction);near(d.gross_L/d.days,d.conditional_L_per_day);assert.notEqual(d.conditional_L_per_day,d.reported_L_m2_day);assert.equal(d.actual_corrected_yield,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
