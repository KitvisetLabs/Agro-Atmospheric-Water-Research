import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04fo_fog_dew_sulfate_ratio.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04FO");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://aaqr.org/articles/aaqr-17-01-fog-0033.pdf#page=1");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{assert.equal(d.fog_sample_count+d.dew_sample_count,43);near(d.sulfate_nitrate_ratio.dew/d.sulfate_nitrate_ratio.fog,d.ratio_of_ratios);near(10**(d.pH_mean.dew-d.pH_mean.fog_roof),10**.88);assert.equal(d.qualified_batch,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
