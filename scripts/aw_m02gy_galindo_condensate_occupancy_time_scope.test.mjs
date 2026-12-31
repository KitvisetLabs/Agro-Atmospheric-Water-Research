import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02gy_galindo_condensate_occupancy_time_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02GY");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://conf.e-jikei.org/ICTCBW/2019/proceedings/materials/proc_files/GS_papers/camerareadymanuscript_GS_ICTCBW2019_A017.pdf#page=2");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{d.rows_l_h.forEach((r,i)=>{near(r.reduce((a,b)=>a+b,0)/r.length,d.recomputed_means_l_h[i]);near(Math.round(d.recomputed_means_l_h[i]*100)/100,d.printed_means_l_h[i])});near(Math.min(...d.rows_l_h.slice(1).flat())*24,d.conditional_daily_l[0]);near(Math.max(...d.rows_l_h.slice(1).flat())*24,d.conditional_daily_l[1]);assert.equal(d.actual_continuous_day_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
