import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03mx_guyana_pangola_dry_service_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03MX");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://parliament.gov.gy/new2/documents/documents-laid/18804-report_of_british_guiana_1961.pdf#page=106");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.improved_animals_acre_approx*d.natural_acres_per_animal_range[0],60);near(d.improved_animals_acre_approx*d.natural_acres_per_animal_range[1],70);assert.equal(d.irrigation_facilities,false)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
