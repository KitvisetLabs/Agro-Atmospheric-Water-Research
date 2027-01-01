import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03kn_dunsmore_pangola_drainage_and_rotation_context.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03KN");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.tropicalgrasslands.info/public/journals/4/Historic/Tropical%20Grasslands%20Journal%20archive/titles%20only/early%20vol%20pdfs/Vol%203%20No%202/Vol%203%5B2%5D%204%20Dunsmore%20117-121.pdf#page=2");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<2;i++){near(d.regional_mean_annual_rain_in[i]*25.4,d.regional_rain_mm[i]);near(d.regional_rain_mm[i]*1600,d.conditional_rain_equiv_l_rai[i]);}near(d.trial_acres/d.paddocks,d.conditional_mean_acres);assert.equal(d.grazed_days+d.rest_days,d.conditional_cycle_days);assert.equal(d.actual_effective_rain_l,null);assert.equal(d.actual_awg_crop_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
