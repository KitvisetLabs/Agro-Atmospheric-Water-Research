import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03gf_pangola_cut_height_rainfall_confound.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03GF");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://revistas.upr.edu/index.php/jaupr/article/download/12112/9952/11748#page=2");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near((d.rain_in[0]-d.rain_in[1])*25.4,d.rain_difference_mm);near(d.low_green_lb_acre_year/d.high_green_lb_acre_year-1,d.green_increase);near(d.low_dry_lb_acre_year/d.high_dry_lb_acre_year-1,d.dry_increase);assert.ok(d.green_increase>d.dry_increase);assert.equal(d.actual_irrigated_l,null);assert.equal(d.actual_awg_delivery,null);assert.equal(d.actual_lcow,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
