import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03on_michell_pangola_capital_return_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03ON");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.tropicalgrasslands.info/public/journals/4/Historic/Tropical%20Grasslands%20Journal%20archive/titles%20only/early%20vol%20pdfs/Vol%206%20No%203/Vol%206%5B3%5D%20Paper%203%20Michell.pdf#page=1");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.assumed_block_ha*d.grazing_fraction,d.conditional_grazing_ha);near(Math.round(d.conditional_grazing_ha),d.source_rounded_grazing_ha);near(d.model_irr_pct[1]-d.model_irr_pct[2],d.conditional_difference_lowN_highN_pp);assert.equal(d.actual_water_investment_return,null)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
