import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03hb_hendy_pangola_rain_season_interaction.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03HB");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.tropicalgrasslands.info/public/journals/4/Historic/Tropical%20Grasslands%20Journal%20archive/titles%20only/early%20vol%20pdfs/Vol%206%20No%201/Vol%206%5B1%5D%20Paper%204%20hendy.pdf#page=3");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.source_rain_in*25.4,d.conditional_rain_mm);near(d.conditional_rain_mm*d.source_fraction_nov_mar,d.conditional_nov_mar_mm);d.dm_lb_ac.forEach((r,i)=>near(r.reduce((a,b)=>a+b,0),d.printed_totals_lb_ac[i]));near(d.printed_totals_lb_ac[4]-d.printed_totals_lb_ac[0],d.difference_high_vs_zero);assert.equal(d.actual_irrigation_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
