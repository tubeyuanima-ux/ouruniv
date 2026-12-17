const $ = id => document.getElementById(id);
const UNLOCK_AT = Date.UTC(2026, 11, 26, 16, 0, 0); // Dec 27, 2026, 12:00 AM Philippine time (UTC+8).
const screens = ["intro","journey","letterScreen"];
const planetInfo = {
  moments:{icon:"♡",eyebrow:"PLANET OF MOMENTS",title:"The little things matter",text:"Maybe it's a simple conversation, a random laugh, or just knowing you're there. I hope you know that even the smallest moments with you can become my favorite memories."},
  reasons:{icon:"✧",eyebrow:"PLANET OF REASONS",title:"A few things I adore about you",text:"I adore your presence, the way you make me smile, and all the little things that make you uniquely you. You don't have to be perfect to be special to me. You already are."},
  wish:{icon:"☾",eyebrow:"PLANET OF WISHES",title:"A wish for our little universe",text:"I wish for more months of laughter, patience, understanding, silly moments, and memories we can look back on. May we keep growing together, one little moment at a time."}
};
const letters = [
  {eyebrow:"A LETTER FROM MY HEART",title:"To my Baby,",paragraphs:[
    "Happy 2nd monthsary, my love. ♡",
    "Two months may seem like a small amount of time, but these days with you have become something I truly treasure. Thank you for the little moments, the conversations, the laughter, and for being someone who makes ordinary days feel a little more special.",
    "I made this tiny universe just for you, Baby, beb, love, zel. Every planet and every star is a reminder that you are appreciated and cared for. If I could give you a galaxy, I would fill it with all the reasons you make me happy.",
    "I hope we keep making memories, learning about each other, and choosing to make more beautiful moments together. Here's to our little story and to all the chapters still waiting for us.",
    "I love you. Always remember that. ♡"
  ],signature:"— your love"},
  {eyebrow:"A LITTLE THANK-YOU NOTE",title:"Thank you, my love,",paragraphs:[
    "Thank you for being part of my days and for giving me memories I can look back on with a happy heart.",
    "Thank you for every conversation, every laugh, every small effort, and every time you make me feel that what we have is worth appreciating. I know we're both still learning, and I don't expect everything to be perfect.",
    "What matters to me is that we keep understanding each other, communicating honestly, and making time for the little things. I appreciate you more than these words can fully explain.",
    "You are one of my favorite parts of this little universe. ♡"
  ],signature:"— always cheering for us"},
  {eyebrow:"A WISH FOR WHAT'S AHEAD",title:"To our next chapters,",paragraphs:[
    "I don't know exactly what every tomorrow will look like, but I hope we get to fill many of them with good memories.",
    "I wish for more random stories, shared jokes, sweet surprises, and moments when we remind each other how much we matter. I wish for patience when things get difficult and kindness in the way we understand each other.",
    "Let's take our time, enjoy what we have, and keep choosing to make this little story meaningful. One month at a time, one memory at a time.",
    "Happy two months, Baby. Here's to the universe we're creating together. ✦"
  ],signature:"— with love"}
];
let collected=new Set(),selected=null,toastTimer;
function showScreen(id){if(id==="letterScreen"&&!isUnlocked()){showScreen("journey");showToast("Your letters are still sealed. Come back on December 27. ♡");return;}screens.forEach(s=>$(s).classList.toggle("active",s===id));window.scrollTo({top:0,behavior:"smooth"});}
function makeStars(){const host=$("stars");for(let i=0;i<95;i++){const star=document.createElement("i");star.className="twinkle-star";star.style.left=Math.random()*100+"%";star.style.top=Math.random()*100+"%";star.style.animationDelay=Math.random()*5+"s";star.style.opacity=(.2+Math.random()*.7).toFixed(2);host.appendChild(star);}}
function isUnlocked(){return Date.now()>=UNLOCK_AT;}
function updateCountdown(){
  const diff=UNLOCK_AT-Date.now();
  if(diff<=0){["days","hours","minutes","seconds"].forEach(id=>$(id).textContent="00");$("countdownNote").textContent="December 27, 2026 · 12:00 AM (Philippine time) — Your letters are ready! ♡";$("letterBtn").disabled=false;document.querySelectorAll(".letter-tab").forEach(tab=>tab.disabled=false);$("letterBtn").classList.add("unlocked");$("lockIcon").textContent="💌";$("letterButtonTitle").textContent="Open your letters";$("letterHint").textContent="Your surprise is ready, Baby.";return;}
  const days=Math.floor(diff/86400000),hours=Math.floor(diff%86400000/3600000),minutes=Math.floor(diff%3600000/60000),seconds=Math.floor(diff%60000/1000);
  $("days").textContent=String(days).padStart(2,"0");$("hours").textContent=String(hours).padStart(2,"0");$("minutes").textContent=String(minutes).padStart(2,"0");$("seconds").textContent=String(seconds).padStart(2,"0");
  $("letterBtn").disabled=true;document.querySelectorAll(".letter-tab").forEach(tab=>tab.disabled=true);$("letterBtn").classList.remove("unlocked");$("lockIcon").textContent="🔒";$("letterButtonTitle").textContent="Letters are still sealed";$("letterHint").textContent="Come back on December 27 to open them";
}
function updateProgress(){
  const n=collected.size;$("progressText").textContent=`${n} / 3`;$("progressFill").style.width=(n/3*100)+"%";
  ["moments","reasons","wish"].forEach((id,i)=>{const done=collected.has(id);$("status-"+id).textContent=done?"✓ Stardust collected":"Tap to explore ✦";document.querySelector(`[data-planet="${id}"]`).classList.toggle("collected",done);$("constellation"+(i+1)).textContent=done?"✦":"☆";$("constellation"+(i+1)).classList.toggle("lit",done);});
}
function showToast(message){const el=$("toast");el.textContent=message;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2200);}
function openPlanet(id){selected=id;const item=planetInfo[id];$("panelIcon").textContent=item.icon;$("panelEyebrow").textContent=item.eyebrow;$("panelTitle").textContent=item.title;$("panelText").textContent=item.text;$("collectBtn").hidden=collected.has(id);}
function renderLetter(index){
  if(!isUnlocked()){showToast("Your letters open on December 27. ♡");return;}
  const item=letters[index];$("letterEyebrow").textContent=item.eyebrow;$("letterTitle").textContent=item.title;
  const body=$("letterBody");body.replaceChildren();
  item.paragraphs.forEach((line,i)=>{const p=document.createElement("p");p.textContent=line;if(i===item.paragraphs.length-1)p.className="signature";body.appendChild(p);});
  const sig=document.createElement("p");sig.className="signature";sig.textContent=item.signature;body.appendChild(sig);
  document.querySelectorAll(".letter-tab").forEach((tab,i)=>tab.classList.toggle("active",i===index));
}
document.querySelectorAll(".planet-card").forEach(card=>card.addEventListener("click",()=>openPlanet(card.dataset.planet)));
$("collectBtn").addEventListener("click",()=>{if(!selected||collected.has(selected))return;collected.add(selected);updateProgress();$("collectBtn").hidden=true;showToast("Stardust collected! ✦");$("panelText").textContent=planetInfo[selected].text+" Your star is now part of our constellation.";});
$("beginBtn").addEventListener("click",()=>showScreen("journey"));
$("letterBtn").addEventListener("click",()=>{if(isUnlocked()){renderLetter(0);showScreen("letterScreen");}else showToast("Not yet! Your letters open on December 27. ♡");});
$("backBtn").addEventListener("click",()=>showScreen("journey"));
document.querySelectorAll(".letter-tab").forEach(tab=>{tab.disabled=true;tab.addEventListener("click",()=>renderLetter(Number(tab.dataset.letter)));});
makeStars();updateProgress();openPlanet("moments");updateCountdown();setInterval(updateCountdown,1000);

// Memory gallery lightbox
document.querySelectorAll(".memory-card").forEach(card=>card.addEventListener("click",()=>{
  $("expandedPhoto").src=card.dataset.photo;
  $("photoCaption").textContent=card.dataset.caption;
  $("photoViewer").classList.add("open");
  $("photoViewer").setAttribute("aria-hidden","false");
}));
function closePhoto(){
  $("photoViewer").classList.remove("open");
  $("photoViewer").setAttribute("aria-hidden","true");
  $("expandedPhoto").src="";
}
$("photoClose").addEventListener("click",closePhoto);
$("photoViewer").addEventListener("click",e=>{if(e.target===$("photoViewer"))closePhoto();});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closePhoto();});
