// Build-time first-pass rule-based recognizer. No runtime dependency.
export const lexicon = [
  [
    "person",
    "John Maynard Keynes",
    "Keynes",
    "John Ruskin",
    "Ruskin",
    "Lao Tzu",
    "Laozi",
    "Herman Daly",
    "Daly",
    "Kate Raworth",
    "Raworth",
    "Aristotle",
    "Plato",
    "Scott Rick",
    "Sendhil Mullainathan",
    "Travis J. Carter",
    "Juliet B. Schor",
    "Timothée Parrique"
  ],
  [
    "institution",
    "Harvard University",
    "Harvard",
    "Carnegie Mellon University",
    "Carnegie Mellon",
    "Elton University",
    "Cambridge University",
    "MIT"
  ],
  [
    "organization",
    "Instagram",
    "Facebook",
    "TikTok",
    "YouTube",
    "Google",
    "ResearchGate",
    "PubMed",
    "Mises Institute",
    "Club of Rome",
    "Squarespace",
    "ThriftBooks",
    "New Yorker",
    "IPCC",
    "OECD",
    "Cambridge University Press",
    "arXiv",
    "OpenAI",
    "WhatsApp",
    "Amazon",
    "Apple Pay",
    "Venmo"
  ]
];
export function parseVolume(text,volume){let sourceIndex=0,title="",items=[];for(const [i,line] of text.split(/\r?\n/).entries()){if(/^## /.test(line)){sourceIndex++;title=line.slice(3)}const match=line.match(/^(\d+)\. (.*)$/);if(match){const orderIndex=Number(match[1]);items.push({id:`v${String(volume).padStart(2,"0")}-s${String(sourceIndex).padStart(2,"0")}-o${String(orderIndex).padStart(3,"0")}`,sourceIndex,orderIndex,title,locator:`line ${i+1}; section ${sourceIndex}, item ${orderIndex}`,originalText:match[2]})}}return items}
export function recognize(text,lexicon){const matches=[];for(const [category,...aliases] of lexicon){for(const alias of aliases){const escaped=alias.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");const m=text.match(new RegExp("\\b"+escaped+"\\b","iu"));if(m&&!matches.some(x=>x.category===category&&x.span.toLowerCase().includes(m[0].toLowerCase())))matches.push({category,span:m[0]})}}if(/\bUbuntu\b/i.test(text)&&!/buen vivir|I am because we are/i.test(text))matches.push({category:"ambiguous",span:"Ubuntu"});if(matches.length)return {status:matches.some(x=>x.category!=="ambiguous")?"culled":"quarantined",matches};const possible=text.match(/\b[A-Z][\p{L}’-]+(?:\s+[A-Z][\p{L}’-]+){1,4}\b|\b[A-Z]{2,}(?:\d+)?\b/gu)||[];const generic=/^(GDP|PDF|AI|I|US|UK|Better Life Index)$/;const unresolved=possible.filter(x=>!generic.test(x));return unresolved.length?{status:"quarantined",matches:unresolved.map(span=>({category:"ambiguous",span}))}:{status:"provisional-clear",matches:[]}}
export function finalGate(records,lexicon){for(const r of records){if(r.hygiene!=="clear"||r.ownerApproved!==true)throw Error("Not approved/clear");for(const field of r.playerStrings){const result=recognize(field,lexicon);if(result.status!=="provisional-clear")throw Error("Entity finding: "+field)}}return true}
