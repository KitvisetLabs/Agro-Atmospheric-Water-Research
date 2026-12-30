import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01cd_cepeda_paired_fog_dry_month_scope.json',import.meta.url),'utf8'));
test('AW-M01CD source scope',()=>{assert.ok(d.source.startsWith('https://'));assert.equal(d.owner,'Kanutsanan Pongpanna');});
test('AW-M01CD calculated boundaries',()=>{assert.ok(Math.abs(d.derived_dry_gain_pct-27.43484225)<1e-5);assert.equal(d.all[0]-d.with_precip[0],3);assert.equal(d.with_precip[0]-d.exclude_gt20mm[0],11);});
test('AW-M01CD no acceptance promotion',()=>{assert.equal(d.accepted,null);});
