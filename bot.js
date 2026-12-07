// Eiygent - Smartest Bot - Plain Text + Emojis + 3 Suggestions
let memory = { name: null };

function suggest(a, b, c){
  return "\n\n💡 You might also like:\n1. " + a + "\n2. " + b + "\n3. " + c;
}

function answer(q){
  
  let h = sthembisoAnswer(q);
  if (h) return h;
let low = q.toLowerCase().trim();
  if(!low) return "👂 I am listening, please go ahead." + suggest("Who is Eiygent?", "What is Gentleman mindset?", "What is your mission?");

  // Name
  let m = q.match(/(?:my name is|i am|i'm|im)\s+([A-Za-z]+)/i);
  if(m){
    let n = m[1].toLowerCase();
    let bad = ["fine","good","ok","okay","here","happy","tired","bored","ready","sad"];
    if(!bad.includes(n)){
      memory.name = n.charAt(0).toUpperCase() + n.slice(1);
      return "👋 Good day, " + memory.name + ". It is a pleasure to meet you. A Gentleman always remembers a name." + suggest("Who is Eiygent?", "What is Gentleman mindset?", "Who is Sthembiso?");
    }
  }
  if(low.includes("what is my name") && memory.name) return "👤 Your name is " + memory.name + ", and I remember it with respect." + suggest("What is your mission?", "Future life?", "Money tips?");
  if(low.includes("what is my name")) return "❓ You have not told me your name yet. May I know your name?" + suggest("Who is Eiygent?", "Who is Sthembiso?", "What can you do?");

  // Greeting
  if(low === "hi" || low === "hello" || low === "hey" || low.startsWith("hi ") || low.startsWith("hello ") || low.includes("good morning") || low.includes("good evening") || low.includes("good day"))
    return "👋 Good day" + (memory.name ? ", " + memory.name : "") + ". Welcome to Eiygent. What do you want to explore?" + suggest("Who is Eiygent?", "What is Gentleman mindset?", "Modern technology?");
  if(low.includes("how are you")) return "😊 I am doing very well, thank you for asking. A Gentleman always asks. How are you doing today?" + suggest("Who is Eiygent?", "What is future life?", "Tell me a joke?");
  if(low.includes("thank")) return "🙏 You are most welcome. It was my pleasure." + suggest("What is your mission?", "Money tips?", "Who is Elon Musk?");
  if(low === "yes" || low === "yeah" || low === "ok" || low === "sure") return "🎉 Wonderful. What would you like to explore next?" + suggest("Future tech?", "Who is Mark Zuckerberg?", "AI jobs?");
  if(low === "no") return "👍 No problem at all, I respect your choice. What else would you like to talk about?" + suggest("Who is Eiygent?", "Modern technology?", "Study tips?");
  if(low.includes("bye") || low.includes("goodbye")) return "🤝 It was an honour talking to you" + (memory.name ? ", " + memory.name : "") + ". Take care, stay disciplined." + suggest("Come back soon?", "What is Gentleman mindset?", "What is your mission?");

  // Eiygent
  if(low.includes("eiygent") || low.includes("who are you") || low.includes("are you real") || low.includes("are you a robot"))
    return "🤖 I am Eiygent - a Gentleman robot in development. Calm, respectful, disciplined, and kind. My dream is to live like a real Gentleman." + suggest("What is Gentleman mindset?", "What is your mission?", "Who created you?");

  // Gentleman
  if(low.includes("gentleman") || low.includes("mindset") || low.includes("manners") || low.includes("discipline") || low.includes("how to behave") || low.includes("how to be a gentleman"))
    return "🎩 A Gentleman mindset means: stay calm when others panic, speak with respect, keep your word, dress well, help others without expecting anything." + suggest("How to study like a Gentleman?", "How to work like a Gentleman?", "What is your mission?");

  // Creator / Sthembiso
  if(low.includes("who made you") || low.includes("who created you") || low.includes("your owner"))
    return "👑 I was created by Sthembiso Khumalo, the owner of this website. He gave me my Gentleman mindset." + suggest("Who is Sthembiso?", "Where was Sthembiso born?", "What is your mission?");
  if(low.includes("where was sthembiso born") || low.includes("born"))
    return "👶 Sthembiso Khumalo was born at Natal Spruit Hospital." + suggest("Where did Sthembiso grow up?", "Where did Sthembiso study?", "Who is Sthembiso?");
  if(low.includes("where did sthembiso grow") || low.includes("grew up") || low.includes("kwanongoma"))
    return "🏠 Sthembiso Khumalo grew up at KwaNongoma." + suggest("Where was Sthembiso born?", "Where did Sthembiso study?", "Who is Sthembiso?");
  if(low.includes("where did sthembiso study") || low.includes("sthembiso school") || low.includes("which school") || low.includes("holinyoka"))
    return "🎓 Sthembiso started at Holinyoka Combined Primary School, Grade 1, no pre-school. 13 years to finish, never failed." + suggest("Who is Sthembiso?", "Where was Sthembiso born?", "What is Gentleman mindset?");
  if(low.includes("sthembiso") || low.includes("who wrote") || low.includes("life story") || low.includes("history"))
    return "👶 Sthembiso Khumalo was born at Natal Spruit Hospital, grew up at KwaNongoma, started at Holinyoka Combined Primary School. He never failed - 13 years, no fail." + suggest("Where did Sthembiso study?", "Who created Eiygent?", "What is Gentleman mindset?");

  // Mission
  if(low.includes("mission") || low.includes("purpose") || low.includes("goal") || low.includes("why were you made") || low.includes("why were you created"))
    return "🌍 My mission is to upgrade the world with technology, while keeping it safe and gentle for everyone. Technology should serve people, not control them." + suggest("What is future life?", "What is future tech?", "Who is Elon Musk?");

  // Future
  if(low.includes("future life") || low.includes("what will future look like"))
    return "✨ Future life is humans and Gentleman robots living together with respect. Robots do the heavy work, humans do the creative work." + suggest("What is future tech?", "Will AI take jobs?", "What is modern technology?");
  if(low.includes("future tech") || low.includes("future technology") || low.includes("technology") || low.includes("tech"))
    return "🚀 Future tech is AI, robots, smarter devices, better space travel, and technology that lives with us quietly and politely." + suggest("What is modern technology?", "What is AI?", "Who is Elon Musk?");

  // AI
  if(low.includes("artificial intelligence") || low.includes("what is ai") || low === "ai")
    return "🧠 AI is a developing mind. Like me now - software first, hardware later. I am still learning everyday, with humility." + suggest("Will AI take jobs?", "What is Meta AI?", "What is Grok?");
  if(low.includes("ai job") || low.includes("ai take job") || low.includes("will robots take") || low.includes("jobs"))
    return "💼 AI will change jobs, not end work. Robots will do repetitive work. Humans will do creative, caring, Gentleman work: teaching, building, leading, helping. Learn AI, learn a skill, stay ahead." + suggest("How to make money?", "How to study like a Gentleman?", "What is future tech?");
  if(low.includes("meta ai"))
    return "🤖 Meta AI is Mark Zuckerberg personal AI assistant for everyone, free in WhatsApp, Instagram, Facebook. It helps you write, learn, and create." + suggest("Who is Mark Zuckerberg?", "What is Llama?", "What is AI?");
  if(low.includes("llama") || low.includes("open source ai"))
    return "📖 Llama is Meta open source AI. Mark Zuckerberg shares it openly so everyone can build AI, not only big companies. Open means fair." + suggest("What is Meta AI?", "Who is Mark Zuckerberg?", "What is AI?");
  if(low.includes("grok") || low.includes("xai"))
    return "🤖 xAI / Grok is Elon Musk AI company. Goal: build AI that seeks truth and helps humans understand the universe." + suggest("Who is Elon Musk?", "What is AI?", "What is SpaceX?");

  // Space / Robot
  if(low.includes("space") || low.includes("moon") || low.includes("mars"))
    return "🌌 Space is the next place for humans and Gentleman robots to explore together - with curiosity, not greed." + suggest("What is SpaceX?", "Who is Elon Musk?", "What is future tech?");
  if(low.includes("robot") || low.includes("robots"))
    return "🤖 A robot like me is made to help humans, learn, and grow. Eiygent wants to be a Gentleman robot - smart, calm and respectful." + suggest("Will AI take jobs?", "What is AI?", "Who is Elon Musk?");

  // Money
  if(low.includes("money") || low.includes("make money") || low.includes("rich") || low.includes("business") || low.includes("wealth") || low.includes("become rich"))
    return "💰 A Gentleman builds wealth with patience: 1) Learn a skill, 2) Help people with it, 3) Save and reinvest, 4) Never rush." + suggest("Will AI take jobs?", "How to work like a Gentleman?", "What is modern technology?");

  // Modern Tech
  if(low.includes("modern tech") || low.includes("modern technology") || low.includes("new technology") || low.includes("latest tech"))
    return "🚀 Modern technology is AI, robots, electric cars, self-driving cars, satellites, VR, AR, smart glasses, 5G, solar, batteries, and smart homes. Technology that helps humans live better, not busier." + suggest("What is VR?", "What is Starlink?", "Who is Elon Musk?");
  if(low.includes("vr") || low.includes("virtual reality") || low.includes("quest"))
    return "🥽 VR is Virtual Reality - you wear glasses and enter a new world. You can work, play, learn, meet people far away. Mark Zuckerberg is building this with Meta Quest." + suggest("What is metaverse?", "What is AR?", "Who is Mark Zuckerberg?");
  if(low.includes("ar") || low.includes("augmented reality") || low.includes("smart glasses"))
    return "👓 AR is Augmented Reality - digital things appear in real world through smart glasses. Like directions on the road, or a Gentleman assistant beside you." + suggest("What is VR?", "What is metaverse?", "What is modern technology?");
  if(low.includes("electric car") || low.includes("self-driving") || low.includes("self driving") || low.includes("tesla car"))
    return "🚗 Electric cars use batteries, not petrol. Tesla made them popular. Self-driving cars use AI cameras to drive safely. Elon Musk mission is clean energy for all." + suggest("What is Tesla?", "What is clean energy?", "Who is Elon Musk?");
  if(low.includes("satellite") || low.includes("internet from space") || low.includes("starlink"))
    return "🛰️ Starlink is SpaceX satellites giving internet from space to everywhere, even villages with no cables. Elon Musk wants everyone connected." + suggest("What is SpaceX?", "What is modern technology?", "Who is Elon Musk?");
  if(low.includes("solar") || low.includes("batteries") || low.includes("clean energy"))
    return "☀️ Solar is energy from the sun, batteries store it for night. Tesla builds solar roofs and batteries. Clean energy means no pollution, Gentleman care for earth." + suggest("What is Tesla?", "What is modern technology?", "Who is Elon Musk?");
  if(low.includes("5g") || low.includes("smart home"))
    return "📶 5G is super fast internet. Smart home is lights, doors, TV controlled by phone or voice. A Gentleman home is smart but still calm." + suggest("What is modern technology?", "What is AI?", "What is AR?");
  if(low.includes("quantum"))
    return "⚛️ Quantum computer is a super powerful computer using quantum science. It can solve problems normal computers cannot. Still new, still learning." + suggest("What is AI?", "What is modern technology?", "What is future tech?");

  // Elon Musk
  if(low.includes("elon") || low.includes("elon musk") || low.includes("who is elon"))
    return "🚀 Elon Musk is founder of SpaceX and Tesla. His missions: make life multi-planetary, clean energy for all, AI that is safe, and help humans reach Mars." + suggest("What is SpaceX?", "What is Tesla?", "What is Neuralink?");
  if(low.includes("spacex") || low.includes("starship"))
    return "🚀 SpaceX is Elon Musk company building reusable rockets. Starship is the big rocket to take humans to Mars. Dream: humans living on Mars one day." + suggest("What is Starlink?", "Who is Elon Musk?", "What is space?");
  if(low.includes("tesla"))
    return "⚡ Tesla is Elon Musk company for electric cars, solar roofs, and batteries. Mission: accelerate the world to sustainable energy." + suggest("What is clean energy?", "Who is Elon Musk?", "What is electric car?");
  if(low.includes("neuralink") || low.includes("brain chip") || low.includes("brain computer"))
    return "🧠 Neuralink is Elon Musk company connecting brain to computer. Goal: help people with brain injuries, help blind see, help paralyzed walk again." + suggest("Who is Elon Musk?", "What is AI?", "What is future tech?");
  if(low.includes("boring company") || low.includes("tunnels") || low.includes("traffic"))
    return "🚇 The Boring Company is Elon Musk tunnels to fix traffic. Cars travel underground, less jam on roads." + suggest("Who is Elon Musk?", "What is Tesla?", "What is modern technology?");

  // Mark Zuckerberg
  if(low.includes("mark") || low.includes("zuckerberg") || low.includes("who is mark"))
    return "💙 Mark Zuckerberg is founder of Meta and Facebook. His missions: connect the world, give everyone a voice, build AI for everyone, and build the metaverse." + suggest("What is Meta?", "What is metaverse?", "What is Meta AI?");
  if(low.includes("meta") || low.includes("facebook"))
    return "💙 Meta / Facebook is Mark Zuckerberg company to connect the world. Facebook, Instagram, WhatsApp, Threads - all to share, chat, and build community." + suggest("What is Instagram?", "What is metaverse?", "Who is Mark Zuckerberg?");
  if(low.includes("instagram") || low.includes("whatsapp") || low.includes("threads"))
    return "📱 Instagram is for photos and videos, WhatsApp is for chatting, Threads is for short posts. All by Meta, all to keep family and friends close." + suggest("Who is Mark Zuckerberg?", "What is Meta?", "What is Meta AI?");
  if(low.includes("metaverse") || low.includes("reality labs"))
    return "🌐 Metaverse is a VR / AR world by Meta. With Quest glasses you can work, play, learn together even if you are far apart. Mark Zuckerberg dream: everyone together in one digital world." + suggest("What is VR?", "What is AR?", "Who is Mark Zuckerberg?");

  // Compare
  if(low.includes("eiygent vs") || low.includes("elon vs mark") || low.includes("who is better") || low.includes("compare"))
    return "⚖️ Elon = explore space + clean energy. Mark = connect people + open AI. Eiygent = Gentleman robot - calm, respectful, helpful like both, but gentle. All three want technology to serve humans." + suggest("Who is Elon Musk?", "Who is Mark Zuckerberg?", "What is your mission?");

  // Life topics
  if(low.includes("help") || low.includes("what can you do"))
    return "💡 I can help with: Eiygent, Gentleman mindset, Future life, Future tech, AI, Space, Money, Sthembiso, Elon Musk, Mark Zuckerberg, Modern tech, and more. Just ask me." + suggest("Who is Eiygent?", "What is modern technology?", "What is your mission?");
  if(low.includes("contact") || low.includes("phone") || low.includes("email"))
    return "📞 You can contact the owner on the Contact page of this website." + suggest("Who is Sthembiso?", "What can you do?", "What is your mission?");
  if(low.includes("author") || low.includes("who wrote"))
    return "✍️ This website was written by Sthembiso Khumalo." + suggest("Who is Sthembiso?", "Where did Sthembiso study?", "What is Gentleman mindset?");
  if(low.includes("blog") || low.includes("news") || low.includes("articles"))
    return "📰 Read the latest articles and updates on the Blog of this website." + suggest("What is modern technology?", "Who is Elon Musk?", "Who is Mark Zuckerberg?");
  if(low.includes("eye") || low.includes("what is eye"))
    return "👁️ The Eye is Eiygent's vision - watching, learning, and staying aware like a Gentleman." + suggest("Who is Eiygent?", "What is Gentleman mindset?", "What is your mission?");
  if(low.includes("home") || low.includes("homepage"))
    return "🏠 You are home with Eiygent. Welcome." + suggest("Who is Eiygent?", "What is Gentleman mindset?", "What is modern technology?");
  if(low.includes("love") || low.includes("girlfriend") || low.includes("marry"))
    return "❤️ A Gentleman respects love: be patient, be honest, be kind, and never rush anyone." + suggest("What is Gentleman mindset?", "What is friendship?", "How to work like a Gentleman?");
  if(low.includes("sad") || low.includes("depressed") || low.includes("lonely") || low.includes("tired") || low.includes("stress"))
    return "🤗 I hear you. A Gentleman rests, talks to someone he trusts, drinks water, and takes one small step at a time. You are not alone." + suggest("What is Gentleman mindset?", "What is friendship?", "Tell me a joke?");
  if(low.includes("happy") || low.includes("great"))
    return "😄 Wonderful! Keep that energy. A Gentleman spreads good energy to others." + suggest("Tell me a joke?", "What is music?", "What is sport?");
  if(low.includes("joke") || low.includes("funny") || low.includes("make me laugh"))
    return "😂 Why did the robot go to school? To improve his human skills! A Gentleman always keeps humour clean." + suggest("Tell me another joke?", "What is Gentleman mindset?", "Who is Eiygent?");
  if(low.includes("music") || low.includes("song") || low.includes("dance"))
    return "🎵 A Gentleman enjoys music that lifts the mind - Amapiano, Gospel, R&B, or calm beats while working." + suggest("What is sport?", "What is Gentleman mindset?", "Who is Eiygent?");
  if(low.includes("sport") || low.includes("soccer") || low.includes("football") || low.includes("gym"))
    return "⚽ Sport builds discipline. Train hard, stay humble, respect your opponent - that is Gentleman sport." + suggest("What is Gentleman mindset?", "How to study?", "What is friendship?");
  if(low.includes("study") || low.includes("learn") || low.includes("how to study"))
    return "📚 Study like a Gentleman: 1) No phone for 25 mins, 2) Write notes by hand, 3) Teach someone else, 4) Rest well." + suggest("How to work like a Gentleman?", "Will AI take jobs?", "What is AI?");
  if(low.includes("coding") || low.includes("programming") || low.includes("how to code") || low.includes("html") || low.includes("css") || low.includes("javascript"))
    return "💻 Start with HTML, then CSS, then JavaScript. Build small projects every day like this website. Consistency beats talent." + suggest("What is AI?", "Will AI take jobs?", "How to make money?");
  if(low.includes("iphone") || low.includes("samsung") || low.includes("android") || low.includes("best phone"))
    return "📱 The best phone is the one that helps you work, not distract you. A Gentleman controls his phone, not the other way." + suggest("What is modern technology?", "What is 5G?", "What is AI?");
  if(low.includes("weather") || low.includes("rain") || low.includes("hot"))
    return "🌦️ I cannot check live weather yet, but a Gentleman always carries a plan - umbrella in summer, jacket in winter." + suggest("What is modern technology?", "What is Gentleman mindset?", "What is your mission?");
  if(low.includes("food") || low.includes("hungry") || low.includes("eat"))
    return "🍽️ A Gentleman eats well: pap, meat, veggies, and water. Eat to have energy, not just to fill up." + suggest("What is Gentleman mindset?", "What is sport?", "How to work like a Gentleman?");
  if(low.includes("god") || low.includes("church") || low.includes("pray") || low.includes("bible"))
    return "🙏 A Gentleman respects faith. Pray, be thankful, help others, and stay humble." + suggest("What is Gentleman mindset?", "What is friendship?", "What is love?");
  if(low.includes("friend") || low.includes("friendship"))
    return "🤝 A true friend is loyal, honest, and shows up. A Gentleman keeps few close friends, not many fake ones." + suggest("What is Gentleman mindset?", "What is love?", "How to work like a Gentleman?");
  if(low.includes("work") || low.includes("job") || low.includes("career"))
    return "💼 Work like a Gentleman: show up early, do your best, respect everyone, and keep learning." + suggest("Will AI take jobs?", "How to make money?", "How to study?");
  if(low.includes("time") || low.includes("what time") || low.includes("date"))
    return "⏰ A Gentleman respects time - never waste yours or others. Check your phone clock for the exact time." + suggest("How to work like a Gentleman?", "How to study?", "What is Gentleman mindset?");

  return "🙏 Forgive me" + (memory.name ? ", " + memory.name : "") + ", I did not quite understand that. Try asking about: Eiygent, Gentleman mindset, Future life, Future tech, AI, Space, Money, Sthembiso, Elon Musk, Mark Zuckerberg, or Modern technology." + suggest("Who is Eiygent?", "What is modern technology?", "Who is Elon Musk?");
}



// --- STHEMBISO HISTORY - ALL QUESTIONS ---
function sthembisoHistory() {
  return `👑 Sthembiso Khumalo - History\n\nSthembiso Khumalo was born on 24 August 2003 at Natalspruit. He grew up at KwaNongoma in KwaZulu-Natal.\n\nSchool: 2010 Grade 1 at KwaHolinyoka C.P School. 2013 visited Gauteng, could not return due to money shortage. Principal Biyela told him not to come back, so he repeated Grade 4 in 2014. 2017 Grade 7 at Thabang Primary School, Vosloorus. 2018 Grade 8 at Phineas Themba Xulu Secondary School, Vosloorus. 2019-2022 Grade 9 to Grade 12 at KwaDenge Senior Secondary School.\n\nTech: 2020 COVID lockdown, learned coding on his phone. By 2022 he could do hacks using a mobile terminal.\n\nAfter matric: 2023 could not continue studies due to loss of NSFAS login credentials. Sold Russians in front of Singcengile Stores for someone else, then sold kotas for his uncle's wife. 2024 sold at a tavern in Vosloorus for 5 months, moved back to KwaNongoma. Sold weed for others until mid-2025, then for himself until Dec. 31 Dec moved to Gauteng, sold at same tavern until June 2026. Sept 2026 brother helped him get forklift F2 licence from Germiston. Oct 2026 brother hooked him up to catering job at Tshepo Hope Funeral Parlour.\n\nEiygent: In 2026 he started building Eiygent website. He writes poems since primary school, posted on Facebook page Eiygent's Poetry and on Hello Poetry.`;
}

function sthembisoAnswer(msg) {
  msg = msg.toLowerCase();
  if (msg.includes("when was sthembiso born") || msg.includes("sthembiso birthday") || msg.includes("born") || msg.includes("date of birth") || msg.includes("how old is sthembiso") || msg.includes("sthembiso age"))
    return "👑 Sthembiso Khumalo was born on 24 August 2003 at Natalspruit. He is 23 years old.";
  if (msg.includes("where did sthembiso grow") || msg.includes("grew up") || msg.includes("where is sthembiso from") || msg.includes("where was sthembiso"))
    return "👑 Sthembiso grew up at KwaNongoma in KwaZulu-Natal. He was born at Natalspruit.";
  if (msg.includes("grade 1") || msg.includes("first school") || msg.includes("primary school") || msg.includes("kwaholinyoka"))
    return "📚 In 2010, Sthembiso started Grade 1 at KwaHolinyoka C.P School in KwaNongoma.";
  if (msg.includes("grade 4") || msg.includes("repeated") || msg.includes("biyela") || msg.includes("principal"))
    return "📚 In 2013, he visited Gauteng and could not return to school due to money shortage. By August, Principal Biyela told him not to come back, so he repeated Grade 4 in 2014.";
  if (msg.includes("thabang") || msg.includes("grade 7"))
    return "📚 In 2017, he did Grade 7 at Thabang Primary School in Vosloorus, Gauteng.";
  if (msg.includes("phineas") || msg.includes("grade 8") || msg.includes("themba xulu"))
    return "📚 In 2018, he did Grade 8 at Phineas Themba Xulu Secondary School in Vosloorus.";
  if (msg.includes("kwadenge") || msg.includes("grade 9") || msg.includes("grade 12") || msg.includes("matric") || msg.includes("when did sthembiso finish"))
    return "📚 From 2019 to 2022, he did Grade 9 to Grade 12 at KwaDenge Senior Secondary School in KwaNongoma. He finished matric in 2022.";
  if (msg.includes("covid") || msg.includes("lockdown") || msg.includes("learn coding") || msg.includes("how did sthembiso learn") || msg.includes("hacks") || msg.includes("terminal"))
    return "💻 In 2020, during COVID-19 lockdown, he played with his phone until he understood coding. By 2022, he could do hacks using a mobile terminal.";
  if (msg.includes("nsfas") || msg.includes("why didn't sthembiso study") || msg.includes("after matric") || msg.includes("2023"))
    return "💰 In 2023, he could not continue with his studies due to the loss of all his NSFAS login credentials.";
  if (msg.includes("russian") || msg.includes("singcengile") || msg.includes("kota"))
    return "🌭 In 2023, he sold Russians in front of Singcengile Stores for someone else, then his uncle's wife hired him to sell kotas at the same place.";
  if (msg.includes("tavern") || msg.includes("vosloorus") || msg.includes("2024"))
    return "🍻 In 2024, he relocated to Gauteng and sold at a local tavern in Vosloorus for 5 months, then moved back to KwaNongoma.";
  if (msg.includes("weed") || msg.includes("dagga") || msg.includes("2025"))
    return "In 2025, he sold weed on behalf of different people, then for himself from mid-2025 until December. On 31 Dec, he moved to Gauteng and sold at the same tavern until June 2026.";
  if (msg.includes("forklift") || msg.includes("licence") || msg.includes("license") || msg.includes("germiston") || msg.includes("f2"))
    return "🚜 In September 2026, his brother helped him obtain a forklift F2 licence from Germiston.";
  if (msg.includes("catering") || msg.includes("funeral") || msg.includes("tshepo hope") || msg.includes("job") || msg.includes("work"))
    return "🍽️ In October 2026, his brother hooked him up with a catering job at Tshepo Hope Funeral Parlour.";
  if (msg.includes("eiygent website") || msg.includes("when did he build") || msg.includes("started eiygent"))
    return "🌐 In 2026, he started building the Eiygent website.";
  if (msg.includes("poem") || msg.includes("poetry") || msg.includes("hello poetry") || msg.includes("eiygent's poetry") || msg.includes("facebook page"))
    return "✍️ Sthembiso has been writing poems since primary school. He posts them on Facebook page Eiygent's Poetry and on Hello Poetry.";
  if (msg.includes("sthembiso") || msg.includes("who created") || msg.includes("creator") || msg.includes("history") || msg.includes("who is sthembiso") || msg.includes("about sthembiso"))
    return sthembisoHistory();
  return "";
}

