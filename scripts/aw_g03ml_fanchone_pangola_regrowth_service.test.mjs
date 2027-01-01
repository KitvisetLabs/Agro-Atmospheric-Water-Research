import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ml_fanchone_pangola_regrowth_service.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03ML");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.cambridge.org/core/journals/animal/article/abs/comparison-of-intake-and-digestibility-of-fresh-digitaria-decumbens-grass-fed-to-sheep-indoors-or-at-pasture-at-two-different-stages-of-regrowth/7B422A4C19C49BE1E08B6C51FC3BFD40");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.regrowth_days[1]-d.regrowth_days[0],14);near(d.indoor_pasture_omi_ratio[1]/d.indoor_pasture_omi_ratio[0],d.conditional_omi_ratio_of_ratios);near(d.distinct_rams.reduce((a,b)=>a+b,0),20);assert.equal(d.irrigation_l,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
