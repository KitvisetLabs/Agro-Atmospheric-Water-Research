import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04ff_wang_sejila_ion_load_fog_v_rain.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04FF");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.envpol.2019.07.055");});
test('source arithmetic and negative controls',()=>{near(d.reported_fog_mean_cation_meq_L/d.reported_rain_mean_cation_meq_L,d.conditional_cation_ratio);near(d.synthetic_volume_fog_L*d.reported_fog_mean_cation_meq_L,d.synthetic_load_fog_meq);near(d.synthetic_volume_rain_L*d.reported_rain_mean_cation_meq_L,d.synthetic_load_rain_meq);assert.ok(d.synthetic_load_fog_meq<d.synthetic_load_rain_meq);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
