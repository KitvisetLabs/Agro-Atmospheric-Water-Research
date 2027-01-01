import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03mn_caro_costas_corozal_pangola_rainfall.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03MN");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://revistas.upr.edu/index.php/jaupr/article/download/10247/8579/9838#page=3");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.monthly_rain_mm.reduce((a,b)=>a+b,0),d.annual_rain_mm);near(d.monthly_rain_mm.slice(4,8).reduce((a,b)=>a+b,0),d.dry_may_aug_mm);near(d.conditional_rai_rain_l,d.annual_rain_mm*1600);near(d.pangola_daily_kg_head*d.heads_ha*365-d.pangola_gain_kg_ha_yr,14.25);assert.equal(d.irrigation_l,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
