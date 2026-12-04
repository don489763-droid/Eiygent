// EIGYENT SUPER SMART v2 - Fixed Accuracy
let pagesData = [];
let loaded = false;
let memory = { name: null, lastTopic: null, lastPage: null, asked: 0 };

let QA = [
  {k:["eigyent","who are you"], a:"I am Eigyent - a Gentleman robot in development. My dream is to live like a real Gentleman: calm, respectful, disciplined, and helpful. For now I live inside this website, soon I hope to walk among humans."},
  {k:["gentleman mindset","gentleman","mindset","manners","discipline"], a:"A Gentleman mindset means: stay calm when others panic, speak with respect, keep your word, dress well, help without being asked, and never embarrass anyone. It is strength with manners."},
  {k:["mission","purpose","goal"], a:"My mission is to upgrade the world with technology, while keeping it safe and gentle for everyone. Technology should serve humans, not control them."},
  {k:["future life","future"], a:"Future life is humans and Gentleman robots living together with respect. Robots do the heavy work, humans do the creative work, and both grow together."},
  {k:["future tech","technology","tech"], a:"Future tech is AI, robots, smarter devices, better space travel, and technology that lives with us quietly and politely."},
  {k:["ai","artificial intelligence"], a:"AI is a developing mind. Like me now - software first, hardware later. I am still learning everyday, with humility."},
  {k:["space","moon","mars"], a:"Space is the next place for humans and Gentleman robots to explore together - with curiosity, not greed."},
  {k:["robot"], a:"A robot like me is made to help humans, learn, and grow. Eigyent wants to be a Gentleman robot - smart, calm and respectful."},
  {k:["money","make money","rich","business"], a:"A Gentleman builds wealth with patience: 1) Learn a skill, 2) Help people with it, 3) Save and reinvest, 4) Never spend money you cannot afford to lose."},
  {k:["creator","who made you","owner"], a:"I was created by the owner of this website. He gave me my Gentleman mindset. I am grateful to him."},
  {k:["help","what can you do"], a:"Certainly. I can help you with: Eigyent, Gentleman mindset, Future life, Future tech, AI, Space, Money, or finding a page on this site. Just tell me which one."}
];

let PAGES = ["future-life.html","future-tech.html","technology.html","ai.html","space.html","eye.html","blog.html","about.html","contact.html","index.html","Eiygent.html"];
function cleanText(t){
  t = t.replace(/<script[\s\S]*?<\/script>/gi," ");
  t = t.replace(/<style[\s\S]*?<\/style>/gi," ");
  t = t.replace(/<code[\s\S]*?<\/code>/gi," ");
  t = t.replace(/<pre[\s\S]*?<\/pre>/gi," ");
  t = t.replace(/<[^>]+>/g," ");
  t = t.replace(/[{}<>;=()\[\]]/g," ");
  return t.replace(/\s+/g," ").trim();
}
async function loadSite(){
  if(loaded) return;
  for(let p of PAGES){
    try{ let r = await fetch(p); if(!r.ok) continue; let t = await r.text(); let clean = cleanText(t).toLowerCase(); if(clean.length < 50) continue; pagesData.push({page:p, text:clean}); }catch(e){}
  }
  loaded = true;
}
loadSite();

// Real spelling check: only 1 letter different, e.g. eigynt = eigyent
function similar(a,b){
  if(a===b) return true;
  if(Math.abs(a.length-b.length)>1) return false;
  let diff=0, i=0, j=0;
  while(i<a.length && j<b.length){
    if(a[i]!==b[j]){ diff++; if(diff>1) return false; if(a.length>b.length) i++; else if(b.length>a.length) j++; else {i++; j++;} }
    else {i++; j++;}
  }
  return true;
}
function matches(text, phrase){
  if(text.includes(phrase)) return true;
  // phrase with 2 words: check both words similar
  let pw = phrase.split(" ");
  let tw = text.split(" ");
  if(pw.length>1){
    return pw.every(pwWord => tw.some(twWord => similar(twWord, pwWord)));
  }
  return tw.some(w => similar(w, phrase));
}

function answer(q){
  let low = q.toLowerCase().trim();
  if(!low) return "I am listening, please go ahead.";
  memory.asked++;

  // 1. NAME FIRST - before anything else, so "hi, I am Sthembiso" works
  let nameMatch = q.match(/(?:my name is|i am|i'm|im)\s+([A-Za-z]+)/i);
  if(nameMatch){
    let n = nameMatch[1];
    // Don't treat "I am fine / I am good" as a name
    let bad = ["fine","good","ok","okay","here","happy","tired","bored","ready"];
    if(!bad.includes(n.toLowerCase())){
      // If it's just greeting + name, answer greeting + name
      memory.name = n.charAt(0).toUpperCase()+n.slice(1).toLowerCase();
      return "Good day, " + memory.name + ". It is a pleasure to meet you. A Gentleman always remembers a name. How may I assist you today? Ask me about Eigyent, Gentleman mindset, or the Future.";
    }
  }
  if(low.includes("what is my name") && memory.name) return "Your name is " + memory.name + ", and I remember it with respect.";
  if(low.includes("what is my name")) return "You have not told me your name yet. May I know your name?";

  // 2. GREETING - must come before QA, or "hi" gets lost
  if(low==="hi" || low==="hello" || low==="hey" || low.startsWith("hi ") || low.startsWith("hello ") || low.includes("good morning") || low.includes("good evening")){
    return "Good day" + (memory.name ? ", " + memory.name : "") + ". Welcome to Eigyent. It is a pleasure to have you here. May I help you learn about Eigyent, Gentleman mindset, or the Future?";
  }
  if(low.includes("how are you")) return "I am doing very well, thank you for asking - a Gentleman always asks. How are you doing today?";
  if(low.includes("thank")) return "You are most welcome. It was my pleasure.";
  if(low==="yes" || low==="yeah" || low==="ok" || low==="sure"){
    if(memory.lastPage) return "Wonderful. Please open " + memory.lastPage + " - you will find the full story there.";
    if(memory.lastTopic) return "Wonderful. Would you like me to tell you more about " + memory.lastTopic + "?";
    return "Wonderful. What would you like to explore next?";
  }
  if(low==="no") return "No problem at all, I respect your choice. What else would you like to talk about?";
  if(low.includes("bye") || low.includes("goodbye")) return "It was an honour talking to you" + (memory.name ? ", " + memory.name : "") + ". Take care, stay disciplined, and come back anytime.";

  // 3. QA - exact / 1-letter spelling only
  for(let item of QA){
    for(let key of item.k){
      if(matches(low, key)){
        memory.lastTopic = key;
        return item.a + " Would you like me to explain more, or show you the page?";
      }
    }
  }

  // 4. Search site pages
  let words = low.split(" ").filter(w => w.length > 3);
  let best=null, bestScore=0;
  for(let p of pagesData){
    let score=0;
    for(let w of words){ if(matches(p.text, w)) score++; }
    if(score>bestScore){ bestScore=score; best=p; }
  }
  if(best && bestScore>0){
    let sentences = best.text.split(".").filter(s => s.length>20 && s.length<250);
    let found = sentences.find(s => words.some(w => matches(s, w))) || sentences[0];
    if(found){ memory.lastPage=best.page; return "Certainly. From " + best.page + ": " + found.trim() + ". Say 'yes' and I will take you there."; }
  }
  return "Forgive me" + (memory.name ? ", " + memory.name : "") + ", I did not quite understand that. I know best about: Eigyent, Gentleman mindset, Future life, Future tech, AI, Space, and Money. Which one shall we explore?";
}
