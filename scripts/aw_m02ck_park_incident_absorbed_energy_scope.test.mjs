import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m02ck_park_incident_absorbed_energy_scope.json',import.meta.url),'utf8'));
test('AW-M02CK derived scope',()=>{assert.ok(Math.abs(d.conditional_absorptance-.9493333333)<1e-9);});
test('AW-M02CK distinct endpoint',()=>{assert.ok(Math.abs(d.plateau_loss_pct.reduce((a,b)=>a+b)-100)<1e-9);});
test('AW-M02CK unresolved endpoint',()=>{assert.equal(d.actual_full_system_SEC,null);assert.equal(d.accepted,null);});
