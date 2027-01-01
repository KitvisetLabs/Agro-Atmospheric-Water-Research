import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ke_phormmard_rice_rain_and_irrigation_denominators.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03KE");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.34044/j.anres.2021.56.1.17");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{assert.equal(d.awd_irrig_m3_ha+d.rain_m3_ha,d.awd_total_m3_ha);assert.equal(d.flood_irrig_m3_ha+d.rain_m3_ha,d.flood_total_m3_ha);near(1-d.awd_irrig_m3_ha/d.flood_irrig_m3_ha,.296);near(1-d.awd_total_m3_ha/d.flood_total_m3_ha,.28871288673871487);near(d.breeding_line_mean_t_ha/d.parent_mean_t_ha-1,.37461300309597534);assert.equal(d.actual_awg_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
