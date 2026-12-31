import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04gj_bator_size_fraction_water_composition.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04GJ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://agupubs.onlinelibrary.wiley.com/doi/10.1029/97JD02306");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{assert.ok(d.synthetic_drop_um>d.caltech_small_um[0]&&d.synthetic_drop_um<d.caltech_small_um[1]);assert.ok(d.synthetic_drop_um>d.eth_small_um[1]);near(d.synthetic_vol_l.reduce((a,v,i)=>a+v*d.synthetic_conc_mg_l[i],0)/d.synthetic_vol_l.reduce((a,b)=>a+b),d.synthetic_pooled_mg_l);near(d.synthetic_conc_mg_l.reduce((a,b)=>a+b)/2,d.synthetic_unweighted_mg_l);assert.equal(d.actual_assay,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
