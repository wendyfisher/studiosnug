// Everyday picture nouns reuse the same sentence while one word changes.
const everyday=[
 ['chammach','🥄'],['kaanta','🍴'],['chaaku','🔪'],['anda','🥚'],
 ['seb','🍎'],['kela','🍌'],['angoor','🍇'],['aam','🥭'],
 ['gaajar','🥕'],['aaloo','🥔'],['pyaaz','🧅'],['lahsun','🧄'],
 ['tamatar','🍅'],['kheera','🥒'],['mirch','🌶️'],['makai','🌽'],
 ['nimbu','🍋'],['tarbooz','🍉'],['naariyal','🥥'],['anaanaas','🍍'],
 ['kursi','🪑'],['darwaaza','🚪'],['khirki','🪟'],['aaina','🪞'],
 ['ghari','⌚'],['chhatri','☂️'],['chashma','👓'],['taala','🔒'],
 ['joota','👞'],['juraab','🧦'],['dastaana','🧤'],['topi','🧢'],
 ['patang','🪁'],['dhol','🥁'],['gitaar','🎸'],['violin','🎻'],
 ['billi','🐈'],['kutta','🐕'],['khargosh','🐇'],['machhli','🐟'],
 ['titli','🦋'],['cheenti','🐜'],['kachhua','🐢'],['haathi','🐘'],
 ['darakht','🌳'],['phool','🌷'],['chaand','🌙'],['sooraj','☀️']
];
function everydayRound(index){
 const focus=everyday[index];
 const anchors=[['cup','☕'],['kitaab','📕'],...everyday.slice(0,index)];
 const other=pick(anchors),shown=Math.random()<.65?focus:other;
 const side=Math.random()<.5?0:1,answers=[];
 function caption(entry){
   if(entry[0]==='angoor'||entry[0]==='matar')return 'Yeh '+entry[0]+' hain.';
   return 'Yeh '+entry[0]+' hai.';
 }
 answers[side]=caption(shown);answers[1-side]=caption(shown===focus?other:focus);
 return {icon:shown[1],side,answers};
}
function everydayPicture(icon){
 ctx.save();ctx.fillStyle='#f4e9cf';ctx.fillRect(0,0,1200,510);
 ctx.fillStyle='#e1cba2';ctx.beginPath();ctx.ellipse(600,395,135,13,0,0,Math.PI*2);ctx.fill();
 ctx.font='225px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#244f45';ctx.fillText(icon,600,265);ctx.restore();
}
