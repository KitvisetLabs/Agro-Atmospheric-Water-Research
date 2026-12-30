import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m02cu_public_grid_joint_machine_window_scope.json',import.meta.url),'utf8'));
test('AW-M02CU control 1',()=>{const stats=(a,b)=>{let x=0,y=0,j=0,k=0,m=0;for(let i=0;i<a.length;i++){assert.ok(Number.isFinite(a[i])&&Number.isFinite(b[i]));if(a[i]>20)x++;if(b[i]>300)y++;if(a[i]>20&&b[i]>300){j++;k++;m=Math.max(m,k)}else k=0}return [a.length,x,y,j,m]};assert.deepEqual(stats(d.era5.dew_C,d.era5.radiation_W_m2_preceding_mean),[24,19,9,7,6]);assert.deepEqual(stats(d.power.dew_C,d.power.radiation_Wh_m2),[24,13,9,0,0]);});
test('AW-M02CU control 2',()=>{assert.equal(d.era5.utc_offset_seconds,0);assert.equal(d.power.time_standard,'UTC');assert.equal(new Set(d.era5.time).size,24);assert.equal(new Set(d.power.keys).size,24);const a=d.era5.dew_C.slice(0,23),b=d.era5.radiation_W_m2_preceding_mean.slice(1);assert.equal(a.filter((x,i)=>x>20&&b[i]>300).length,6);assert.equal(d.stats.era5_shifted.longest,5);assert.ok(Object.values(d.raw_sha256).every(x=>/^[a-f0-9]{64}$/.test(x)));});
test('AW-M02CU control 3',()=>{assert.equal(d.accepted,null);assert.equal(d.actual_machine_dispatch,null);assert.equal(d.actual_yield,null);assert.equal(d.actual_same_hour_physical_window,null);});
