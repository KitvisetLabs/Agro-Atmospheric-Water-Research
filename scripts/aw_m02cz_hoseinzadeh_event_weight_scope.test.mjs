import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m02cz_hoseinzadeh_event_weight_scope.json',import.meta.url),'utf8'));
test('AW-M02CZ control 1',()=>{assert.equal(d.reported_location_n.reduce((a,b)=>a+b),d.reported_events);assert.ok(Math.abs(d.reported_location_n.reduce((a,n,i)=>a+n*d.reported_location_means_mL[i],0)/d.reported_events-d.conditional_weighted_location_mean_mL)<1e-8);});
test('AW-M02CZ control 2',()=>{assert.ok(Math.abs((d.reported_mean_mL*d.reported_events-d.reported_outliers_n*d.reported_outlier_each_mL)/(d.reported_events-d.reported_outliers_n)-d.conditional_exclusion_mean_mL)<1e-8);assert.notEqual(d.conditional_exclusion_mean_mL,d.reported_exclusion_mean_mL);});
test('AW-M02CZ control 3',()=>{assert.equal(d.actual_same_weighting,null);assert.equal(d.actual_removal_justification,null);assert.equal(d.actual_net_usable_water,null);assert.equal(d.accepted,null);});
