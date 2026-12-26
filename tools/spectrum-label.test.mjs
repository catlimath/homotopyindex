import {test} from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdtempSync,writeFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';

test('check visible spectrum labels while retaining alternate lookups and citations', t=>{
  const dir=mkdtempSync(join(tmpdir(),'editorial-'));
  t.after(()=>rmSync(dir,{recursive:true,force:true}));
  const check=()=>spawnSync(process.execPath,['tools/check-editorial.mjs',dir],{encoding:'utf8'});
  writeFileSync(join(dir,'page.yml'),'title: $K(n)$-homology\nnames:\n  - Morava K homology\n');
  writeFileSync(join(dir,'sample.md'),'# Morava $K$-theory\n[BP](#reference/brown-peterson-homology)\n## Sources\nMorava K-homology\n');
  assert.equal(check().status,0);
  writeFileSync(join(dir,'page.yml'),'title: Morava $E$-cohomology\ndescription: Real $K$-homology\n');
  writeFileSync(join(dir,'sample.md'),'display: Brown–Peterson homology\n# Morava $K$-homology\nComplex K-cohomology\n');
  const result=check();
  assert.equal(result.status,1);
  assert.equal(result.stderr.trim().split('\n').length,5);
});
