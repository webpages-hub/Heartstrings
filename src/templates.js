/* ─── CLIENT-SIDE NOTE GENERATOR ───────────────────────────────────
   Replaces the Anthropic API call with a rich template engine.
   No server, no token required.
──────────────────────────────────────────────────────────────────── */

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

/* Map a hex colour to a poetic descriptor */
function colorPoetry(hex) {
  try {
    const h6 = hex.replace("#", "");
    const r = parseInt(h6.slice(0, 2), 16);
    const g = parseInt(h6.slice(2, 4), 16);
    const b = parseInt(h6.slice(4, 6), 16);
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const l = (max + min) / 2 / 255;
    const d = max - min;
    let h = 0;
    if (d !== 0) {
      if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) * 60;
      else if (max === g) h = ((b - r) / d + 2) * 60;
      else h = ((r - g) / d + 4) * 60;
    }
    if (l > 0.88) return pick(["soft as first light", "gentle as morning mist", "bright as a new page"]);
    if (l < 0.22) return pick(["deep as a quiet night", "rich as velvet dusk", "dark as a held secret"]);
    if (h < 20 || h >= 340) return pick(["warm as embers", "rose-lit and tender", "flush with feeling"]);
    if (h < 50)  return pick(["golden as afternoon light", "honeyed and warm", "sun-kissed and luminous"]);
    if (h < 80)  return pick(["fresh as spring meadow", "alive and verdant", "lit like a field at noon"]);
    if (h < 160) return pick(["cool as still water", "sea-calm and clear", "tranquil as an open sky"]);
    if (h < 200) return pick(["sky-wide and hopeful", "cerulean and free", "as open as a clear morning"]);
    if (h < 260) return pick(["dreamy as twilight", "lavender-soft and poetic", "hued like a fading sunset"]);
    if (h < 310) return pick(["violet and luminous", "purple-deep and tender", "rich as dusk in bloom"]);
    return pick(["rosy and glowing", "blush-warm and lovely", "lit from within"]);
  } catch {
    return "warm and luminous";
  }
}

/* Build a signOff line */
function buildSignOff(senderName) {
  const closings = [
    "Yours, always and cheesily",
    "With more love than fits on one card",
    "With my whole, embarrassingly large heart",
    "Yours, completely and without reservation",
    "With love that refuses to be measured",
    "Ridiculously, tenderly, entirely yours",
    "With every good thing I have to give",
  ];
  const base = pick(closings);
  return senderName ? `${base}, ${senderName}` : base;
}

/* Wrap userNote or memory into paragraph text gracefully */
function embedUserNote(note) {
  if (!note || note.trim().length < 3) return null;
  const starters = [
    `I wanted you to know: ${note.trim()}.`,
    `More than anything, I mean this: ${note.trim()}.`,
    `If there is one thing I want you to carry with you, it is this: ${note.trim()}.`,
    `There is something I have been meaning to say. ${note.trim()}.`,
  ];
  return pick(starters);
}

function embedMemory(memory) {
  if (!memory || memory.trim().length < 3) return null;
  const starters = [
    `I keep thinking about ${memory.trim()}.`,
    `I will never forget ${memory.trim()}.`,
    `There are moments that live forever, and ${memory.trim()} is one of mine.`,
    `${memory.trim()} -- that is the kind of moment I carry with me always.`,
  ];
  return pick(starters);
}

/* ─── TEMPLATE LIBRARY ──────────────────────────────────────────── */
/* Each entry is a function that takes (name, rel, colour, userNote, memory)
   and returns { cardTitle, openingLine, p1, p2, p3, closingLine } */

