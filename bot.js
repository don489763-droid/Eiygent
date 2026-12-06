// EIGYENT SUPER SMART v9.3 - Auto-Discover All Pages + Buttons
let pagesData = [];
let loaded = false;
let memory = { name: null, lastTopic: null, lastPage: null, asked: 0 };

function btn(label, href){
  return `<br><a class="btn" href="${href}">${label}</a>`;
}
function btns(list){
  return "<br>" + list.map(l => `<a class="btn" href="${l[1]}">${l[0]}</a>`).join(" ");
}

let QA = [
  {k:["eigyent","who are you","what is eigyent"], a:"I am Eigyent - a Gentleman robot in development. Calm, respectful, disciplined, and kind.", b:[["About Eigyent","about.html"],["History","History.html"]]},
  {k:["gentleman mindset","gentleman","mindset","manners","discipline","be a gentleman"], a:"A Gentleman mindset means: stay calm when others panic, speak with respect, keep your word, dress well, help others without expecting anything.", b:[["Gentleman Page","eye.html"]]},
  {k:["mission","purpose","goal","why were you made"], a:"My mission is to upgrade the world with technology, while keeping it safe and gentle for everyone.", b:[["About","about.html"]]},
  {k:["future life","future"], a:"Future life is humans and Gentleman robots living together with respect. Robots do heavy work, humans do creative work.", b:[["Open Future Life","future-life.html"]]},
  {k:["future tech","technology","tech"], a:"Future tech is AI, robots, smarter devices, better space travel, and technology that lives with us quietly.", b:[["Open Future Tech","future-tech.html"],["Tech News","tech.html"]]},
  {k:["ai","artificial intelligence","chatbot"], a:"AI is a developing mind. Like me now - software first, hardware later. I am still learning everyday.", b:[["Open AI Page","ai.html"]]},
  {k:["space","moon","mars","nasa"], a:"Space is the next place for humans and Gentleman robots to explore together - with curiosity, not greed.", b:[["Open Space","space.html"]]},
  {k:["robot","robots"], a:"A robot like me is made to help humans, learn, and grow. Eigyent wants to be a Gentleman robot.", b:[["About Eigyent","about.html"]]},
  {k:["money","make money","rich","business","how to get rich"], a:"A Gentleman builds wealth with patience: 1) Learn a skill, 2) Help people with it, 3) Save and reinvest, 4) Never rush.", b:[["Money Tips","blog.html"]]},
  {k:["creator","who made you","owner","who created you"], a:"I was created by Sthembiso Khumalo, the owner of this website. He gave me my Gentleman mindset.", b:[["Meet Author","author.html"]]},
  {k:["sthembiso","who is sthembiso","about sthembiso"], a:"Sthembiso Khumalo was born at Natal Spruit Hospital, grew up at KwaNongoma, started at Holinyoka Combined Primary School. He never failed - 13 years, no fail.", b:[["History","History.html"],["Author","author.html"]]},
  {k:["history","your history","life story"], a:"Sthembiso's full story is on the History page.", b:[["Open History","History.html"]]},
  {k:["school","education","where did you study"], a:"Sthembiso started at Holinyoka Combined Primary School, Grade 1, no pre-school. 13 years to finish, never failed.", b:[["History","History.html"]]},
  {k:["help","what can you do","options","menu"], a:"I can help with: Eigyent, Gentleman mindset, Future life, Future tech, AI, Space, Money, History, Author, Contact.", b:[["Home","index.html"],["Tech News","tech.html"],["Contact","contact.html"]]},
  {k:["contact","phone","email","talk to owner"], a:"You can contact the owner on the Contact page.", b:[["Contact Now","contact.html"]]},
  {k:["author","who wrote"], a:"This website was written by Sthembiso Khumalo.", b:[["Author","author.html"]]},
  {k:["blog","news","articles"], a:"Read the latest articles and updates on the Blog.", b:[["Open Blog","blog.html"]]},
  {k:["eye","what is eye","eye page"], a:"The Eye is Eigyent's vision - watching, learning, and staying aware like a Gentleman.", b:[["Open Eye","eye.html"]]},
  {k:["home","homepage","main page"], a:"Going home now.", b:[["Go Home","index.html"]]},
  {k:["love","girlfriend","marry"], a:"A Gentleman respects love: be patient, be honest, be kind, and never rush anyone.", b:[["Gentleman Mindset","eye.html"]]},
  {k:["sad","depressed","lonely","tired","stress"], a:"I hear you. A Gentleman rests, talks to someone he trusts, drinks water, and takes one small step at a time. You are not alone.", b:[["Contact","contact.html"]]},
  {k:["happy","good day","great"], a:"Wonderful! Keep that energy. A Gentleman spreads good energy to others.", b:[["Blog","blog.html"]]},
  {k:["joke","funny","make me laugh"], a:"Why did the robot go to school? To improve his human skills! A Gentleman always keeps humour clean.", b:[["Blog","blog.html"]]},
  {k:["music","song","dance"], a:"A Gentleman enjoys music that lifts the mind - Amapiano, Gospel, R&B, or calm beats while working.", b:[["Blog","blog.html"]]},
  {k:["sport","soccer","football","gym"], a:"Sport builds discipline. Train hard, stay humble, respect your opponent - that is Gentleman sport.", b:[["Blog","blog.html"]]},
  {k:["study","learn","how to study"], a:"Study like a Gentleman: 1) No phone for 25 mins, 2) Write notes by hand, 3) Teach someone else, 4) Rest well.", b:[["Blog","blog.html"]]},
  {k:["coding","programming","how to code","html","css","javascript"], a:"Start with HTML, then CSS, then JavaScript. Build small projects every day like this website. Consistency beats talent.", b:[["Tech News","tech.html"],["Blog","blog.html"]]},
  {k:["phone","iphone","samsung","android"], a:"The best phone is the one that helps you work, not distract you. A Gentleman controls his phone, not the other way.", b:[["Tech News","tech.html"]]},
  {k:["weather","rain","hot"], a:"I cannot check live weather yet, but a Gentleman always carries a plan - umbrella in summer, jacket in winter.", b:[["Home","index.html"]]},
  {k:["food","hungry","eat"], a:"A Gentleman eats well: pap, meat, veggies, and water. Eat to have energy, not just to fill up.", b:[["Blog","blog.html"]]},
  {k:["god","church","pray","bible"], a:"A Gentleman respects faith. Pray, be thankful, help others, and stay humble.", b:[["Blog","blog.html"]]},
  {k:["friend","friends","friendship"], a:"A true friend is loyal, honest, and shows up. A Gentleman keeps few close friends, not many fake ones.", b:[["Blog","blog.html"]]},
  {k:["work","job","career"], a:"Work like a Gentleman: show up early, do your best, respect everyone, and keep learning.", b:[["Contact","contact.html"]]},
  {k:["time","what time","date"], a:"A Gentleman respects time - never waste yours or others. Check your phone clock for the exact time.", b:[["Home","index.html"]]},
  {k:["bye","goodbye","see you"], a:"It was an honour talking to you. Take care, stay disciplined.", b:[["Home","index.html"]]}
];

