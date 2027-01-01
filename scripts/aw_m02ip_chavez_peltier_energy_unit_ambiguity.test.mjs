import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02ip_chavez_peltier_energy_unit_ambiguity.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02IP");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.ecorfan.org/bolivia/researchjournals/Desarrollo_Urbano_y_Sustentable/vol6num19/Revista_de_Desarrollo_Urbano_y_Sustentable_V6_N19.pdf#page=36");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<3;i++){near(d.reported_wh[i]/d.gross_ml[i],d.conditional_wh_per_ml[i]);near(d.reported_wh[i]*d.hours/d.gross_ml[i],d.conditional_if_values_average_w_kwh_l[i]);}assert.equal(d.table_header_ratio_unit,'W/mL');assert.equal(d.actual_wall_kwh_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
