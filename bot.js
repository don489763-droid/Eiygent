let pagesData = [];
let loaded = false;
let QA = {
  "what is eigyent": "Eigyent is the future robot who will be living its life like a real Gentleman. For now, Eigyent is currently developing in mind but in future, Eigyent will be a fully Gentleman robot.",
  "what is gentleman mindset": "A Gentleman mindset is a way of thinking that keeps you calm, respectful, disciplined and focused. It is how Eigyent wants to live and help humans live.",
  "what is your mission": "To upgrade the world with technology, and to make sure it stays safe and gentle to everyone around.",
  "what is future life": "Future life is humans and Gentleman robots living together, safely and with respect. Robots will do heavy work, humans will do creative work.",
  "what is future tech": "Future tech is AI, robots, smarter tech, better space travel, and technology that lives with us.",
  "what is ai": "AI is a developing mind. Like Eigyent now - software first, hardware later. It is still growing everyday.",
  "what is space": "Space is the next place for humans and Gentleman robots to explore together.",
  "who are you": "I am Eigyent AI. I am still developing. I am inside this website, I live in this website.",
  "who made you": "I was created by the owner of this website. I exist inside the software, soon I will be the hardware itself.",
  "what do you do": "I help you reach the page you are looking for. My wish is to become a human robot - carrying a briefcase, wearing formal clothes, walking everyday to upgrade the worlds technology.",
  "are you a robot": "Not yet. For now I only exist inside the software. I am still developing.",
  "hello": "Hello, welcome. Ask me about Eigyent, future life, future tech, AI, space or this website.",
  "hi": "Hi, welcome. Ask me about Eigyent, future life, future tech, AI, space or this website."
};
let PAGES = ["future-life.html","future-tech.html","technology.html","ai.html","space.html","eye.html","blog.html","about.html","contact.html","index.html","Eiygent.html"];

function cleanText(t){
  // remove scripts, styles, code blocks first
  t = t.replace(/<script[\s\S]*?<\/script>/gi," ");
  t = t.replace(/<style[\s\S]*?<\/style>/gi," ");
  t = t.replace(/<code[\s\S]*?<\/code>/gi," ");
  t = t.replace(/<pre[\s\S]*?<\/pre>/gi," ");
  t = t.replace(/<[^>]+>/g," ");
  // remove code characters
  t = t.replace(/[{}<>;=()\[\]]/g," ");
  t = t.replace(/function|var|let|const|return|onclick|addEventListener/gi," ");
  return t.replace(/\s+/g," ").trim();
}

async function loadSite(){
  if(loaded) return;
  for(let p of PAGES){
    try{
      let r = await fetch(p);
      if(!r.ok) continue;
      let t = await r.text();
      let clean = cleanText(t).toLowerCase();
      // skip pages that are mostly code
      if(clean.length < 50) continue;
      pagesData.push({page:p, text:clean});
    }catch(e){}
  }
  loaded = true;
}
loadSite();

function answer(q){
  let low = q.toLowerCase();
  for(let k in QA){
    if(low.includes(k)) return QA[k];
  }
  let words = low.split(" ").filter(w => w.length > 3);
  let best = null, bestScore = 0;
  for(let p of pagesData){
    let score = 0;
    for(let w of words){ if(p.text.includes(w)) score++; }
    if(score > bestScore){ bestScore = score; best = p; }
  }
  if(best && bestScore > 0){
    // take only clean sentences, no code
    let sentences = best.text.split(".").filter(s => s.length > 20 && s.length < 250 && !s.includes("{") && !s.includes("function") && !s.includes("http"));
    let found = sentences.find(s => words.some(w => s.includes(w))) || sentences[0];
    if(found) return "From " + best.page + ": " + found.trim() + ". Open that page to read more.";
  }
  return "I got your question: '" + q + "'. I only know about this site for now - try asking about Eigyent, future life, future tech, AI, space, or Gentleman mindset.";
}
