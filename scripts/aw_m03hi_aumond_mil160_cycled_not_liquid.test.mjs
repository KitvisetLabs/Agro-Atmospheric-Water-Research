import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03hi_aumond_mil160_cycled_not_liquid.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03HI");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1021/acsomega.5c11973");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<2;i++){assert.equal(d.wet_mg_g[i]-d.remaining_mg_g[i],d.cycled_mg_g[i]);near(d.cycled_mg_g[i]/1000*d.synthetic_mass_kg*d.synthetic_capture_fraction,d.synthetic_collected_kg[i]);}near(d.cycled_mg_g[1]/d.cycled_mg_g[0]-1,d.relative_gain);assert.ok(d.static_mil160_g_kg>d.cycled_mg_g[1]);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
