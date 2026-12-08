"use strict";
const fs=require("node:fs"),assert=require("node:assert/strict"),crypto=require("node:crypto");
const src=fs.readFileSync("monster-memes/engine.js","utf8");
const assets=JSON.parse(src.match(/const ASSETS=(\[[^\n]+\]);/)[1]);
assert.equal(assets.length,24);assert.equal(new Set(assets.map(a=>a.id)).size,24);assert.equal(new Set(assets.map(a=>a.src)).size,24);
const manifest=JSON.parse(fs.readFileSync("assets/materials/memes/approved-puppets/batch-009/manifest.json","utf8"));
for(const a of assets){assert.ok(fs.statSync(a.src.slice(1)).size>0);}
assert.equal(manifest.images.length,7);assert.deepEqual(manifest.images.map(a=>a.selection),[2,3,4,7,8,9,10]);
for(const a of manifest.images){assert.ok(assets.some(b=>b.id===a.id&&b.src===a.src));const b=fs.readFileSync(a.src.slice(1));const sha=crypto.createHash("sha1").update("blob "+b.length+"\0").update(b).digest("hex");assert.equal(sha,a.git_sha,a.src);}
console.log("Verified 24 approved image paths and 7 exact new Git blob hashes.");
