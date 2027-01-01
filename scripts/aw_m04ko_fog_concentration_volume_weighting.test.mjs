import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04ko_fog_concentration_volume_weighting.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M04KO");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://link.springer.com/article/10.1023/B:SGEG.0000020842.27516.06");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{const masses=d.fictional_l.map((v,i)=>v*d.fictional_concentration[i]);near(masses.reduce((a,b)=>a+b)/d.fictional_l.reduce((a,b)=>a+b),d.pooled);near(d.fictional_concentration.reduce((a,b)=>a+b)/2,d.unweighted);near(masses[0]/masses.reduce((a,b)=>a+b),d.high_class_mass_fraction);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
