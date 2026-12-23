const $=id=>document.getElementById(id);
const themes={
 blush:{symbol:"✿",className:"theme-blush"},
 midnight:{symbol:"✧",className:"theme-midnight"},
 sage:{symbol:"❀",className:"theme-sage"},
 gold:{symbol:"✦",className:"theme-gold"}
};
let currentTheme="blush";
function renderCard(){
 const name=$("recipient").value.trim()||"Someone Special";
 const message=$("message").value.trim();
 const occasion=$("occasion").value;
 $("cardName").textContent=name;
 $("cardMessage").textContent=message;
 $("cardHeading").textContent=occasion;
 $("cardSymbol").textContent=themes[currentTheme].symbol;
 const card=$("greetingCard");
 card.className="greeting-card "+themes[currentTheme].className;
}
["recipient","message","occasion"].forEach(id=>$(id).addEventListener("input",renderCard));
document.querySelectorAll(".theme-choice").forEach(button=>button.addEventListener("click",()=>{
 currentTheme=button.dataset.theme;
 document.querySelectorAll(".theme-choice").forEach(b=>b.classList.toggle("selected",b===button));
 renderCard();
}));
document.querySelectorAll(".template-card").forEach(button=>button.addEventListener("click",()=>{
 $("occasion").value=button.dataset.occasion;
 if(button.dataset.occasion==="Merry Christmas")currentTheme="sage";
 else if(button.dataset.occasion==="Happy Birthday")currentTheme="gold";
 else if(button.dataset.occasion==="Happy Anniversary")currentTheme="blush";
 else currentTheme="midnight";
 document.querySelectorAll(".theme-choice").forEach(b=>b.classList.toggle("selected",b.dataset.theme===currentTheme));
 renderCard();
 $("studio").scrollIntoView({behavior:"smooth"});
}));
$("downloadBtn").addEventListener("click",async()=>{
 const card=$("greetingCard");
 const rect=card.getBoundingClientRect();
 const scale=3;
 const computed=getComputedStyle(card);
 const canvas=document.createElement("canvas");
 canvas.width=1200;canvas.height=1500;
 const ctx=canvas.getContext("2d");
 const palettes={
  blush:["#f7e8e8","#d8bdce","#604c62"],midnight:["#4b527d","#171b3c","#f5eddb"],
  sage:["#e3e9d9","#a5b8a0","#455b4b"],gold:["#f4e4bb","#b98d57","#60472d"]
 };
 const p=palettes[currentTheme];
 const grad=ctx.createRadialGradient(600,675,80,600,675,850);grad.addColorStop(0,p[0]);grad.addColorStop(1,p[1]);
 ctx.fillStyle=grad;ctx.fillRect(0,0,1200,1500);
 ctx.strokeStyle=p[2];ctx.globalAlpha=.35;ctx.lineWidth=2;ctx.strokeRect(25,25,1150,1450);ctx.globalAlpha=1;
 ctx.textAlign="center";ctx.fillStyle=p[2];
 ctx.font="22px Arial";ctx.fillText("✦   ✧   ✦   ✧   ✦",600,85);
 ctx.font="20px Arial";ctx.fillText("A LITTLE SOMETHING FOR YOU",600,250);
 ctx.font="140px Georgia";ctx.fillText(themes[currentTheme].symbol,600,490);
 const wrap=(text,maxWidth,font,size,lineHeight,startY,maxLines=5)=>{
  ctx.font=`${font} ${size}px ${font==="italic"?"Georgia":"Arial"}`;
  const words=text.split(/\s+/);let line="",lines=[];
  for(const word of words){const test=line?line+" "+word:word;if(ctx.measureText(test).width>maxWidth&&line){lines.push(line);line=word}else line=test}
  if(line)lines.push(line);
  lines.slice(0,maxLines).forEach((l,i)=>ctx.fillText(l,600,startY+i*lineHeight));
  return Math.min(lines.length,maxLines)*lineHeight;
 };
 ctx.font="bold 62px Georgia";ctx.fillText($("occasion").value,600,625);
 ctx.font="italic 54px Georgia";ctx.fillText($("recipient").value.trim()||"Someone Special",600,725);
 const msg=$("message").value.trim();
 ctx.fillStyle=p[2];wrap(msg,850,"normal",28,48,825,5);
 ctx.font="17px Arial";ctx.fillText("WITH WARM WISHES  ♥",600,1190);
 ctx.font="30px Arial";ctx.fillText("✧   ✦   ✧   ✦   ✧",600,1390);
 canvas.toBlob(blob=>{
  if(!blob){alert("Could not create image. Please try again.");return}
  const url=URL.createObjectURL(blob),a=document.createElement("a");
  a.href=url;a.download="WishCraft-greeting.png";a.click();URL.revokeObjectURL(url);
 },"image/png");
});
$("shareBtn").addEventListener("click",async()=>{
 const text=`${$("occasion").value}, ${$("recipient").value.trim()||"Someone Special"}!\n\n${$("message").value}\n\nMade with WishCraft ✦`;
 try{
  if(navigator.share)await navigator.share({title:"A WishCraft greeting for you",text});
  else if(navigator.clipboard){await navigator.clipboard.writeText(text);alert("Greeting copied. Paste it into WhatsApp or your favourite app.");}
  else alert(text);
 }catch(e){if(e.name!=="AbortError")alert("Sharing isn't available in this browser. You can copy the message manually.");}
});
$("year").textContent=new Date().getFullYear();
renderCard();
