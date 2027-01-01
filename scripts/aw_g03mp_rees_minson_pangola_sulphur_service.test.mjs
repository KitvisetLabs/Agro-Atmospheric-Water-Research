import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03mp_rees_minson_pangola_sulphur_service.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03MP");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.cambridge.org/core/services/aop-cambridge-core/content/view/A339A1DF9DAC904FBF712CD020942244/S0007114578000872a.pdf/div-class-title-fertilizer-sulphur-as-a-factor-affecting-voluntary-intake-digestibility-and-retention-time-of-pangola-grass-span-class-italic-digitaria-decumbens-span-by-sheep-div.pdf#page=3");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near((d.dm_kg_ha[1]-d.dm_kg_ha[0])/d.dm_kg_ha[0],1240/4040);d.dm_kg_ha.forEach((v,i)=>near(v*d.s_g_kg_dm[i]/1000,d.conditional_s_kg_ha[i]));near(d.adf_g_kg_dm[1]-d.adf_g_kg_dm[0],24);assert.equal(d.irrigation_l,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
