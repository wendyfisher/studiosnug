"use strict";
const assert=require("node:assert/strict");
const fs=require("node:fs");
const vm=require("node:vm");
const source=fs.readFileSync(__dirname+"/engine.js","utf8");
const section=source.split("/* BEGIN MEME DICTIONARY")[1].split("/* END MEME DICTIONARY */")[0];
const {entries,draw}=vm.runInNewContext("/* BEGIN MEME DICTIONARY"+section+"\n;({entries:Array.from(MEME_DICTIONARY),draw:createCaptionRotation()})");
assert.ok(entries.length>=145);
assert.equal(new Set(entries).size,entries.length);
assert.ok(entries.every(s=>typeof s==="string"&&s===s.trim()&&s.length>0));
for(const exact of ["We have never met.","Access revoked.","The incident requires further discussion.","Revisions required.","The loneliest biscuit.","Geopolitical potato.","Civil unrest.","No one was ever here.","Hide the evidence.","Unhand the spatula very quietly.","This is no mistake.","Appeal pending.","Nothing happened here.","I am bread.","Swallow your pride.","I shall go rogue.","I am a clerical error.","The loneliest muffin.","Unplug the router.","Close the door.","I did not send that.","Moral panic and a ham sandwich.","I am invisible.","Don't blink.","Toy confiscated.","Apologize to the cat.","Mutiny.","I am the problem.","This requires snuggles.","I choose chaos.","You unfinished mitten.","Goose inspector.","You have no proof.","Touch it.","The allegations are extensive.","I object.","Return the goose.","The situation has deteriorated.","I have retained counsel.","Do not involve the neighbors.","I refuse to elaborate.","Absolutely not, Gerald.","There will be consequences.","Withdraw your accusations.","There has been a development.","We are no longer speaking.","You are dismissed.","I cannot be held responsible.","I have made arrangements.","You underestimate me.","This conversation is over.","Remove yourself.","I remain unconvinced.","I shall not cooperate.","Reconsider your position.","I have my reasons.","Your services are no longer required.","I have said too much.","You saw nothing.","I was promised immunity.","Put it back.","You will hear from me.","I have been betrayed.","Let them speculate.","I said what I said.","We cannot stay here.","I am exercising restraint.","I require an explanation.","Nobody leaves.","I am deeply offended.","Leave it with me.","I acted alone.","You were warned.","I will permit it.","I have made a terrible discovery.","We shall discuss this privately.","I am not accepting visitors.","The decision is final.","I trusted you.","You are on thin ice.","Not in front of the children.","I stand by my decision.","I have secured the perimeter.","That's quite enough.","I shall remember this.","You make a compelling argument.","Fetch my things.","I forbid it.","That is not your concern.","I have altered the terms.","You may go.","The damage is considerable.","I expect discretion.","Who sent you?","I am beside myself.","Consider this a warning.","That belongs to me.","I demand satisfaction.","Keep your voice down.","I shall take my chances.","Get out of my kitchen.","You have disappointed me.","I am not at liberty to say.","Give me a moment.","Nobody asked you.","The implications are staggering.","You leave me no choice.","I require solitude.","How dare you.","We had an understanding.","Do not test me.","I shall be magnificent.","That is a separate incident.","I will overlook it.","You know what you did.","I am calling my mother.","I beg your pardon.","Compose yourself.","You have some nerve.","This is highly irregular.","I find you exhausting.","Spare me the details.","I shall be writing a letter.","You may regret that.","I never agreed to this.","That was uncalled for.","I have standards.","Don't encourage him.","I am perfectly capable.","You ought to know better.","I will see myself out.","I have endured enough.","I was having a lovely time.","You are making a scene.","You brought this upon yourself.","I will allow no such thing.","I had a perfectly good plan.","My affairs are in order.","I am not amused.","Don't make me come over there.","You have ruined everything.","That is beneath me.","I shall recover in private.","The audacity.","Kindly disappear."])assert.ok(entries.includes(exact),"Missing approved caption: "+exact);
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
