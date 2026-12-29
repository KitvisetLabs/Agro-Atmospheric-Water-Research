import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01bo_dalmatia_scraping_scope.json',import.meta.url),'utf8'));
test("scraped fraction complements",()=>{const d=read();assert(Math.abs(d.toy.drain_equivalent_mm[0]-9.8)<1e-9&&Math.abs(d.toy.drain_equivalent_mm[1]-6.789)<1e-9)});test("ratio differs with assumed share",()=>{const d=read();assert(d.toy.drain_equivalent_mm[0]/d.toy.drain_equivalent_mm[1]<20/9.3)});test("no actual scaled yield",()=>{const d=read();assert(d.actual_same_year_drain===null&&d.actual_impluvium_l===null&&d.reported.projected_l_y/1300>9.3)});
