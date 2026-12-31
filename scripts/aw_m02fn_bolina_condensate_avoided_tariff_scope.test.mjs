import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02fn_bolina_condensate_avoided_tariff_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02FN");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://sipe.uniaraguaia.edu.br/index.php/REVISTAUNIARAGUAIA/pt_BR/article/download/614/pdf_12.2/2128");});
test('source arithmetic and negative controls',()=>{near(d.dry_row_L.reduce((a,b)=>a+b,0),1591.8);near(d.wet_row_L.reduce((a,b)=>a+b,0),2713.97);near(d.dry_proj_day_L*d.assumed_work_days-d.dry_proj_month_L,7.16);near(d.wet_proj_day_L*d.assumed_work_days-d.wet_proj_month_L,-.04);near(d.dry_proj_month_L/1000*d.tariff_BRL_m3,11.9385);near(d.wet_proj_month_L/1000*d.tariff_BRL_m3,20.3547);assert.equal(d.actual_marginal_displacement,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