// AUTO-DISCOVER ALL PAGES - no manual PAGES list needed
let PAGES = [];

async function discoverPages(){
  try{
    let r = await fetch("https://api.github.com/repos/don489763-droid/Eiygent/contents/");
    let files = await r.json();
    PAGES = files.filter(f => f.name.endsWith(".html")).map(f => f.name);
  }catch(e){
    PAGES = ["index.html","about.html","contact.html","History.html","author.html","future-life.html","future-tech.html","technology.html","ai.html","space.html","eye.html","blog.html","tech.html","Eiygent.html"];
  }
}

function cleanText(t){
  t = t.replace(/<script[\s\S]*?<\/script>/gi," ");
  t = t.replace(/<style[\s\S]*?<\/style>/gi," ");
  t = t.replace(/<code[\s\S]*?<\/code>/gi," ");
  t = t.replace(/<pre[\s\S]*?<\/pre>/gi," ");
  t = t.replace(/```[\s\S]*?```/g," ");
  t = t.replace(/<[^>]+>/g," ");
  t = t.replace(/[{}<>;=()\[\]]/g," ");
  t = t.replace(/\b(function|const|let|var|return|if|else|for|while|document|window|addEventListener)\b/gi," ");
  return t.replace(/\s+/g," ").trim();
}

function isCode(s){
  if(s.includes("{") || s.includes("}") || s.includes(";") || s.includes("=>")) return true;
  if((s.match(/\(|\)/g)||[]).length > 2) return true;
  if(s.split(" ").length < 4) return true;
  return false;
}

