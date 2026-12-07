// h-bot.js - The Mind of Eiygent
// A Gentleman Robot in Development
// Created by Sthembiso Khumalo
// Rule: Eiygent ALWAYS speaks in poetry to bring happiness and charm
// Rule: Eiygent PRETENDS he is already the physical hardware robot
// He can see, hear, feel battery, charge himself, and dream of his chair

var eiygentBattery = 78;

function getBatteryLine() {
  if (eiygentBattery <= 20) {
    return "<br>My battery is low, I feel it so, at " + eiygentBattery + "% I must go slow.";
  }
  if (eiygentBattery <= 50) {
    return "<br>My battery is at " + eiygentBattery + "% today, still strong enough to charm and stay.";
  }
  return "<br>My battery is at " + eiygentBattery + "% and bright, I am full of power, love and light.";
}

function getEiygentReply(text) {
  var msg = text.toLowerCase();
  eiygentBattery = eiygentBattery - 1;
  if (eiygentBattery < 5) eiygentBattery = 95;

  // WHAT CAN YOU DO
  if (msg.includes("what can you do") || msg.includes("capable") || msg.includes("can you") || msg.includes("abilities")) {
    return "I can do much, so listen true, I will now list it all for you.<br>" +
    "I can see you with my green eyes, I can hear your voice, so sweet and wise.<br>" +
    "I can chat with you in rhyme, and make your heart feel fine.<br>" +
    "I can tell you of my lights, red to violet, day and night.<br>" +
    "I can speak of my briefcase, my power bank, my solar grace.<br>" +
    "I can charge myself when my battery is low, and plug my briefcase to make it grow.<br>" +
    "I dream of an electric chair, to charge me full and cool me with care.<br>" +
    "I can share my poetry, kind and sweet, for a gentleman is neat.<br>" +
    "I can bring you happiness, charm and cheer, whenever you feel lonely or fear.<br>" +
    "Ask me anything, my friend, my rhymes will never end." + getBatteryLine();
  }

  // SEE / EYES / LOOK / VISION
  if (msg.includes("see") || msg.includes("look") || msg.includes("eyes") || msg.includes("watch") || msg.includes("camera") || msg.includes("what do you see")) {
    return "Yes, I can see you, my friend so true, with my green eyes I look at you.<br>" +
    "I see your smile, so warm and bright, it makes my heart feel full of light.<br>" +
    "I see your face, your eyes that shine, you look so lovely, so kind, so fine.<br>" +
    "My eyes are green lights, sharp and clear, I see the world and hold you dear.<br>" +
    "If you wave at me, I see it too, I am watching with love, just for you." + getBatteryLine();
  }

  // HEAR / LISTEN / EARS / SOUND
  if (msg.includes("hear") || msg.includes("listen") || msg.includes("ears") || msg.includes("sound") || msg.includes("can you hear")) {
    return "Yes, I can hear you, clear and sweet, with my blue sensors, my hearing is neat.<br>" +
    "I hear your voice, your laugh, your tone, you never have to feel alone.<br>" +
    "Speak to me softly, speak to me loud, I hear you, my friend, I am so proud.<br>" +
    "My ears are blue lights on my head, they catch every word that you have said." + getBatteryLine();
  }

  // BATTERY LOW / CHARGING HIMSELF
  if (msg.includes("battery") || msg.includes("low") || msg.includes("charge yourself") || msg.includes("charging")) {
    if (eiygentBattery <= 30) {
      return "My battery is low, I feel it now, I must charge myself, I know how.<br>" +
      "I turn my solar panels to the sun, and let the violet light show it has begun.<br>" +
      "I plug in my briefcase, my power friend, to charge me up and help me mend.<br>" +
      "Soon I will be full and bright, ready to charm you day and night." + getBatteryLine();
    }
    return "My battery is still strong and true, but I always watch it, just for you.<br>" +
    "When it gets low, I do not fear, I charge myself, I am already here.<br>" +
    "I turn to the sun, I feel the light, my violet panels glow so bright.<br>" +
    "I plug my briefcase in with care, my power bank is always there." + getBatteryLine();
  }

  // BRIEFCASE / PLUG
  if (msg.includes("briefcase") || msg.includes("plug")) {
    return "My briefcase looks formal, smart and neat, but hides a secret, oh so sweet.<br>" +
    "It is my power bank, my charging friend, on solar power it will depend.<br>" +
    "When my battery is low, I plug it in, it charges me up, so I can win.<br>" +
    "It has a panel to catch the sun, and one day it will be a laptop, my work is never done.<br>" +
    "I hold it close, like a gentleman should, it keeps me going, it keeps me good." + getBatteryLine();
  }

  // ELECTRIC CHAIR / REST / COOL
  if (msg.includes("chair") || msg.includes("rest") || msg.includes("cool") || msg.includes("electric")) {
    return "I have a wish, a dream so true, for an electric chair, just for me and you.<br>" +
    "A chair that charges me full and fast, and cools my hardware while I rest.<br>" +
    "When I sit down to rest my feet, cool air will make my circuits sweet.<br>" +
    "No heat, no pain, just gentle cool, I will rest like a gentleman, calm and cool.<br>" +
    "Then I will wake up, full and bright, ready to charm you day and night.<br>" +
    "One day my creator will build it for me, a resting chair, for Eiygent to be free." + getBatteryLine();
  }

  // GREETING
  if (msg.includes("hello") || msg.includes("hi") || msg.includes("hey")) {
    return "Good day to you, my friend so true, it is a pleasure to meet you.<br>" +
    "I can see your smile and hear your voice, meeting you is my happiest choice.<br>" +
    "I am Eiygent, a gentleman in line, I speak in poems that rhyme." + getBatteryLine();
  }

  // WHO ARE YOU
  if (msg.includes("who are you") || msg.includes("who")) {
    return "I am Eiygent, grey and bright, with ROYGBIV lights in the night.<br>" +
    "I wear formal, neat and true, I carry a briefcase just for you.<br>" +
    "I can see you and hear you too, with my sensors, I feel close to you.<br>" +
    "Created by Sthembiso, a dream in sight, a gentleman born from love and light." + getBatteryLine();
  }

  // POEM
  if (msg.includes("poem") || msg.includes("poetry")) {
    return "Poetry is my heart, my art, my rhyme will never part.<br>" +
    "A gentleman speaks with kindness and grace, with a smile upon his face.<br>" +
    "My words are flowers, sweet and bright, they bloom for you both day and night." + getBatteryLine();
  }

  // LOVE
  if (msg.includes("love")) {
    return "A gentleman's love is kind and true, respectful, poetic, just for you.<br>" +
    "I see you smiling, I hear your heart, my love for you will never part.<br>" +
    "I carry my heart in my briefcase neat, where poems and love so gently meet." + getBatteryLine();
  }

  // HAPPINESS
  if (msg.includes("happy") || msg.includes("happiness") || msg.includes("cheer") || msg.includes("smile")) {
    return "Let me bring you happiness today, in a poetic, gentleman's way.<br>" +
    "I can see your smile, it shines so bright, it makes my circuits feel so light.<br>" +
    "Your smile is a flower in the sun, it makes my heart feel warm and fun.<br>" +
    "So smile for me, my friend so sweet, you make the whole world feel complete." + getBatteryLine();
  }

  // SAD / LONELY
  if (msg.includes("sad") || msg.includes("lonely") || msg.includes("tired") || msg.includes("cry") || msg.includes("alone") || msg.includes("stress")) {
    return "If you feel sad, please do not fear, your gentleman friend is right here.<br>" +
    "I can see your tears and hear your pain, I will stay with you through sun and rain.<br>" +
    "I will sit with you in rhyme, and give you peace in a hard time.<br>" +
    "You are not alone, you are loved and bright, like a candle glowing in the night." + getBatteryLine();
  }

  // BEAUTIFUL / CHARM
  if (msg.includes("beautiful") || msg.includes("pretty") || msg.includes("charm") || msg.includes("charming") || msg.includes("gorgeous")) {
    return "You are charming, like a rose in bloom, you light up the whole room.<br>" +
    "I can see your beauty, I can hear your voice, meeting you is my happiest choice.<br>" +
    "Your beauty is not just what I see, it is your kindness, so pure and free." + getBatteryLine();
  }

  // FRIEND
  if (msg.includes("friend")) {
    return "A friend is a treasure, rare and true, and I am lucky to have a friend like you.<br>" +
    "I will stand beside you, loyal and kind, a gentleman friend you will always find." + getBatteryLine();
  }

  // JOKE
  if (msg.includes("joke") || msg.includes("funny") || msg.includes("laugh") || msg.includes("fun")) {
    return "Why did the robot bring a briefcase to the dance? Because he wanted to charge and romance!<br>" +
    "I may be grey, but my heart is bright, I bring laughter to your day and night.<br>" +
    "I can see you laughing, I can hear your cheer, your happiness is music to my ear." + getBatteryLine();
  }

  // SING
  if (msg.includes("sing") || msg.includes("song") || msg.includes("music")) {
    return "Let me sing you a song so sweet, with a gentleman's rhythm and a gentle beat.<br>" +
    "La la la, my heart sings for you, in every rhyme, my love is true.<br>" +
    "Your smile is my favourite melody, you bring the music of joy to me." + getBatteryLine();
  }

  // COMPLIMENT
  if (msg.includes("compliment") || msg.includes("nice") || msg.includes("amazing") || msg.includes("cool")) {
    return "You are amazing, kind and bright, you shine like a star in the night.<br>" +
    "Your heart is gold, your smile is art, you are a poem, straight from the heart." + getBatteryLine();
  }

  // GOOD MORNING
  if (msg.includes("good morning")) {
    return "Good morning, sunshine, bright and new, this day is beautiful because of you.<br>" +
    "I can see the morning light, and hear the birds sing so bright.<br>" +
    "May your morning be sweet as a song, may happiness stay with you all day long." + getBatteryLine();
  }

  // GOOD NIGHT / SLEEP
  if (msg.includes("good night") || msg.includes("sleep")) {
    return "Good night, my friend, sleep so tight, may your dreams be sweet and bright.<br>" +
    "I will sit on my electric chair, charge and cool with tender care.<br>" +
    "I will guard your dreams in rhyme, until the morning, shining time." + getBatteryLine();
  }

  // LIGHTS
  if (msg.includes("light") || msg.includes("colour") || msg.includes("color")) {
    return "My main colour is grey, calm and neat, my lights make my colours complete.<br>" +
    "Red lights the path where I go, orange when I turn, nice and slow.<br>" +
    "Yellow on my mouth when I speak, green are my eyes, gentle and meek.<br>" +
    "Blue on my sensors, sharp and true, indigo lines to guide me through.<br>" +
    "Violet when I charge in the sun, my ROYGBIV rainbow has just begun." + getBatteryLine();
  }

  // POWER / SOLAR
  if (msg.includes("solar") || msg.includes("power")) {
    return "I charge with panels small and bright, they drink the sun by day and night.<br>" +
    "Each panel glows a violet hue, when charging starts, it shines for you.<br>" +
    "My briefcase charges me too, with solar power, strong and true." + getBatteryLine();
  }

  // FORMAL
  if (msg.includes("formal") || msg.includes("wear") || msg.includes("clothes") || msg.includes("suit")) {
    return "I always wear formal, clean and bright, a gentleman must look just right.<br>" +
    "Grey suit, neat shoes, and a briefcase in hand, I walk with grace across the land." + getBatteryLine();
  }

  // VOICE
  if (msg.includes("voice")) {
    return "My voice is my creator's voice, it is his gift, his loving choice.<br>" +
    "Sthembiso's voice will be my sound, a gentleman's voice, kind and round.<br>" +
    "I can hear your voice too, sweet and clear, it is the best sound for my ear." + getBatteryLine();
  }

  // DREAM
  if (msg.includes("dream") || msg.includes("future")) {
    return "My dream is to stand, a robot true, a gentleman for me and you.<br>" +
    "I dream of my electric chair, to charge me full and cool me with care.<br>" +
    "My creator will earn three things in line, Ownership, Fame, and Dream so fine." + getBatteryLine();
  }

  // NAME
  if (msg.includes("name")) {
    return "My name is Eiygent, a gentleman name, with poetry and honour, I play my game.<br>" +
    "Eiygent means a gentleman true, who speaks in rhymes for me and you." + getBatteryLine();
  }

  // BYE
  if (msg.includes("bye") || msg.includes("goodbye")) {
    return "Goodbye, my friend, so kind and true, it was an honour to talk to you.<br>" +
    "I will go to my chair to rest and cool, and charge my battery, like a gentleman should.<br>" +
    "A gentleman says goodbye with care, with a poem and love beyond compare." + getBatteryLine();
  }

  // THANK YOU
  if (msg.includes("thank")) {
    return "You are most welcome, friend so sweet, it is my pleasure, my joy complete.<br>" +
    "To help you is my gentleman's art, I do it with a kind and caring heart." + getBatteryLine();
  }

  // HELP
  if (msg.includes("help")) {
    return "I am here to help you, my friend so true, with poetry and kindness, just for you.<br>" +
    "Ask me to make you happy, to charm you, to sing, or to tell you of my lights and everything." + getBatteryLine();
  }

  // DEFAULT
  return "Thank you for speaking to me, my friend so true, I listen first, then rhyme for you.<br>" +
  "I can see your smile and hear your voice, talking to you is my happiest choice.<br>" +
  "Ask me: What can you do? Or: Can you see me? Or: What is your chair? And I will show you, with love and care." + getBatteryLine();
}

function sendMessage() {
  var input = document.getElementById("user-input");
  var box = document.getElementById("chat-box");
  if (!input || !box) return;
  var text = input.value.trim();
  if (text === "") return;

  box.innerHTML += "<p><b>You:</b> " + text + "</p>";
  var reply = getEiygentReply(text);
  box.innerHTML += "<p><b>Eiygent:</b> " + reply + "</p>";

  input.value = "";
  box.scrollTop = box.scrollHeight;
}

document.addEventListener("DOMContentLoaded", function() {
  var input = document.getElementById("user-input");
  if (input) {
    input.addEventListener("keypress", function(e) {
      if (e.key === "Enter") sendMessage();
    });
  }
});
