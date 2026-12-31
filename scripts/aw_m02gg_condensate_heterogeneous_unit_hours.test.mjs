import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02gg_condensate_heterogeneous_unit_hours.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02GG");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://dialnet.unirioja.es/descarga/articulo/5224396.pdf");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.project_evaporators*d.abstract_rate_L_h*d.abstract_hours,6576);near(6576-d.table_total_L_day,2277.9);near(d.table_total_L_day/d.estimated_toilet_L_day,0.7772332730560579);near(d.capex_BRL/d.annual_saving_BRL,4.376246399290937);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
