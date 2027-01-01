import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04jc_khoury_alsace_phenol_acid_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04JC");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.mdpi.com/2073-4433/15/10/1240");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.target_phenols+d.target_organic_acids,102);near(d.samples*(d.target_phenols+d.target_organic_acids),4284);near(d.site_average_phenols_ug_l[0]/d.site_average_phenols_ug_l[3],d.conditional_site_ratio);assert.ok(d.volume_ml_range[0]<d.volume_ml_range[1]);assert.equal(d.qualified_l,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
