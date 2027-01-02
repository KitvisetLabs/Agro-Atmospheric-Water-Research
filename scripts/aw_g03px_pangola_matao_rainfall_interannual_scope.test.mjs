import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03px_pangola_matao_rainfall_interannual_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03PX");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://ainfo.cnptia.embrapa.br/digital/bitstream/item/193267/1/Comportamento-de-graminas-perenes.pdf#page=2");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<3;i++)near(d.printed_rain_mm[i]*10000,d.gross_l_ha[i]);near(Math.max(...d.printed_rain_mm)-Math.min(...d.printed_rain_mm),d.range_mm);near(d.range_mm*10000,d.conditional_range_l_ha);assert.ok(d.pangola_iri!==d.taiwan_a24_iri);assert.equal(d.effective_rainfall_mm,null);assert.equal(d.irrigation_mm,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
