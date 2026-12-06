// Validate preserved image bytes, independently of page references.
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
const inventory=JSON.parse(fs.readFileSync('standards/ARTWORK-INVENTORY.json','utf8'));
const listed=new Set();
let errors=0;
for(const item of inventory.images){
  listed.add(item.path);
  if(!fs.existsSync(item.path)){
    console.error('MISSING:',item.path);errors++;continue;
  }
  const bytes=fs.readFileSync(item.path);
  const sha=createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
  if(sha!==item.git_blob||bytes.length!==item.bytes){
    console.error('ORIGINAL CHANGED:',item.path);errors++;
  }
}
const current=execFileSync('git',['ls-files','-z'],{encoding:'utf8'}).split('\0').filter(p=>/\.(webp|png|jpe?g|gif|svg|avif|ico)$/i.test(p));
const additions=current.filter(p=>!listed.has(p));
for(const p of additions)console.warn('NEW IMAGE — add to inventory:',p);
console.log('Checked '+inventory.images.length+' preserved image paths; '+errors+' errors; '+additions.length+' unindexed additions.');
if(errors)process.exitCode=1;
