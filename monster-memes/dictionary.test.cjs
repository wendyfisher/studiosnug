"use strict";
const assert=require("node:assert/strict");
const fs=require("node:fs");
const vm=require("node:vm");
const source=fs.readFileSync(__dirname+"/engine.js","utf8");
const section=source.split("/* BEGIN MEME DICTIONARY")[1].split("/* END MEME DICTIONARY */")[0];
const {entries,draw}=vm.runInNewContext("/* BEGIN MEME DICTIONARY"+section+"\n;({entries:Array.from(MEME_DICTIONARY),draw:createCaptionRotation()})");
assert.ok(entries.length>=57);
assert.equal(new Set(entries).size,entries.length);
assert.ok(entries.every(s=>typeof s==="string"&&s===s.trim()&&s.length>0));
for(const exact of ["We have never met.","Access revoked.","The incident requires further discussion.","Revisions required.","The loneliest biscuit.","Geopolitical potato.","Civil unrest.","No one was ever here.","Hide the evidence.","Unhand the spatula very quietly.","This is no mistake.","Appeal pending.","Nothing happened here.","I am bread.","Swallow your pride.","I shall go rogue.","I am a clerical error.","The loneliest muffin.","Unplug the router.","Close the door.","I did not send that.","Moral panic and a ham sandwich.","I am invisible.","Don't blink.","Toy confiscated.","Apologize to the cat.","Mutiny.","I am the problem.","This requires snuggles.","I choose chaos.","You unfinished mitten.","Goose inspector.","You have no proof.","Touch it.","The allegations are extensive.","I object.","Return the goose.","The situation has deteriorated.","I have retained counsel.","Do not involve the neighbors.","I refuse to elaborate.","Absolutely not, Gerald.","There will be consequences.","Withdraw your accusations.","There has been a development.","We are no longer speaking.","You are dismissed.","I cannot be held responsible.","I have made arrangements.","You underestimate me.","This conversation is over.","Remove yourself.","I remain unconvinced.","I shall not cooperate.","Reconsider your position.","I have my reasons.","Your services are no longer required."])assert.ok(entries.includes(exact),"Missing approved caption: "+exact);
let previous;
for(let round=0;round<20;round++){
  const seen=new Set();
  for(let i=0;i<entries.length;i++){
    const caption=draw();
    assert.ok(entries.includes(caption));
    assert.notEqual(caption,previous);
    assert.ok(!seen.has(caption));
    seen.add(caption);previous=caption;
  }
  assert.equal(seen.size,entries.length);
}
console.log("Verified",entries.length,"approved captions; complete rotations with no consecutive duplicates.");