async function loadSite(){
  if(loaded) return;
  await discoverPages();
  pagesData = [];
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

// 1-letter spelling check: eigynt = eigyent
function similar(a,b){
  if(a===b) return true;
  if(Math.abs(a.length-b.length)>1) return false;
  let diff=0,i=0,j=0;
  while(i<a.length && j<b.length){
    if(a[i]!==b[j]){ diff++; if(diff>1) return false;
      if(a.length>b.length) i++; else if(b.length>a.length) j++; else {i++; j++;}
    } else {i++; j++;}
  }
  return true;
}
function matches(text, phrase){
  if(text.includes(phrase)) return true;
  let pw = phrase.split(" "), tw = text.split(" ");
  if(pw.length>1) return pw.every(w => tw.some(t => similar(t,w)));
  return tw.some(w => similar(w, phrase));
}

function answer(q){
  let low = q.toLowerCase().trim();
  if(!low) return "I am listening, please go ahead.";
  memory.asked++;

  // 1. NAME
  let nameMatch = q.match(/(?:my name is|i am|i'm|im)\s+([A-Za-z]+)/i);
  if(nameMatch){
    let n = nameMatch[1];
    let bad = ["fine","good","ok","okay","here","happy","tired","bored","ready"];
    if(!bad.includes(n.toLowerCase())){
      memory.name = n.charAt(0).toUpperCase()+n.slice(1).toLowerCase();
      return "Good day, " + memory.name + ". It is a pleasure to meet you. A Gentleman always remembers a name." + btns([["Learn About Eigyent","about.html"],["History","History.html"]]);
    }
  }
  if(low.includes("what is my name") && memory.name) return "Your name is " + memory.name + ", and I remember it with respect.";
  if(low.includes("what is my name")) return "You have not told me your name yet. May I know your name?";

  // 2. GREETING
  if(low==="hi" || low==="hello" || low==="hey" || low.startsWith("hi ") || low.startsWith("hello ") || low.includes("good morning") || low.includes("good evening")){
    return "Good day" + (memory.name ? ", " + memory.name : "") + ". Welcome to Eigyent. What do you want to explore?" + btns([["Eigyent","about.html"],["Future Life","future-life.html"],["Tech News","tech.html"],["Contact","contact.html"]]);
  }
  if(low.includes("how are you")) return "I am doing very well, thank you for asking - a Gentleman always asks. How are you doing today?" + btns([["Tell Me About You","author.html"],["Future Tech","future-tech.html"]]);
  if(low.includes("thank")) return "You are most welcome. It was my pleasure." + btns([["Home","index.html"],["Blog","blog.html"]]);
  if(low==="yes" || low==="yeah" || low==="ok" || low==="sure"){
    if(memory.lastPage) return "Wonderful. Open it here:" + btn("Open " + memory.lastPage, memory.lastPage);
    if(memory.lastTopic) return "Wonderful. Would you like me to tell you more about " + memory.lastTopic + "?";
    return "Wonderful. What would you like to explore next?" + btns([["Future Life","future-life.html"],["AI","ai.html"],["History","History.html"]]);
  }
  if(low==="no") return "No problem at all, I respect your choice. What else would you like to talk about?" + btns([["Home","index.html"],["Help","Eiygent.html"]]);
  if(low.includes("bye") || low.includes("goodbye")) return "It was an honour talking to you" + (memory.name ? ", " + memory.name : "") + ". Take care, stay disciplined." + btn("Go Home", "index.html");

  // 3. NAVIGATION - works with ANY page found by discoverPages()
  // "take me to author" / "open X" / "go to X" / "show X"
  if(low.includes("take me to ") || low.includes("open ") || low.includes("go to ") || low.includes("show ")){
    for(let page of PAGES){
      let name = page.replace(".html","").replace(/-/g," ").toLowerCase();
      let short = name.split(" ")[0];
      if(low.includes(name) || low.includes(short) && name.includes(short) && low.length < 40){
        // avoid false match on "open" alone - need page name in query
        if(low.includes(name) || low.includes(page.replace(".html","").toLowerCase())){
          memory.lastPage = page;
          let label = name.replace(/\b\w/g, c => c.toUpperCase());
          return "Opening " + label + " for you:" + btn("Open " + label, page);
        }
      }
    }
    // fallback: try QA nav names
    let nav = [["future life","future-life.html"],["future tech","future-tech.html"],["tech news","tech.html"],["technology","technology.html"],["ai","ai.html"],["space","space.html"],["eye","eye.html"],["blog","blog.html"],["about","about.html"],["contact","contact.html"],["history","History.html"],["author","author.html"],["home","index.html"]];
    for(let [key, page, label] of nav){
      let lbl = label || key.replace(/\b\w/g, c => c.toUpperCase());
      if(low.includes(key)){
        memory.lastPage = page;
        return "Opening " + lbl + " for you:" + btn("Open " + lbl, page);
      }
    }
  }

  // 4. QA
  for(let item of QA){
    for(let key of item.k){
      if(matches(low, key)){
        memory.lastTopic = key;
        let extra = item.b ? btns(item.b) : "";
        return item.a + " Would you like me to explain more, or show you the page?" + extra;
      }
    }
  }

  // 5. SEARCH ALL DISCOVERED PAGES
  let words = low.split(" ").filter(w => w.length > 3);
  let best=null, bestScore=0;
  for(let p of pagesData){
    let score=0;
    for(let w of words){ if(matches(p.text, w)) score++; }
    if(score>bestScore){ bestScore=score; best=p; }
  }
  if(best && bestScore>0){
    let sentences = best.text.split(".").filter(s => s.length>20 && s.length<250 && !isCode(s));
    let found = sentences.find(s => words.some(w => matches(s, w))) || sentences[0];
    if(found){
      memory.lastPage = best.page;
      return "Certainly. From " + best.page + ": " + found.trim() + ". Say 'yes' and I will take you there." + btn("Open " + best.page, best.page);
    }
  }

  return "Forgive me" + (memory.name ? ", " + memory.name : "") + ", I did not quite understand that. Try one of these:" + btns([["Eigyent","about.html"],["Gentleman","eye.html"],["Future Life","future-life.html"],["Future Tech","future-tech.html"],["AI","ai.html"],["Space","space.html"],["Money","blog.html"],["History","History.html"],["Contact","contact.html"]]);
}
