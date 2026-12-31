import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03fe_thai_rice_rainy_cost_clock.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03FE");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://li01.tci-thaijo.org/index.php/anres/article/download/261287/177360/1015938#page=7");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{d.benefit_USD_ha.forEach((v,i)=>assert.equal(v-d.cost_USD_ha[i],d.profit_USD_ha[i]));near(d.profit_USD_ha[0]/d.cost_USD_ha[0],435/968);assert.ok(Math.abs(d.profit_USD_ha[0]/d.cost_USD_ha[0]-d.reported_BC[0])>.04);near((d.yield_t_ha[2]/d.yield_t_ha[0]-1)*100,15.0655021834061);assert.equal(d.water_volume,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
