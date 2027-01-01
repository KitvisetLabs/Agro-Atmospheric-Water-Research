import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02jw_oviedo_precool_energy_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02JW");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://repositorio.uniautonoma.edu.co/bitstream/handle/123456789/350/T%20E-M%20034%202016.pdf?isAllowed=y&sequence=1");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.cool_kwh+d.condense_kwh,2.6495);near((d.cool_kwh+d.condense_kwh)*d.tariff_cop_kwh,728.34755);near(d.condensate_ml[0]/(d.cool_hours+d.condense_hours),90/21);near((d.condensate_ml[3]/d.condensate_ml[0]-1)*100,44.44444444444444)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
