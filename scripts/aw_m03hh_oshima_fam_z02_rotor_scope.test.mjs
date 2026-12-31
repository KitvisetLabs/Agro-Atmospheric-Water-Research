import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03hh_oshima_fam_z02_rotor_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03HH");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1252/kakoronbunshu.32.518");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<2;i++){near(d.synthetic_baseline_kg*(1+d.reported_increase_percent[i]/100),d.synthetic_removed_kg[i]);near(d.synthetic_removed_kg[i]*d.synthetic_capture_fraction,d.synthetic_collected_kg[i]);}assert.ok(d.synthetic_collected_kg[1]<d.synthetic_removed_kg[0]);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
