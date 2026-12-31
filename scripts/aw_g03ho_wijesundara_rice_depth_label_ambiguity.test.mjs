import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ho_wijesundara_rice_depth_label_ambiguity.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03HO");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.34117/bjdv10n11-014");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<2;i++){near(d.reported_depth_like_feet[i]*304.8,d.conditional_depth_mm[i]);near(d.grain_t_ha[i]*1000/(d.conditional_depth_mm[i]*10),d.conditional_productivity_kg_m3[i]);}near(1-d.reported_depth_like_feet[0]/d.reported_depth_like_feet[1],d.conditional_irr_reduction);near((d.grain_t_ha[0]-d.grain_t_ha[1])*1000,d.grain_difference_kg_ha);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
