import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03gi_desiccant_effectiveness_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03GI");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/pii/S0360544210004226");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.dehumidification_effectiveness*d.humidification_effectiveness,d.conditional_serial_product);near(d.air_mass_flow_kg_s*3600,79.2);assert.equal(d.actual_water_recovery,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
