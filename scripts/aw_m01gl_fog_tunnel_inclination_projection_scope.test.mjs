import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01gl_fog_tunnel_inclination_projection_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01GL");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://experts.mcmaster.ca/scholarly-works/1925788");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.synthetic_plane_area_m2*Math.sin(d.inclination_deg_from_vertical*Math.PI/180),d.synthetic_vertical_flow_projection_m2);near(d.synthetic_plane_area_m2*Math.cos(d.inclination_deg_from_vertical*Math.PI/180),d.synthetic_horizontal_flow_projection_m2);assert.ok(d.synthetic_horizontal_flow_projection_m2>d.synthetic_vertical_flow_projection_m2);assert.equal(d.actual_drained_l,null);assert.equal(d.actual_efficiency,null);assert.equal(d.actual_lcow,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