const TEMPLATES = {

  /* ── BIRTHDAY ── */
  "birthday-lover": [
    (n, col) => ({
      cardTitle: `Happy Birthday, ${n}`,
      openingLine: `The day you were born, the world quietly became a better place.`,
      p1: `Every year I get to watch you step further into your own light, and every year I fall a little more in awe of who you are becoming. You carry yourself like you were made to take up exactly the space you occupy.`,
      p2: `I want you to know that loving you on your birthday feels like a privilege I will never take for granted. You are ${col}, alive and vivid and entirely yourself, and I am so glad you exist on this earth at the same time as me.`,
      p3: `Here is to the year ahead: may it be as bright and surprising as you deserve, full of moments that feel like rewards for showing up so beautifully every single day.`,
      closingLine: `Happy birthday to the one who makes my ordinary days feel extraordinary.`,
    }),
    (n, col) => ({
      cardTitle: `For You, On Your Day`,
      openingLine: `Another year of you, and somehow the world just keeps getting luckier.`,
      p1: `Birthdays are just the universe's way of asking us to stop and notice how far someone has come. And when I stop and notice you, ${n}, I am genuinely astonished by the kindness, the fire, and the grace you carry every day without even trying.`,
      p2: `You are the kind of person who makes rooms warmer just by walking into them. Loving you is easy in the way that sunlight is easy: obvious, necessary, and ${col}.`,
      p3: `This year is going to hold something beautiful for you. I am sure of it. Go find it, claim it, and know that I am cheering loudly from right here.`,
      closingLine: `Happy birthday, my favourite human being on the planet.`,
    }),
  ],
  "birthday-friend": [
    (n, col) => ({
      cardTitle: `Happy Birthday, ${n}`,
      openingLine: `Somewhere out there, someone is having a completely ordinary day and it is not you, because you were born today, and that changes everything.`,
      p1: `I have been trying to think of the best way to describe what your friendship means to me, and honestly? I keep running out of words. You are funny and warm and completely impossible to replace, and I am so glad the universe conspired to put us in each other's orbit.`,
      p2: `I want you to know that you are celebrated today, not just because it is your birthday, but because you make the people around you feel genuinely seen. You have a gift for that. It is rare and it is real and it matters more than you know. You are ${col} in the best possible way.`,
      p3: `Here is to another year of you doing your thing at full volume. May every good thing you have ever wished for decide today is the day to show up.`,
      closingLine: `Happy birthday. The cake better be worth it.`,
    }),
    (n, col) => ({
      cardTitle: `It Is Your Day, ${n}`,
      openingLine: `Today is the day you came into this world and made it significantly more entertaining.`,
      p1: `Knowing you has been one of the great joys of my life, and I do not say that lightly. You are the kind of friend people write songs about: the steady one, the funny one, the one who somehow always knows what to say.`,
      p2: `On your birthday I just want to shout it plainly: you deserve every single good thing coming to you. You are generous and ${col} and quietly one of the most remarkable people I know.`,
      p3: `So here is to you, to this year, and to whatever wild and wonderful chapter is waiting just around the corner. I cannot wait to hear about it.`,
      closingLine: `Happy birthday. You are, without question, one of the best ones.`,
    }),
  ],
  "birthday-family": [
    (n, col) => ({
      cardTitle: `Happy Birthday, ${n}`,
      openingLine: `Happy birthday to someone who has shaped my life in ways they will never fully know.`,
      p1: `Family is one of those things you do not fully understand until you are old enough to look back at it. And when I look back, I see you: steady, loving, quietly extraordinary. The kind of presence that makes a home feel like a home.`,
      p2: `I want you to know how much you are loved. Not in an obligatory, holiday-card way, but genuinely, deeply, because of who you are. You are ${col}, and being near you feels like being somewhere safe.`,
      p3: `Here is to another year of you, more moments together, and all the reasons you give us to be proud every single day.`,
      closingLine: `Happy birthday. Loving you is one of the easiest things I have ever done.`,
    }),
  ],
  "birthday-colleague": [
    (n, col) => ({
      cardTitle: `Happy Birthday, ${n}`,
      openingLine: `Birthdays in the office are mandatory celebrations, but this one is genuinely deserved.`,
      p1: `Working alongside you has been a genuine pleasure. You bring something to this team that cannot be templated or delegated: your perspective, your reliability, your warmth even in the middle of madness. It matters.`,
      p2: `Today, step away from your inbox for five minutes and remember that you are valued far beyond what any project tracker could measure. You are ${col} in your work and in how you show up for people.`,
      p3: `Here is to your birthday and to the year ahead. May it bring you every opportunity you have been quietly working toward.`,
      closingLine: `Happy birthday. This team is better with you in it.`,
    }),
  ],

  /* ── ANNIVERSARY ── */
  "anniversary-lover": [
    (n, col) => ({
      cardTitle: `Happy Anniversary, ${n}`,
      openingLine: `Another year of choosing each other, and somehow it only keeps getting better.`,
      p1: `If someone had told me at the beginning what this would become, I am not sure I would have had the vocabulary to understand them. Love like this is not something you learn from a book. It is something you discover slowly, in the daily accumulation of mornings and conversations and small, private kindnesses.`,
      p2: `I want you to know: you are the best decision I ever made. Every time I look at you I see something new worth admiring. You are ${col}, steady and warm and real, and I love you more now than I knew how to at the start.`,
      p3: `Here is to every year still ahead of us. Here is to the adventures we have not named yet. Here is to you.`,
      closingLine: `Happy anniversary, my favourite person to do this life with.`,
    }),
    (n, col) => ({
      cardTitle: `To You, On Our Anniversary`,
      openingLine: `Some love is loud. Ours is the kind that runs so deep it barely needs to announce itself.`,
      p1: `Another year. Another trip around the sun, your hand in mine, your laugh still my favourite sound in any room. I find myself grateful for you in ways that have no neat language, in the pauses and the ordinary Tuesday mornings and the moments that we will never even think to commemorate.`,
      p2: `I want you to know that the life we are building together is one I would choose a hundred times over. You are ${col}: warm and alive and endlessly worth knowing. Thank you for staying. Thank you for choosing this, over and over.`,
      p3: `Here is to another year of us. May it hold more laughter than we can count and at least one adventure we did not plan.`,
      closingLine: `Happy anniversary. You are my favourite story.`,
    }),
  ],
  "anniversary-friend": [
    (n, col) => ({
      cardTitle: `To a Friendship Worth Celebrating`,
      openingLine: `Not everyone can say they have a friend worth celebrating an anniversary with, but here we are.`,
      p1: `The fact that we have kept this friendship alive through everything, the seasons, the moves, the chaos of just being alive, is something I do not take lightly. You are one of the people I know I can call without warning and it will always feel like picking up where we left off.`,
      p2: `I want you to know: I appreciate you. Not just today, but continuously, in that background hum of gratitude that good friendships produce. You are ${col} and being your friend is one of the best things I have going.`,
      p3: `Here is to many more years of this. I am not going anywhere.`,
      closingLine: `Happy friendiversary. You are absolutely stuck with me.`,
    }),
  ],
  "anniversary-family": [
    (n, col) => ({
      cardTitle: `Happy Anniversary`,
      openingLine: `Years of love, weathered and deepened, are worth more than most things in this world.`,
      p1: `Watching you build a life together has been one of the quiet privileges of being in your family. You show what love looks like when it grows up: patient, resilient, and still so evidently warm.`,
      p2: `I want you to know how much this milestone matters to those who love you. You are ${col} together, a steady and luminous thing, and the world is better for what you have chosen to become.`,
      p3: `Here is to everything still ahead. May this next chapter be your most beautiful yet.`,
      closingLine: `Happy anniversary. What you have built together is something worth celebrating.`,
    }),
  ],

  /* ── WEDDING ── */
  "wedding-lover": [
    (n, col) => ({
      cardTitle: `Today We Begin`,
      openingLine: `Today is the day the rest of our story officially starts, and I have never been more ready.`,
      p1: `Standing here with you, I realise that all of the moments that came before, every ordinary Tuesday and every hard conversation and every quiet night, they were all leading here. To this. To you. To us, on purpose and in public, choosing each other in front of everyone we love.`,
      p2: `I want you to know: I am not afraid of what is coming. Not because I think it will all be easy, but because I know we will face it together. You are ${col}: the kind of love that is both a comfort and an adventure.`,
      p3: `Here is to our marriage. May it be rich and surprising and full of the kind of joy that makes people smile just to witness it.`,
      closingLine: `Today, forever, and every ordinary day in between.`,
    }),
  ],
  "wedding-friend": [
    (n, col) => ({
      cardTitle: `Happy Wedding Day, ${n}`,
      openingLine: `Today you walk toward your person, and everyone who loves you is right behind you.`,
      p1: `I have watched you arrive at this day, and I want you to know: you have never looked more like yourself. Radiant, brave, completely certain, and entirely ready. This love you are stepping into was worth every single thing it took to get here.`,
      p2: `Your joy today is ${col}: visible, real, and absolutely contagious. May your marriage be full of laughter, genuine partnership, and the particular sweetness of being truly known by someone.`,
      p3: `Here is to you both, and to every beautiful chapter waiting to be written. I could not be happier for you.`,
      closingLine: `Happy wedding day. This is just the beginning of the best part.`,
    }),
  ],
  "wedding-family": [
    (n, col) => ({
      cardTitle: `As You Begin Your New Chapter`,
      openingLine: `Today, our family grows, and so does the love at the heart of it.`,
      p1: `Watching you make this commitment fills every corner of my heart with pride. You have always deserved a love that is steady and warm and real, and today you are standing right inside it. That is not luck. That is a reflection of who you are.`,
      p2: `I want you to know how loved and supported you are as you begin this journey. You carry with you everything this family has given you, and you bring it forward as something ${col} and new and entirely your own.`,
      p3: `May your marriage be a place of joy, safety, and deep laughter. May it always feel like coming home.`,
      closingLine: `We love you, today and in all the days still ahead.`,
    }),
  ],
  "wedding-colleague": [
    (n, col) => ({
      cardTitle: `Congratulations on Your Wedding`,
      openingLine: `You deserve every happiness that today and all the days ahead have to offer.`,
      p1: `Congratulations on this wonderful milestone. Knowing you through your work, your warmth, and your kindness, I have no doubt that you bring those same gifts into every part of your life.`,
      p2: `May your marriage be as ${col} and full of light as you deserve. A partnership built on genuine care is one of life's great privileges, and today you are celebrating exactly that.`,
      p3: `Wishing you both joy, adventure, and more happiness than one card can hold.`,
      closingLine: `Warmest congratulations. What a beautiful beginning.`,
    }),
  ],

  /* ── MORNING ── */
  "morning-lover": [
    (n, col) => ({
      cardTitle: `Good Morning, ${n}`,
      openingLine: `The morning is better because you are in it.`,
      p1: `I do not always say it loudly enough, so I am saying it now: I thought of you before anything else today. Before coffee, before the world asked anything of me, there you were, warm in my mind and completely worth the whole day ahead.`,
      p2: `You are ${col}: a morning thing, a light that makes everything else easier to navigate. I love you in the morning when you are still half-asleep and entirely yourself, unrehearsed and perfect.`,
      p3: `Go have a day as good as you deserve. I will be here when it is over, glad to hear about it.`,
      closingLine: `Good morning. I am, as always, ridiculously glad to know you.`,
    }),
  ],
  "morning-friend": [
    (n, col) => ({
      cardTitle: `Morning, ${n}`,
      openingLine: `Consider this a reminder that someone out there is rooting for you before breakfast.`,
      p1: `I just wanted to send something warm your way before the day gets going. You have been on my mind, and not in a worried way, in a "you are really something special" kind of way that felt worth putting into words.`,
      p2: `You carry yourself with such genuine grace. Today, whatever it asks of you, I hope you feel as capable as you actually are. You are ${col} and you deserve a morning that reflects that.`,
      p3: `Go get the day. I will be cheering for you from here.`,
      closingLine: `Morning, friend. Today is going to be good.`,
    }),
  ],
  "morning-family": [
    (n, col) => ({
      cardTitle: `Good Morning`,
      openingLine: `Mornings are the small gift we give each other before the world gets loud.`,
      p1: `I was thinking about you this morning and wanted you to know. Just that. Sometimes love does not need a big occasion, just a quiet moment and the willingness to say: I am thinking of you, and I am glad you are in my life.`,
      p2: `You are ${col} to me: a warmth I carry with me wherever I go. Have a morning that is gentle, and a day that rewards you for showing up.`,
      p3: `Thinking of you with more love than a text can hold.`,
      closingLine: `Good morning. Love you.`,
    }),
  ],
  "morning-colleague": [
    (n, col) => ({
      cardTitle: `Good Morning`,
      openingLine: `Here is to a morning that sets the tone for a genuinely good day.`,
      p1: `Just a small note to say: you bring something real and valuable to the work we do together, and I hope today reminds you of that. Not every morning needs a grand gesture, but some mornings deserve a small one.`,
      p2: `You are ${col} in the way you show up, and that is worth naming. May your coffee be strong and your meetings be few.`,
      p3: `Here is to a productive, energising day. You have got this.`,
      closingLine: `Good morning. Glad to be in your corner.`,
    }),
  ],

  /* ── GRADUATION ── */
  "graduation-lover": [
    (n, col) => ({
      cardTitle: `You Did It, ${n}`,
      openingLine: `You worked for this, every page, every late night, every moment of doubt you pushed through anyway.`,
      p1: `I have been watching you work toward this for a long time. And I want you to know: I have never once doubted you. Not when you doubted yourself, not when the path felt impossible, not at any point along the way. You were always going to get here.`,
      p2: `Today I am proud of you in a way that is almost hard to contain. You are ${col}: bright and earned and completely deserved. This moment is yours, and you built it yourself.`,
      p3: `And now the world opens up. Go into it with everything you have. I will be right beside you, every step.`,
      closingLine: `Congratulations. Now let us see what you do with the rest of it.`,
    }),
  ],
  "graduation-friend": [
    (n, col) => ({
      cardTitle: `Congratulations, ${n}`,
      openingLine: `Look at you, actually doing the thing.`,
      p1: `I knew you could do it, even on the days you were not sure yourself. That is the thing about you: you have always had more in you than you let on. And today, all of it is on full display, every bit of effort and resilience and brilliance, right there on that certificate.`,
      p2: `You deserve to feel ${col} today. Light and accomplished and completely allowed to be proud of yourself. Because this is a genuine achievement, and you earned every single part of it.`,
      p3: `Here is to the next chapter. I cannot wait to see what you do with all that education and all that ambition. Honestly? The world should be ready.`,
      closingLine: `Congratulations, graduate. Now go change the world or at least your corner of it.`,
    }),
  ],
  "graduation-family": [
    (n, col) => ({
      cardTitle: `So Proud of You`,
      openingLine: `Pride does not begin to cover what I am feeling today.`,
      p1: `We have watched you grow into this moment, and it is everything. Every late night, every exam, every time you chose to keep going even when it would have been easier not to. All of it led here, to this day, to this extraordinary version of you.`,
      p2: `You are ${col} to us: a source of joy and pride that we carry with us everywhere. Celebrating you today is one of the great pleasures of our lives.`,
      p3: `The chapter ahead is going to be extraordinary. You have already proven that you have what it takes. Now go prove it to the rest of the world.`,
      closingLine: `Congratulations. We could not be more proud if we tried.`,
    }),
  ],
  "graduation-colleague": [
    (n, col) => ({
      cardTitle: `Congratulations on Your Graduation`,
      openingLine: `Dedication and hard work have a way of paying off, and today is your proof.`,
      p1: `Balancing everything you carry while pursuing this achievement is genuinely impressive. It speaks to the same qualities I have come to admire in you at work: focus, commitment, and the quiet determination to see things through.`,
      p2: `You are ${col} in your approach to everything you take on. Today, that quality is being formally recognized, and it could not be more deserved.`,
      p3: `Congratulations on this milestone. May it open every door you have been working toward.`,
      closingLine: `Well done. The future looks bright from here.`,
    }),
  ],

  /* ── VALENTINE'S DAY ── */
  "valentines-lover": [
    (n, col) => ({
      cardTitle: `Happy Valentine's Day, ${n}`,
      openingLine: `If love had a face, it would look a lot like yours.`,
      p1: `Valentine's Day has a reputation for being performative, but I am not interested in the performance. What I am interested in is telling you plainly, on this ridiculous and wonderful day, that I love you in a way that has quietly rearranged my entire interior life.`,
      p2: `You are ${col}: warm and vivid and a little bit overwhelming in the best possible sense. Loving you is not something I do on occasion. It is something I do constantly, in small ways, without announcement.`,
      p3: `Here is to today, and to the thousand ordinary days that are secretly just love in disguise.`,
      closingLine: `Happy Valentine's Day. You are my person.`,
    }),
  ],
  "valentines-friend": [
    (n, col) => ({
      cardTitle: `Happy Valentine's Day`,
      openingLine: `Valentine's Day is for love in all its forms, and friendship is one of the best ones.`,
      p1: `I just wanted to take this absurdly romantic holiday as an excuse to tell you: I genuinely love you, in the completely non-weird way that best friends do. You make my life better and funnier and warmer, and I am grateful for you every single day.`,
      p2: `You are ${col} and endlessly wonderful, and today I am celebrating you. No roses required, just the real, actual appreciation of someone who thinks you are genuinely great.`,
      p3: `Happy Valentine's Day. You deserve love in abundance, starting right now.`,
      closingLine: `Lots of love, the non-weird kind.`,
    }),
  ],
  "valentines-family": [
    (n, col) => ({
      cardTitle: `Happy Valentine's Day`,
      openingLine: `The oldest love is family love, and it never goes out of style.`,
      p1: `Today feels like a good day to say it clearly: I love you. Not because it is Valentine's Day, but because you are someone who has shaped my life and my heart in ways that only family can. That is a particular kind of love, and it deserves to be named.`,
      p2: `You are ${col} to me: steady and warm and deeply irreplaceable. Thank you for being someone I get to love.`,
      p3: `Happy Valentine's Day. You are one of the great loves of my life.`,
      closingLine: `With all the love, always.`,
    }),
  ],
  "valentines-colleague": [
    (n, col) => ({
      cardTitle: `Happy Valentine's Day`,
      openingLine: `Even in the workplace, gratitude and warmth are worth expressing.`,
      p1: `It might seem unusual to send a Valentine's note to a colleague, but the truth is: the people we work alongside shape our days in meaningful ways. And you shape mine in genuinely good ones.`,
      p2: `You are ${col} in the way you contribute, and today I just wanted to acknowledge that. Warmly, professionally, and without any awkwardness.`,
      p3: `Happy Valentine's Day. Here is to a day as good as the work you bring to it.`,
      closingLine: `With collegial warmth and genuine appreciation.`,
    }),
  ],

  /* ── JUST BECAUSE ── */
  "justbecause-lover": [
    (n, col) => ({
      cardTitle: `Just Because`,
      openingLine: `This is not a special occasion. You are just always worth this.`,
      p1: `I was sitting here thinking about you, as I often do, and it occurred to me that I say a lot of things in my head that I never actually say out loud. So: I love you. I love the way you laugh. I love the way you think. I love being in the same room as you, even when we are not talking.`,
      p2: `There is no occasion for this. You are just ${col} to me, every day, without exception, and I wanted you to know.`,
      p3: `That is the whole note. I just wanted you to feel appreciated, right now, on a perfectly ordinary day.`,
      closingLine: `Just because you are you, and that is more than enough.`,
    }),
    (n, col) => ({
      cardTitle: `For No Reason At All`,
      openingLine: `Sometimes love does not wait for a calendar to tell it when to speak up.`,
      p1: `I did not need a reason to write this. I just needed you to know that you are thought of, often, warmly, without prompt. You exist in my life as one of the things I am most grateful for, and I realised today that I say that not nearly enough out loud.`,
      p2: `You are ${col}: a kind of light I carry even when you are not in the room. This is just a small note to say: I see you. I appreciate you. I love you in the everyday, unremarkable, very real way.`,
      p3: `That is everything. Go about your day knowing you are cared for.`,
      closingLine: `No occasion required. You are always worth the words.`,
    }),
  ],
  "justbecause-friend": [
    (n, col) => ({
      cardTitle: `Just Because`,
      openingLine: `There is no occasion here. I just wanted you to feel appreciated.`,
      p1: `I was thinking about all the things you are that I do not say often enough, and I decided that today was a perfectly good day to start. You are kind. You are funny in a way that always catches me off guard. You are one of those rare people who actually listens when someone else is talking.`,
      p2: `You deserve to know that you are valued not just when something big happens, but on ordinary days, for ordinary reasons, because you are ${col} and genuinely wonderful.`,
      p3: `That is all. I just wanted you to feel it. Go have a great day.`,
      closingLine: `From someone who thinks you are quietly extraordinary.`,
    }),
  ],
  "justbecause-family": [
    (n, col) => ({
      cardTitle: `Just Thinking of You`,
      openingLine: `I did not need a reason, just an opportunity to say: I love you.`,
      p1: `Family love has a way of becoming assumed, which is maybe why we sometimes forget to speak it plainly. Today I did not want to forget. You matter to me, not occasionally but always, not because of occasions but because of who you are.`,
      p2: `You are ${col} to me: a warmth I rely on, a presence that makes my world feel more whole. Today I just wanted to say it without a holiday attached.`,
      p3: `That is the whole note. I love you. I wanted you to hear it today.`,
      closingLine: `Always, and for no specific reason at all.`,
    }),
  ],
  "justbecause-colleague": [
    (n, col) => ({
      cardTitle: `Just a Note`,
      openingLine: `No agenda, no occasion. Just a quick note to say: you are appreciated.`,
      p1: `It is easy to get caught in the current of work and forget to acknowledge the people who make it worth doing. You are one of those people for me. The way you show up, the way you contribute, the way you treat everyone around you: it does not go unnoticed.`,
      p2: `You are ${col} in what you bring to this team, and today I just wanted to name it.`,
      p3: `That is all. Have a genuinely good day.`,
      closingLine: `With appreciation, on a perfectly ordinary Tuesday.`,
    }),
  ],

  /* ── CUSTOM / FALLBACK ── */
  "custom-lover": [
    (n, col) => ({
      cardTitle: `For You, ${n}`,
      openingLine: `There are not always words big enough, but today I am going to try anyway.`,
      p1: `What I know is this: being with you has changed me in ways I am still discovering. You have made me braver, warmer, more willing to believe that the world can be as good as I hoped it would be.`,
      p2: `I want you to know that you are loved fiercely and without condition. You are ${col}: a light I carry with me wherever the day takes me.`,
      p3: `May today hold something beautiful for you. You deserve it.`,
      closingLine: `Always yours, in every way that counts.`,
    }),
  ],
  "custom-friend": [
    (n, col) => ({
      cardTitle: `For You, ${n}`,
      openingLine: `Some things do not need an occasion. They just need to be said.`,
      p1: `I wanted to take a moment to tell you that you are one of the good ones. Not in a vague, greeting-card way, but specifically: you show up, you listen, you make people feel like they matter. That is rare, and it is genuinely you.`,
      p2: `You are ${col}: warm and real and irreplaceable. I am glad every single day that I get to know you.`,
      p3: `Today and always, you are celebrated and appreciated.`,
      closingLine: `With so much genuine affection.`,
    }),
  ],
  "custom-family": [
    (n, col) => ({
      cardTitle: `For You`,
      openingLine: `Love does not always wait for a reason. Sometimes it just needs a page.`,
      p1: `You are one of the constants in my life, one of the things I can always come back to and find unchanged: warm, solid, and entirely worth coming home to. Family is a complicated word sometimes, but with you it has always felt simple.`,
      p2: `You are ${col} to me: a source of comfort and pride that I carry everywhere. I hope today you feel a fraction of how loved you actually are.`,
      p3: `Thinking of you with a full heart.`,
      closingLine: `Always yours, with more love than fits on a page.`,
    }),
  ],
  "custom-colleague": [
    (n, col) => ({
      cardTitle: `A Note for You`,
      openingLine: `Some things deserve to be said plainly: you are valued.`,
      p1: `It is easy to let appreciation sit quietly. Today I did not want to do that. The way you carry yourself, the care you bring to your work, and the effect you have on the people around you: all of it matters, and I wanted to make sure you knew.`,
      p2: `You bring something ${col} to everything you take on. That is worth saying out loud.`,
      p3: `Here is to you, and to the work you do so well.`,
      closingLine: `With genuine appreciation and respect.`,
    }),
  ],
};

