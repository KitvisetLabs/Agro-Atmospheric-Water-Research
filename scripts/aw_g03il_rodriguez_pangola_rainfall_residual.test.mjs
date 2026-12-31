import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03il_rodriguez_pangola_rainfall_residual.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03IL");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://revistas.upr.edu/index.php/jaupr/article/download/10238/8570/9829#page=4");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.rain_y1_mm.reduce((a,b)=>a+b,0),1826);near(d.rain_y2_mm.reduce((a,b)=>a+b,0),1572);near(d.printed_totals_mm[1]-1572,100);near((1826+1572)/2,1699);near(d.pangola_yields_kg_ha_year.reduce((a,b)=>a+b,0)/2,10325);assert.equal(d.actual_irrigation_mm,null);assert.equal(d.actual_awg_increment,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
