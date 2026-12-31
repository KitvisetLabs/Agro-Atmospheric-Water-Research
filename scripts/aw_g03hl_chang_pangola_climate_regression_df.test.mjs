import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03hl_chang_pangola_climate_regression_df.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03HL");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.tari.gov.tw/scholars/100down/%E5%8F%B0%E8%BE%B2%E7%A0%94%E7%A9%B6/51-1/51-1-2.pdf#page=10");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{assert.equal(d.cuts[0]-d.predictors-d.intercept,d.conditional_df[0]);assert.equal(d.cuts[1]-d.predictors-d.intercept,d.conditional_df[1]);assert.equal(d.cuts.reduce((a,b)=>a+b,0)-d.predictors-d.intercept,d.conditional_df[2]);near(d.pooled_fresh_r2/(1-d.pooled_fresh_r2)*d.conditional_df[2]/d.predictors,d.conditional_f);assert.ok(d.site_dry_r2<d.pooled_fresh_r2);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
