import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ep_chidthaisong_rice_acid_sulfate_input_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03EP");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.tandfonline.com/doi/full/10.1080/00380768.2017.1399044");});
test('source arithmetic and negative controls',()=>{assert.equal(d.dry_count+d.wet_count,d.crop_count);near(d.synthetic_CF_total_L*(1-d.AWD_total_water_reduction),58);near(d.synthetic_CF_total_L*(1-d.AWDS_total_water_reduction),66);near((66-58)/66,8/66);near((60-18)/60,.7);near((60-48)/60,.2);assert.equal(d.local_marginal_AWG_service,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
