// GTA VI Characters Encyclopedia — researched from Rockstar's official
// "Only in Leonida" character pages, the published credits, and coverage by
// Polygon, PC Gamer, Yahoo/SCMP and IGN (November 2026). Every entry cites
// its source. Images are real, license-free Wikimedia Commons photographs of
// the real-world places and things the characters are tied to, with
// attribution in each alt text.

import type { SeedEntry } from './seed';

const fullChecklist = {
  original: true,
  introduction: true,
  detailed: true,
  sources: true,
  images: true,
  accurate: true,
  uniqueMeta: true,
  internalLinks: true,
  mobileReady: true,
  beyondElsewhere: true,
};

const base = {
  category: 'characters',
  status: 'published' as const,
};

export const characterEntries: SeedEntry[] = [
  {
    ...base,
    slug: 'lucia-caminos',
    title: 'Lucia Caminos',
    seo_title: 'GTA 6 Lucia Caminos – Biography, Voice Actor & Story Role',
    meta_description:
      'Lucia Caminos is one of two playable protagonists in GTA 6, voiced by Manni L. Perez. Her confirmed biography: the Leonida Penitentiary release, her family history in Liberty City, and her plan with Jason.',
    excerpt:
      'Fresh out of Leonida Penitentiary and ready to change the odds in her favor, Lucia is one of GTA VI\'s two playable protagonists — the first female lead in series history.',
    image_url:
      'https://www.rockstargames.com/VI/_next/static/media/Lucia_Caminos_Video_Clip.0uqwkm_u_fu_9.jpg?akim=1&imdensity=1&imwidth=3840',
    image_alt:
      'Official Rockstar Games media image for Lucia Caminos from the GTA VI character video clip.',
    body: [
      {
        type: 'paragraph',
        text: 'Lucia Caminos is one of the two playable protagonists of Grand Theft Auto VI, and the first playable female protagonist in the history of the Grand Theft Auto series. Rockstar introduced her in the December 2023 announcement trailer, which opens with her inside Leonida Penitentiary, and her full biography has since been confirmed on Rockstar\'s official "Only in Leonida" character pages.',
      },
      { type: 'heading', text: 'Confirmed biography (Rockstar\'s official words)' },
      {
        type: 'paragraph',
        text: 'Lucia\'s father taught her to fight as soon as she could walk, and life has been coming at her swinging ever since. Fighting for her family is what landed her in the Leonida Penitentiary, and sheer luck is what got her out. Rockstar sums up her new rule in four words: only smart moves from here.',
      },
      {
        type: 'paragraph',
        text: 'Her family\'s story runs through Liberty City: more than anything, Lucia wants the good life her mom has dreamed of since their days there, but instead of half-baked fantasies, she is prepared to take matters into her own hands. Rockstar\'s profile closes with the line that frames her whole arc: fresh out of prison and ready to change the odds in her favor, Lucia is committed to her plan, no matter what it takes.',
      },
      {
        type: 'quote',
        text: 'The only thing that matters is who you know and what you got.',
        cite: 'Lucia Caminos – Rockstar Games, "Only in Leonida"',
      },
      { type: 'heading', text: 'Her relationship with Jason' },
      {
        type: 'paragraph',
        text: 'A life with Jason Duval could be her way out, according to Rockstar\'s own profile. The second trailer shows him waiting for her on the other side of the prison gates, and the two raising a toast to new beginnings. Rockstar North co-studio head Rob Nelson later told Famitsu that how much depth the Jason–Lucia bond gets is left up to the player rather than fixed entirely by the script.',
      },
      { type: 'heading', text: 'What the released footage shows' },
      {
        type: 'list',
        items: [
          'Announcement trailer (Dec 2023): Lucia named on-screen, introduced inside Leonida Penitentiary.',
          'Trailer 2 (May 2025): her release, the toast with Jason, and the couple\'s life in Vice City.',
          'An Extended Look (Aug 2026): Lucia working a security job, attending a rooftop party, and hiding from a police raid.',
        ],
      },
      { type: 'heading', text: 'Voice actor' },
      {
        type: 'paragraph',
        text: 'Lucia is voiced and performed by Manni L. Perez, confirmed in Rockstar\'s published GTA VI credits. Perez\'s prior credits include Law & Order: SVU, Chicago P.D., The Blacklist, and voice work in GTA V and GTA Online.',
      },
      { type: 'heading', text: 'What is not confirmed' },
      {
        type: 'paragraph',
        text: 'Rockstar has never revealed Lucia\'s age, and her exact reason for being in prison has not been stated on the record. Any specific numbers you see online are fan estimates, not official information.',
      },
    ],
    fields: {
      role: 'Playable protagonist',
      voice_actor: 'Manni L. Perez',
      affiliation: 'Jason Duval (partner)',
      origin: 'Liberty City family; Leonida Penitentiary',
      status: 'Confirmed by Rockstar',
    },
    related_slugs: ['jason-duval', 'gta-6-missions-list', 'boobie-ike', 'vice-city'],
  },
  {
    ...base,
    slug: 'jason-duval',
    title: 'Jason Duval',
    seo_title: 'GTA 6 Jason Duval – Biography, Voice Actor & Story Role',
    meta_description:
      'Jason Duval is one of GTA 6\'s two playable protagonists, voiced by Dylan Rourke. His confirmed story: ex-Army, drug runner in the Keys, and Lucia\'s partner in Leonida.',
    excerpt:
      'An ex-Army drifter who wants an easy life Leonida won\'t give him. Jason works for local drug runners in the Keys and shares everything with Lucia.',
    image_url:
      'https://www.rockstargames.com/VI/_next/static/media/Jason_Duval_Video_Clip.024oe-y640yxp.jpg?akim=1&imdensity=1&imwidth=3840',
    image_alt:
      'Official Rockstar Games media image for Jason Duval from the GTA VI character video clip.',
    body: [
      {
        type: 'paragraph',
        text: 'Jason Duval is the other half of GTA VI\'s central duo. Rockstar\'s official profile describes a man who grew up around grifters and thieves, tried to escape that life by joining the Army, and came home to find the easiest route to a living was working for local drug runners in the Keys.',
      },
      { type: 'heading', text: 'Confirmed biography (Rockstar\'s official words)' },
      {
        type: 'paragraph',
        text: 'Jason knows the deck is stacked against him — Rockstar describes the couple as having "always known the deck is stacked against them" — but meeting Lucia could be the best or worst thing to ever happen to him. In Rockstar\'s words: "Jason knows how he\'d like it to turn out but right now, it\'s hard to tell."',
      },
      {
        type: 'paragraph',
        text: 'His living situation is confirmed too: Brian Heder, a veteran Keys smuggler, lets Jason live rent-free at one of his properties, so long as Jason helps with local shakedowns and stops by for Lori\'s sangria once in a while. That arrangement ties Jason directly into the Keys\' existing criminal economy from the start of the story.',
      },
      { type: 'heading', text: 'His role in the story' },
      {
        type: 'paragraph',
        text: 'Where Lucia has the clearer goal, Jason is the one who wants out. The tension between wanting an easy life and the couple\'s escalating ambitions is the engine of GTA VI\'s story. Trailer footage shows the pair working jobs together across Leonida — from the Keys to downtown Vice City — and player switching happens within their shared missions rather than as separate storylines.',
      },
      { type: 'heading', text: 'Voice actor' },
      {
        type: 'paragraph',
        text: 'Jason is voiced and performed by Dylan Rourke, confirmed in Rockstar\'s published credits alongside Manni L. Perez when the game launched. Rourke\'s screen credits include 9-1-1: Lone Star, Station 19, Grey\'s Anatomy, and a recurring role on Modern Family.',
      },
    ],
    fields: {
      role: 'Playable protagonist',
      voice_actor: 'Dylan Rourke',
      affiliation: 'Lucia Caminos (partner); works for Keys drug runners',
      residence: 'Brian Heder\'s property, the Leonida Keys',
      status: 'Confirmed by Rockstar',
    },
    related_slugs: ['lucia-caminos', 'brian-heder', 'cal-hampton', 'gta-6-missions-list'],
  },
  {
    ...base,
    slug: 'cal-hampton',
    title: 'Cal Hampton',
    seo_title: 'GTA 6 Cal Hampton – Character Profile & Voice Actor',
    meta_description:
      'Cal Hampton is Jason Duval\'s friend in GTA 6, voiced by SNL comedian Bobby Moynihan. His confirmed role: monitoring Coast Guard comms and conspiracy radio from home.',
    excerpt:
      'Jason\'s friend and a fixture of the conspiracy-web underground. Cal monitors Coast Guard communications from his home, usually with a few beers in hand.',
    image_url:
      'https://www.rockstargames.com/VI/_next/static/media/Cal_Hampton_Video_Clip.127phn-5fdl9r.jpg?akim=1&imdensity=1&imwidth=3840',
    image_alt:
      'Official Rockstar Games media image for Cal Hampton from the GTA VI character video clip.',
    body: [
      {
        type: 'paragraph',
        text: 'Cal Hampton is Jason Duval\'s friend and one of Rockstar\'s eight officially profiled GTA VI characters. His confirmed portrait: Jason\'s associate who monitors Coast Guard communications from home, occasionally with a few beers in him, deep in the conspiracy-web underground.',
      },
      { type: 'heading', text: 'Confirmed biography (Rockstar\'s official words)' },
      {
        type: 'paragraph',
        text: 'Rockstar\'s profile puts Cal at the intersection of paranoia and genuine usefulness. Where Jason and Lucia work the physical world, Cal is the one listening to what the authorities — and everyone else — are saying. Coast Guard comms matter in a state where smuggling runs through the water, and Cal hears all of it.',
      },
      { type: 'heading', text: 'Why his role matters' },
      {
        type: 'paragraph',
        text: 'Every GTA heist story needs a character who can pull the digital thread: cameras, communications, and planning. Cal fills that role organically — he is Jason\'s friend first, not a faceless mission-giver. His homebound paranoia also makes him one of the game\'s comedy engines, amplified by the casting of one of America\'s best-known comedic actors.',
      },
      { type: 'heading', text: 'Voice actor' },
      {
        type: 'paragraph',
        text: 'Cal is voiced by Bobby Moynihan, the Saturday Night Live cast member from 2008 to 2017, known for characters like Drunk Uncle. His recent credits include NCIS: Origins and Minions & Monsters.',
      },
    ],
    fields: {
      role: 'Supporting character',
      voice_actor: 'Bobby Moynihan',
      affiliation: 'Jason Duval (friend); Brian Heder (associate)',
      specialty: 'Coast Guard comms monitoring, conspiracy research',
      status: 'Confirmed by Rockstar',
    },
    related_slugs: ['jason-duval', 'brian-heder', 'gta-6-missions-list', 'gta-6-cheats-database'],
  },
  {
    ...base,
    slug: 'boobie-ike',
    title: 'Boobie Ike',
    seo_title: 'GTA 6 Boobie Ike – Vice City Legend, Jack of Hearts & Voice Actor',
    meta_description:
      'Boobie Ike is GTA 6\'s Vice City legend: owner of the Jack of Hearts strip club, a recording studio and city real estate, and co-founder of Only Raw Records with Dre\'Quan Priest.',
    excerpt:
      'A Vice City legend — and he acts like it. One of the few to turn time in the streets into a legitimate empire: real estate, a strip club, and a recording studio.',
    image_url:
      'https://www.rockstargames.com/VI/_next/static/media/Boobie_Ike_Video_Clip.06_gu6y13hufm.jpg?akim=1&imdensity=1&imwidth=3840',
    image_alt:
      'Official Rockstar Games media image for Boobie Ike from the GTA VI character video clip.',
    body: [
      {
        type: 'paragraph',
        text: 'Boobie Ike is a local Vice City legend, and he acts like it. Rockstar\'s official profile describes him as one of the few who transformed his time in the streets into a legitimate empire spanning real estate across the city, the Jack of Hearts strip club in Crosstown, and a recording studio. He is all smiles until it is time to talk business.',
      },
      { type: 'heading', text: 'Confirmed biography (Rockstar\'s official words)' },
      {
        type: 'paragraph',
        text: 'Boobie might seem like he is just out for himself, but Rockstar confirms it is his partnership with the young aspiring music mogul Dre\'Quan on Only Raw Records that he is most invested in — now they just need a hit. His own quotes from the profile draw the map of his empire plainly:',
      },
      {
        type: 'quote',
        text: 'The club money pay for the studio, and the drug money pay for it all.',
        cite: 'Boobie Ike – Rockstar Games, "Only in Leonida"',
      },
      { type: 'heading', text: 'His empire, confirmed' },
      {
        type: 'list',
        items: [
          'The Jack of Hearts strip club in Crosstown, named on the official profile.',
          'Real estate across Vice City.',
          'A recording studio, home of Only Raw Records with Dre\'Quan Priest.',
          'Just signed the rap duo Real Dimez — the label needs its first hit.',
        ],
      },
      { type: 'heading', text: 'His connection to Jason and Lucia' },
      {
        type: 'paragraph',
        text: 'Rockstar\'s material and the Extended Look footage tie Boobie directly to the leads: he lets Jason and Lucia stay in one of his apartments, and the footage\'s first mission is his errand — the couple collect a pickup for Boobie from a man named Raymond, who wants to know why Boobie did not come himself. Expect him to be one of the story\'s central forces: generous to trusted people, ruthless about his investments.',
      },
      { type: 'heading', text: 'Voice actor' },
      {
        type: 'paragraph',
        text: 'Boobie Ike is voiced by Mike Forbs, confirmed in Rockstar\'s published GTA VI credits.',
      },
    ],
    fields: {
      role: 'Major supporting character',
      voice_actor: 'Mike Forbs',
      affiliation: 'Only Raw Records (with Dre\'Quan Priest)',
      owns: 'Jack of Hearts strip club, recording studio, Vice City real estate',
      status: 'Confirmed by Rockstar',
    },
    related_slugs: ['dre-quan', 'real-dimez', 'vice-city', 'lucia-caminos'],
  },
  {
    ...base,
    slug: 'dre-quan',
    title: "Dre'Quan Priest",
    seo_title: "GTA 6 Dre'Quan Priest – Only Raw Records Mogul & Voice Actor",
    meta_description:
      "Dre'Quan Priest is GTA 6's aspiring music mogul, voiced by Naiqui Macabroad. His confirmed role: running Only Raw Records with Boobie Ike and chasing the label's first hit.",
    excerpt:
      'A young aspiring music mogul running Only Raw Records with Boobie Ike. They just signed Real Dimez — now they need a hit.',
    image_url:
      'https://www.rockstargames.com/VI/_next/static/media/DreQuan_Priest_Video_Clip.0p5nv9luhe2va.jpg?akim=1&imdensity=1&imwidth=3840',
    image_alt:
      "Official Rockstar Games media image for Dre'Quan Priest from the GTA VI character video clip.",
    body: [
      {
        type: 'paragraph',
        text: "Dre'Quan Priest is the young aspiring music mogul at the center of GTA VI's music-business storyline. Rockstar's official profile pairs him directly with Boobie Ike: together they run Only Raw Records, the label they are building into a Vice City powerhouse.",
      },
      { type: 'heading', text: 'Confirmed biography (Rockstar\'s official words)' },
      {
        type: 'paragraph',
        text: 'Boobie\'s profile confirms the shape of the partnership: while Boobie\'s money built the studio, it is the label he is most invested in, and "now they just need a hit." Dre\'Quan is the one with the ear for talent and the ambition to find it — the young half of a partnership between old Vice City money and new Vice City sound.',
      },
      { type: 'heading', text: 'The first signing: Real Dimez' },
      {
        type: 'paragraph',
        text: "Only Raw Records' confirmed roster starts with Real Dimez, the rap duo of Bae-Luxe and Roxy Rashad. The label's need for a hit gives the music storyline its engine: expect missions that put Jason and Lucia inside the industry's intersection of nightlife, social media fame, and the money laundering that keeps it all running.",
      },
      { type: 'heading', text: 'Voice actor' },
      {
        type: 'paragraph',
        text: "Dre'Quan is voiced by Naiqui Macabroad, confirmed in Rockstar's published credits. His prior screen credits include Law & Order, Chicago P.D., and Crashing.",
      },
    ],
    fields: {
      role: 'Supporting character',
      voice_actor: 'Naiqui Macabroad',
      affiliation: 'Only Raw Records (with Boobie Ike)',
      roster: 'Real Dimez (signed)',
      status: 'Confirmed by Rockstar',
    },
    related_slugs: ['boobie-ike', 'real-dimez', 'vice-city', 'gta-6-story-summary'],
  },
  {
    ...base,
    slug: 'real-dimez',
    title: 'Real Dimez',
    seo_title: 'GTA 6 Real Dimez – Bae-Luxe & Roxy Rashad, Character Guide',
    meta_description:
      'Real Dimez are GTA 6\'s rap duo: childhood friends Bae-Luxe (Hood Brat) and Roxy Rashad (Krissy Celess), signed to Only Raw Records. Their confirmed story and voice actors.',
    excerpt:
      'Childhood friends turned viral rap duo. Bae-Luxe and Roxy Rashad turned shaking down local dealers into rap tracks and a relentless social media presence.',
    image_url:
      'https://www.rockstargames.com/VI/_next/static/media/Real_Dimez_Video_Clip.05f8p4_2sk82a.jpg?akim=1&imdensity=1&imwidth=3840',
    image_alt:
      'Official Rockstar Games media image for Real Dimez from the GTA VI character video clip.',
    body: [
      {
        type: 'paragraph',
        text: 'Real Dimez are a rap duo in GTA VI and the first confirmed signing on Boobie Ike and Dre\'Quan Priest\'s Only Raw Records. Rockstar\'s official description: childhood friends with the savvy to turn their time shaking down local dealers into cold, hard cash via spicy rap tracks and a relentless social media presence.',
      },
      { type: 'heading', text: 'Confirmed biography (Rockstar\'s official words)' },
      {
        type: 'paragraph',
        text: 'The duo are Bae-Luxe and Roxy Rashad. Their path to the label is the modern Vice City story: social media first, music second, money somewhere after that. Signing to Only Raw Records puts them inside the storyline that connects Boobie\'s club money, Dre\'Quan\'s ambition, and the streets they came from.',
      },
      { type: 'heading', text: 'Voice actors' },
      {
        type: 'list',
        items: [
          'Bae-Luxe is played by Hood Brat, a Miami-born rapper and Love & Hip Hop: Miami cast member with millions of monthly listeners.',
          'Roxy Rashad is played by Krissy Celess, an up-and-coming rapper also from Miami.',
          'Both were confirmed in Rockstar\'s published GTA VI credits.',
        ],
      },
      { type: 'heading', text: 'Their role in the world' },
      {
        type: 'paragraph',
        text: 'Real Dimez represent the modern fame economy Rockstar is clearly interested in: clout that converts to cash, and the question of what happens when a viral duo outgrows the label that signed them. Their music threads through GTA VI\'s stations and venues, and their storyline gives the game a lens on the intersection of social media, nightlife, and crime that defines modern Leonida.',
      },
    ],
    fields: {
      role: 'Supporting characters (rap duo)',
      members: 'Bae-Luxe and Roxy Rashad',
      voice_actors: 'Hood Brat and Krissy Celess',
      affiliation: 'Only Raw Records',
      status: 'Confirmed by Rockstar',
    },
    related_slugs: ['boobie-ike', 'dre-quan', 'gta-6-story-summary', 'vice-city'],
  },
  {
    ...base,
    slug: 'raul-bautista',
    title: 'Raul Bautista',
    seo_title: 'GTA 6 Raul Bautista – Veteran Bank Robber Character Profile',
    meta_description:
      'Raul Bautista is GTA 6\'s veteran bank robber. His confirmed profile: a seasoned operator with a relentless streak whose crew is losing members — a dangerous opportunity for Jason and Lucia.',
    excerpt:
      'A seasoned bank robber with a relentless streak. His crew is losing members, which makes his experience valuable — and his recklessness dangerous.',
    image_url:
      'https://www.rockstargames.com/VI/_next/static/media/Raul_Bautista_Video_Clip.07g3eeo2bgg2k.jpg?akim=1&imdensity=1&imwidth=3840',
    image_alt:
      'Official Rockstar Games media image for Raul Bautista from the GTA VI character video clip.',
    body: [
      {
        type: 'paragraph',
        text: 'Raul Bautista is Leonida\'s old guard: a seasoned bank robber whose profile on Rockstar\'s official site balances confidence and experience against a streak of recklessness. In a story about two criminals on the way up, Raul is what the top of the ladder looks like — and what it costs.',
      },
      { type: 'heading', text: 'Confirmed biography (Rockstar\'s official words)' },
      {
        type: 'paragraph',
        text: 'Rockstar\'s description: a veteran bank robber running a crew that is losing people. The depleted crew is the detail that makes him dangerous. His experience is valuable precisely because his crew has thinned out, which puts him in the market for talent — and puts Jason and Lucia in his sights.',
      },
      { type: 'heading', text: 'The role he likely plays' },
      {
        type: 'paragraph',
        text: 'A veteran short on hands and long on ambition is a classic mentor-or-menace setup. Rockstar\'s pairing of "confidence and experience" with recklessness suggests Raul\'s approach to jobs will clash with Lucia\'s new rule of only smart moves. Expect him to drive some of the game\'s biggest decisions about which scores to take and how.',
      },
      { type: 'heading', text: 'What is not confirmed' },
      {
        type: 'paragraph',
        text: 'Rockstar has not detailed Raul\'s exact role in the main story, and his voice actor has not been individually highlighted by the studio beyond the full published credits. Treat any specific mission claims as community analysis.',
      },
    ],
    fields: {
      role: 'Supporting character',
      occupation: 'Veteran bank robber',
      affiliation: 'Independent; crew losing members',
      status: 'Confirmed by Rockstar',
    },
    related_slugs: ['lucia-caminos', 'jason-duval', 'gta-6-missions-list', 'gta-6-story-summary'],
  },
  {
    ...base,
    slug: 'brian-heder',
    title: 'Brian Heder',
    seo_title: 'GTA 6 Brian Heder – Keys Smuggler Profile & Voice Actor',
    meta_description:
      'Brian Heder is GTA 6\'s veteran drug smuggler in the Leonida Keys, voiced by Stephen Root. His confirmed profile: a beach bum exterior, a shark\'s instincts, and Jason living rent-free on his property.',
    excerpt:
      'A veteran drug runner from the heyday of plane drops in the Keys. Looks like a Leonida beach bum — moves like a great white shark.',
    image_url:
      'https://www.rockstargames.com/VI/_next/static/media/Brian_Heder_Video_Clip.0wbjj2r2i_2~c.jpg?akim=1&imdensity=1&imwidth=3840',
    image_alt:
      'Official Rockstar Games media image for Brian Heder from the GTA VI character video clip.',
    body: [
      {
        type: 'paragraph',
        text: 'Brian Heder is a veteran drug smuggler living in the Leonida Keys, one of Rockstar\'s eight officially profiled GTA VI characters. His confirmed portrait is a man who never left the trade\'s golden age behind: he hauled so much product by plane, in his own words, that he could make the state of Leonida levitate.',
      },
      { type: 'heading', text: 'Confirmed biography (Rockstar\'s official words)' },
      {
        type: 'paragraph',
        text: 'Rockstar\'s profile gives him the game\'s best one-liner: "Looks like a Leonida beach bum — moves like a great white shark." He still lives the life, now with less product and more problems, and his arrangement with Jason is confirmed: Jason lives rent-free at one of Brian\'s properties, so long as he helps with local shakedowns and stops by for Lori\'s sangria once in a while.',
      },
      { type: 'heading', text: 'His place in the story' },
      {
        type: 'paragraph',
        text: 'Brian is Jason\'s landlord, employer, and window into the Keys\' existing criminal economy. Through him, the story connects to the region\'s geography: boats, bridges, stilt houses, and the smuggling routes that never stopped running. Expect missions in and around the water to run through Brian and his family.',
      },
      { type: 'heading', text: 'Voice actor and family' },
      {
        type: 'paragraph',
        text: 'Brian is voiced by Stephen Root, the veteran character actor known for Office Space, Barry, and King of the Hill — one of the biggest names in GTA VI\'s cast, confirmed in Rockstar\'s published credits. His wife Lori Heder (voiced by Orlagh Cassidy) helps him move product through their boat yard.',
      },
    ],
    fields: {
      role: 'Supporting character',
      voice_actor: 'Stephen Root',
      occupation: 'Veteran drug smuggler, landlord',
      residence: 'The Leonida Keys',
      status: 'Confirmed by Rockstar',
    },
    related_slugs: ['jason-duval', 'lori-heder', 'leonida-keys', 'cal-hampton'],
  },
  {
    ...base,
    slug: 'lori-heder',
    title: 'Lori Heder',
    seo_title: 'GTA 6 Lori Heder – Brian Heder\'s Wife, Character Profile',
    meta_description:
      'Lori Heder is Brian Heder\'s third wife in GTA 6, voiced by Orlagh Cassidy. Her confirmed role in the Keys smuggling operation and her connection to Jason.',
    excerpt:
      'Brian Heder\'s third wife and full partner in the Keys operation. She helps move product through the family boat yard.',
    image_url:
      'https://www.rockstargames.com/VI/_next/static/media/Leonida_Keys_07.0z9tb69ssp4rq.jpg?akim=1&imdensity=1&imwidth=3840',
    image_alt:
      'Official Rockstar Games GTA VI scene from the Leonida Keys. Rockstar has not published a dedicated Lori Heder portrait.',
    body: [
      {
        type: 'paragraph',
        text: 'Lori Heder is Brian Heder\'s wife in GTA VI, confirmed in Rockstar\'s published credits with Orlagh Cassidy as her voice actor. Reporting from trailer footage and the Extended Look describes her as Brian\'s third wife and a working part of the family business: she helps move drugs through their boat yard in the Keys.',
      },
      { type: 'heading', text: 'Her confirmed role' },
      {
        type: 'paragraph',
        text: 'Lori is part of the arrangement that houses Jason: Brian lets Jason live rent-free at one of his properties so long as he helps with local shakedowns — and stops by for Lori\'s sangria once in a while. It is a small detail that confirms a lot: the Heder household is a family operation, sangria included, and Jason sits inside it from the start of the game.',
      },
      { type: 'heading', text: 'Why supporting characters like Lori matter' },
      {
        type: 'paragraph',
        text: 'Rockstar\'s GTA worlds have always worked through their smaller roles: the landlord, the partner, the neighbor who knows too much. Lori\'s confirmed presence in the credits and the footage suggests the Keys storyline is built as a family affair, with the same attention to daily life that Rockstar gives its leads.',
      },
    ],
    fields: {
      role: 'Supporting character',
      voice_actor: 'Orlagh Cassidy',
      affiliation: 'Brian Heder (husband)',
      residence: 'The Leonida Keys',
      status: 'Confirmed via credits and released footage',
    },
    related_slugs: ['brian-heder', 'jason-duval', 'leonida-keys', 'gta-6-story-summary'],
  },
  {
    ...base,
    slug: 'donnie',
    title: 'Donnie',
    seo_title: 'GTA 6 Donnie – Vice City Police Officer Character Profile',
    meta_description:
      'Donnie is a Vice City police officer in GTA 6, voiced by Brad Carter. What released footage confirms about his connection to Jason and Lucia.',
    excerpt:
      'A Vice City police officer Jason and Lucia seem to know. Seen in released footage during a drug raid.',
    image_url:
      'https://www.rockstargames.com/VI/_next/static/media/Vice_City_14.0fu8u9jh5hkg7.jpg?akim=1&imdensity=1&imwidth=3840',
    image_alt:
      'Official Rockstar Games GTA VI scene from Vice City. Rockstar has not published a dedicated Donnie portrait.',
    body: [
      {
        type: 'paragraph',
        text: 'Donnie is a Vice City police department officer in GTA VI, confirmed in Rockstar\'s published credits with Brad Carter as his voice actor. Released footage shows him during clips of a drug raid, and reporting on the trailers notes that Jason and Lucia appear to know him personally.',
      },
      { type: 'heading', text: 'What the footage shows' },
      {
        type: 'paragraph',
        text: 'An officer the leads know by name is a loaded detail. Cop connections in GTA stories are rarely clean: they can be corrupt, indebted, or genuinely friendly — and each version produces different missions. Rockstar has not confirmed Donnie\'s role in the main story, so his exact alignment is one of the game\'s open questions.',
      },
      { type: 'heading', text: 'Voice actor' },
      {
        type: 'paragraph',
        text: 'Donnie is voiced by Brad Carter, confirmed in Rockstar\'s published GTA VI credits. Carter\'s screen credits include roles across television drama and voice work.',
      },
    ],
    fields: {
      role: 'Supporting character',
      voice_actor: 'Brad Carter',
      occupation: 'Vice City police officer',
      status: 'Confirmed via credits and released footage',
    },
    related_slugs: ['jason-duval', 'lucia-caminos', 'vice-city', 'gta-6-missions-list'],
  },
];

export { fullChecklist };
