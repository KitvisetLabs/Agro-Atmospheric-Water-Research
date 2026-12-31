import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01fr_mosa_fog_rain_wind_nonmonotonic.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01FR");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1007/s12145-023-01195-1");});
test('source arithmetic and negative controls',()=>{near(d.wind_kmh[0]/3.6,d.wind_ms[0]);near(d.wind_kmh[1]/3.6,d.wind_ms[1]);near(Math.sqrt(d.model_MSE),d.RMSE);near(d.model_R**2,d.R_squared_arithmetic);assert.equal(d.actual_fog_only_yield,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
