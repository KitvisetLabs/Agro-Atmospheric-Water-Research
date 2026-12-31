import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03fh_pangola_grazing_rain_unit.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03FH");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://revistas.upr.edu/index.php/jaupr/article/download/10569/8895/10154#page=3");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near((d.rain_total_in[0]+d.rain_total_in[1])/2*2.54,d.conditional_mean_cm);assert.ok(Math.abs(d.conditional_mean_cm-d.prose_mean_cm)>15);near(d.TDN_kg_ha/d.consumed_forage_kg_ha,7836/15329);assert.equal(d.actual_crop_irrigation_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
