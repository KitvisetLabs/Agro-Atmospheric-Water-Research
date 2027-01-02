import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01mg_sena_caney_month_rank.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M01MG");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://revistas.sena.edu.co/index.php/gipama/issue/download/390/Revista%20GIPAMA#page=71");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.tree_month_average_l.reduce((a,b)=>a+b,0)/5,d.unweighted_tree_mean);near(d.screen_month_average_l.reduce((a,b)=>a+b,0)/5,d.unweighted_screen_mean);assert.equal(d.tree_month_average_l.filter((v,i)=>v>d.screen_month_average_l[i]).length,d.tree_wins_months);assert.equal(d.screen_month_average_l.filter((v,i)=>v>d.tree_month_average_l[i]).length,d.screen_wins_months);assert.equal(d.area_m2,null);assert.equal(d.isolated_fog_yield_l,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
