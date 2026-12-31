import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04gh_anderson_cloud_concentration_loading.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04GH");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/abs/pii/S1352231099001934");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.sites*d.years.length,d.possible_site_year_cells);d.synthetic_lwc_g_m3.forEach((v,i)=>near(v*d.synthetic_ion_mg_l[i]/1000,d.synthetic_air_loading_mg_m3[i]));assert.equal(d.actual_assay,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
