import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03kl_teitzel_pangola_seasonal_rain_site_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03KL");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://era.dpi.qld.gov.au/id/eprint/11679/1/QJAAS_40%5B1%5D_1983_pp1-14_teitzel.pdf#page=4");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<2;i++){const v=i?d.site2_jul_dec_1972_mm:d.site1_jul_dec_1972_mm;near(v.reduce((a,b)=>a+b,0),d.season_sum_mm[i]);near(d.season_sum_mm[i]*1600,d.conditional_rain_equiv_l_rai[i]);}near(d.conditional_rain_equiv_l_rai[0]-d.conditional_rain_equiv_l_rai[1],d.conditional_difference_l_rai);assert.equal(d.actual_effective_rain_l,null);assert.equal(d.actual_awg_needed_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