/* ─── OCCASION EMOJIS (mirrors App.jsx, duplicated for independence) */
const OCCASION_EMOJIS_MAP = {
  birthday:    ["🎂","🎈","🎉","✨","🌟","🎁","🫶","💫","🥳","🎊","⭐","🍰"],
  wedding:     ["💍","💐","🥂","✨","🕊️","🌹","💒","💞","🌸","🫶","💎","🌿"],
  anniversary: ["🥂","🕯️","💞","🌹","✨","🫶","💌","⭐","🌙","💫","🍾","💝"],
  morning:     ["☀️","🌤️","☕","🌻","🐦","🌈","💛","🌷","🌞","✨","🍋","🤍"],
  graduation:  ["🎓","🎊","⭐","📚","🌟","🏆","✨","🥂","🎉","💫","📖","🌱"],
  valentines:  ["💘","💝","💕","🌹","✨","💌","🫶","💞","🌸","💗","🥰","🌷"],
  justbecause: ["🌸","🌈","✨","🌻","💛","🦋","🌿","💐","🌷","⭐","🤍","🫧"],
  custom:      ["💌","✨","🌟","💛","🫶","💕","🌸","⭐","🌿","💝","🌙","🤍"],
};

function pickEmojis(occasion) {
  const pool = OCCASION_EMOJIS_MAP[occasion] || OCCASION_EMOJIS_MAP.custom;
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 5);
}

