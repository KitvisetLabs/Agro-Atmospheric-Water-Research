import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03eb_kim_fresh_dry_growth_scope.json',import.meta.url),'utf8'));
test('AW-M03EB source identity',()=>{assert.equal(d.id,'AW-M03EB');assert.equal(d.source,'https://doi.org/10.3390/su182111185');});
test('AW-M03EB arithmetic and adverse',()=>{assert.ok(d.humata_fresh_delta>d.humata_dry_delta);assert.ok(d.hedera_fresh_delta>0&&d.hedera_dry_delta<0);assert.ok(d.root_fresh_holm.every(p=>p<.05)&&d.root_dry_holm.every(p=>p>=.05));});
test('AW-M03EB evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
