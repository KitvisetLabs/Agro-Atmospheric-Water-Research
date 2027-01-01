import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04jd_mattsson_po_valley_fog_residual_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04JD");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://acp.copernicus.org/articles/25/7973/2025/");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.fog_residual_water_ion_spectra_r**2,d.conditional_r_squared);near(d.fogwater_n2_organic_n_pct/d.ambient_n2_organic_n_pct,d.conditional_fraction_ratio);assert.equal(d.qualified_l,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
