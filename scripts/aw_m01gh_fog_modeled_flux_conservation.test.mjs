import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01gh_fog_modeled_flux_conservation.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01GH");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.4209/aaqr.2016.11.0481");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{const incident=d.LWC_g_m3.map(v=>v*d.wind_m_s*3600/1000);near(incident[0],2.88);near(incident[1],43.2);near(d.predicted_L_m2_h[0]/incident[0],.22569444444444445);near(d.predicted_L_m2_h[1]/incident[1],.224537037037037);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
