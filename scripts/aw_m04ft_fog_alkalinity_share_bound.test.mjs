import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04ft_fog_alkalinity_share_bound.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04FT");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://pubmed.ncbi.nlm.nih.gov/17294279/");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.total_ion_pct.reduce((a,b)=>a+b,0),84);near(100-d.total_ion_pct.reduce((a,b)=>a+b,0),16);near(10**(d.pH_max-d.pH_min),10**.6);near(d.neutralization_factors[0]/d.neutralization_factors[1],5);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
