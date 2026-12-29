import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03bk_cellulose_aerogel_field_scope.json',import.meta.url),'utf8'));
test('conditional matched endpoint ratio not actual recovery',()=>{const d=read();assert(Math.abs(d.fieldGgDay/d.equilibriumUptake[0]-29/34)<1e-9);assert(d.actualMatchedRecovery===null)});test('separate conditional stage arithmetic',()=>{const d=read();assert(Math.abs(d.equilibriumUptake[2]*d.releaseFraction-5.4776)<1e-9);assert(d.fieldDayRH!==d.equilibriumRH[2])});test('chamber relative depletion requires absolute initial moisture',()=>{const d=read();assert(Math.abs((d.chamberRH[0]-d.chamberRH[1])/d.chamberRH[0]-4/9)<1e-9);assert(d.actualQuality===null)})
