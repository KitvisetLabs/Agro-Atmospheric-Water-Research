import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04gw_thalmann_fog_wet_ion_flux_ratio.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04GW");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.uni-muenster.de/imperia/md/content/landschaftsoekologie/klima/pdf/2002_thalmann_etal.pdf#page=1");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<3;i++){near(d.swiss_fog[i]/d.swiss_wet[i],d.swiss_ratio[i]);near(d.forest_fog[i]/d.forest_wet[i],d.forest_ratio[i]);}near((d.swiss_fog[1]+d.swiss_fog[2])/(d.swiss_wet[1]+d.swiss_wet[2]),d.swiss_n_ratio);near((d.forest_fog[1]+d.forest_fog[2])/(d.forest_wet[1]+d.forest_wet[2]),d.forest_n_ratio);assert.ok(d.swiss_ratio.every(v=>v<.05));});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
