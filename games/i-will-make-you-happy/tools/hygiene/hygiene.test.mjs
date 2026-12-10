import assert from 'node:assert/strict';
import {lexicon,parseVolume,recognize,finalGate} from './hygiene.mjs';
const tests=[["Recall Aristotle’s teaching.","culled"],["Find a lecture from HARVARD.","culled"],["Close instagram for sixty seconds.","culled"],["Recall Keynes's advice.","culled"],["Use MIT resources.","culled"],["Open Ubuntu.","quarantined"],["Name one local library.","provisional-clear"],["Think of the idea of Ubuntu (I am because we are).","provisional-clear"],["Tell me about a recent purchase.","provisional-clear"],["Find a lecture from Zeta Institute.","quarantined"]];
for(const [s,e] of tests)assert.equal(recognize(s,lexicon).status,e,s);
assert.equal(recognize(parseVolume('## 1. Harvard University\n1. Name one free pleasure.',1)[0].originalText,lexicon).status,'provisional-clear');
for(const item of [{"hygiene":"pending","ownerApproved":true,"playerStrings":["Name one pleasure."]},{"hygiene":"clear","ownerApproved":true,"playerStrings":["Close Instagram."]},{"hygiene":"clear","ownerApproved":false,"playerStrings":["Name one pleasure."]}])assert.throws(()=>finalGate([item],lexicon));
assert.equal(finalGate([{hygiene:'clear',ownerApproved:true,playerStrings:['Name one pleasure.']}],lexicon),true);
console.log('15 hygiene fixtures passed');
