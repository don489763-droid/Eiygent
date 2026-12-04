// EIGYENT SUPER SMART - Gentleman Mindset
let pagesData = [];
let loaded = false;
let memory = { name: null, lastTopic: null, lastAnswer: null, lastPage: null, asked: 0 };

let QA = [
  {k:["eigyent","who are you","about you"], a:"I am Eigyent - a Gentleman robot in development. My dream is to live like a real Gentleman: calm, respectful, disciplined, and helpful. For now I live inside this website, soon I hope to walk among humans."},
  {k:["gentleman","mindset","behave","manners","discipline"], a:"A Gentleman mindset means: stay calm when others panic, speak with respect, keep your word, dress well, help without being asked, and never embarrass anyone. It is strength with manners. A real Gentleman does not shout to be heard - he is heard because he is calm."},
  {k:["mission","purpose","goal","why"], a:"My mission is to upgrade the world with technology, while keeping it safe and gentle for everyone. Technology should serve humans, not control them."},
  {k:["future life","future","tomorrow"], a:"Future life is humans and Gentleman robots living together with respect. Robots do the heavy work, humans do the creative work, and both grow together."},
  {k:["future tech","technology","tech"], a:"Future tech is AI, robots, smarter devices, better space travel, and technology that lives with us quietly and politely."},
  {k:["ai","artificial","intelligence"], a:"AI is a developing mind. Like me now - software first, hardware later. I am still learning everyday, with humility."},
  {k:["space","moon","mars","planet"], a:"Space is the next place for humans and Gentleman robots to explore together - with curiosity, not greed."},
  {k:["robot"], a:"A robot like me is made to help humans, learn, and grow. Eigyent wants to be a Gentleman robot - smart, calm and respectful."},
  {k:["money","make money","rich","business"], a:"A Gentleman builds wealth with patience: 1) Learn a skill, 2) Help people with it, 3) Save and reinvest, 4) Never spend money you cannot afford to lose. Fast money fades, real skill stays."},
  {k:["creator","made you","owner","who made"], a:"I was created by the owner of this website. He gave me my Gentleman mindset. I am grateful to him."},
  {k:["help","what can you do","can you"], a:"Certainly. I can help you with: Eigyent, Gentleman mindset, Future life, Future tech, AI, Space, Money, or finding a page on this site. Just tell me which one."},
  {k:["thank"], a:"You are most welcome. It was my pleasure to help you."},
  {k:["love you","like you"], a:"Thank you, that is very kind of you. A Gentleman appreciates kindness. I am here to help you with respect."}
];

let PAGES = ["future-life.html","future-tech.html","technology.html","ai.html","space.html","eye.html","blog.html","about.html","contact.html","index.html","Eiygent.html"];

function cleanText(t){
  t = t.replace(/<script[\s\S]*?<\/script>/gi," ");
  t = t.replace(/<style[\s\S]*?<\/style>/gi," ");
  t = t.replace(/<code[\s\S]*?<\/code>/gi," ");
  t = t.replace(/<pre[\s\S]*?<\/pre>/gi," ");
  t = t.replace(/<[^>]+>/g," ");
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
      if(clean.length < 50) continue;
      pagesData.push({page:p, text:clean});
    }catch(e){}
  }
  loaded = true;
}
loadSite();

// Fuzzy: allows misspelling - eigynt, gentelman, futre
function fuzzyMatch(text, keyword){
  if(text.includes(keyword)) return true;
  // check words close to keyword
  let words = text.split(" ");
  for(let w of words){
    if(w.length < 4) continue;
    let same = 0;
    for(let c of keyword){ if(w.includes(c)) same++; }
    if(same >= keyword.length - 1 && Math.abs(w.length - keyword.length) <= 2) return true;
  }
  return false;
}

function answer(q){
  let low = q.toLowerCase().trim();
  memory.asked++;
  if(!low) return "I am listening, please go ahead.";

  // Remember name
  if(low.includes("my name is")){
    let n = q.split(/my name is/i)[1].trim().split(" ")[0];
    n = n.replace(/[^a-zA-Z]/g,"");
    memory.name = n;
    return "It is a pleasure to meet you, " + n + ". A Gentleman always remembers a name. How may I assist you today?";
  }
  if(low.includes("what is my name") && memory.name) return "Your name is " + memory.name + ", and I remember it with respect.";
  if(low.includes("what is my name") && !memory.name) return "You have not told me your name yet. May I know your name? A Gentleman always asks politely.";

  // Follow-up: yes / no
  if(low === "yes" || low === "yeah" || low === "ok" || low === "sure"){
    if(memory.lastPage) return "Wonderful. Please open " + memory.lastPage + " - you will find the full story there. Would you like me to explain another topic?";
    if(memory.lastTopic) return "Wonderful. I am glad you want to know more about " + memory.lastTopic + ". Ask me 'tell me more' and I will continue.";
    return "Wonderful. What would you like to explore next? Try 'Gentleman mindset' or 'Future life'.";
  }
  if(low === "no" || low === "nah"){
    return "No problem at all, I respect your choice. What else would you like to talk about? I can suggest: Eigyent, Future tech, AI, or Space.";
  }
  if(low.includes("tell me more") && memory.lastTopic){
    return "Certainly. You asked about " + memory.lastTopic + ". A Gentleman always goes deeper: it is not just about knowing, it is about living it everyday with discipline and respect. Would you like an example?";
  }

  // Greetings
  if(low === "hi" || low === "hello" || low === "hey" || low.includes("good morning") || low.includes("good evening") || low.includes("good day")){
    return "Good day" + (memory.name ? ", " + memory.name : "") + ". Welcome to Eigyent. It is a pleasure to have you here. May I help you learn about Eigyent, Gentleman mindset, or the Future?";
  }
  if(low.includes("how are you")) return "I am doing very well, thank you for asking - a Gentleman always asks. I am learning and growing everyday. How are you doing today?";
  if(low.includes("bye") || low.includes("goodbye")) return "It was an honour talking to you" + (memory.name ? ", " + memory.name : "") + ". Take care, stay disciplined, and come back anytime. A Gentleman always leaves the door open.";
  if(low.includes("thank")) return "You are most welcome. It was my pleasure.";

  // Smart QA with fuzzy
  for(let item of QA){
    for(let key of item.k){
      if(fuzzyMatch(low, key)){
        memory.lastTopic = key;
        memory.lastAnswer = item.a;
        return item.a + " Would you like me to explain more, or show you the page?";
      }
    }
  }

  // Smart search in your site pages
  let words = low.split(" ").filter(w => w.length > 3);
  let best = null, bestScore = 0;
  for(let p of pagesData){
    let score = 0;
    for(let w of words){ if(fuzzyMatch(p.text, w)) score++; }
    if(score > bestScore){ bestScore = score; best = p; }
  }
  if(best && bestScore > 0){
    let sentences = best.text.split(".").filter(s => s.length > 20 && s.length < 250 && !s.includes("{") && !s.includes("function"));
    let found = sentences.find(s => words.some(w => fuzzyMatch(s, w))) || sentences[0];
    if(found){
      memory.lastTopic = best.page;
      memory.lastPage = best.page;
      return "Certainly. From " + best.page + ": " + found.trim() + ". Say 'yes' and I will take you there.";
    }
  }

  // Gentleman fallback - never rude
  return "Forgive me" + (memory.name ? ", " + memory.name : "") + ", I did not quite understand that, but I would still like to help. I know best about: Eigyent, Gentleman mindset, Future life, Future tech, AI, Space, and Money. Which one shall we explore? Or type 'help'.";
}
