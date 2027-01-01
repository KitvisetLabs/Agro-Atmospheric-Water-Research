import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01je_lima_fog_screen_area_conflict.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01JE");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.avestia.com/NewTech2022_Proceedings/files/paper/ICEPR/ICEPR_165.pdf#page=3");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.methods_dimensions_m[0]*d.methods_dimensions_m[1],d.conditional_areas_m2[0]);near(d.figure_dimensions_m[0]*d.figure_dimensions_m[1],d.conditional_areas_m2[1]);for(let i=0;i<2;i++){near(d.reported_peak_l_m2_day[i]*d.conditional_areas_m2[0],d.conditional_peak_total_l_day_if_methods[i]);near(d.reported_peak_l_m2_day[i]*d.conditional_areas_m2[1],d.conditional_peak_total_l_day_if_figure[i]);}assert.equal(d.actual_area_m2,null);assert.equal(d.actual_peak_l_day,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