/* ─── MAIN EXPORT ─────────────────────────────────────────────── */
export function generateNoteLocally({
  occasion,
  occasionLabel,
  recipientName,
  senderName,
  relationship,
  userNote,
  memory,
  favColour,
}) {
  const name = recipientName?.trim() || "you";
  const rel  = (relationship || "friend").toLowerCase();
  const col  = colorPoetry(favColour || "#9B6B7A");
  const occ  = occasion || "custom";

  /* Find the best matching template set */
  const key1 = `${occ}-${rel}`;
  const key2 = `custom-${rel}`;
  const key3 = "custom-friend";
  const variants = TEMPLATES[key1] || TEMPLATES[key2] || TEMPLATES[key3];
  const tplFn = pick(variants);
  const t = tplFn(name, col);

  /* Optionally weave in userNote and memory */
  let p1 = t.p1;
  let p2 = t.p2;

  const memSentence  = embedMemory(memory);
  const noteSentence = embedUserNote(userNote);

  if (memSentence)  p1 = `${memSentence} ${p1}`;
  if (noteSentence) p2 = noteSentence + " " + p2;

  const noteText = `${p1}\n\n${p2}\n\n${t.p3}`;

  const cardData = {
    pages: [
      {
        cardTitle:     t.cardTitle,
        openingLine:   t.openingLine,
        noteText,
        closingLine:   t.closingLine,
        signOff:       buildSignOff(senderName),
        floatingEmojis: pickEmojis(occ),
      },
    ],
    overallSignOff: senderName
      ? `With love, ${senderName}`
      : "With love",
  };

  return cardData;
}
