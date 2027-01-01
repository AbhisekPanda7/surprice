// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE to change any words on the site.
//  Photos: put 3 images in src/photos/ (1.jpg, 2.jpg, 3.jpg).
//  Music (optional): put one .mp3 in src/music/.
// ─────────────────────────────────────────────────────────────
const to = 'Anu'
const from = 'Abhisek'
const year = 2027

export default {
  to,
  from,

  // false = completely silent. true = sound effects, music and a mute button.
  sound: false,

  greeting: {
    eyebrow: 'A little surprise',
    title: ['Happy', 'New Year,'],
    text: 'Midnight is my favourite minute this year, because I get to spend it on you.',
    button: 'I made you something',
  },

  lantern: {
    title: 'This one carries a letter',
    hint: 'Tap the lantern to let it fly',
  },

  letter: {
    title: `Dear ${to},`,
    paragraphs: [
      'Thank you for every laugh, every late talk, and every plain day you made special.',
      `${year - 1} was beautiful, mostly because you were in it.`,
      `Whatever ${year} brings, I want to meet it holding your hand.`,
    ],
    ps: 'P.S. Three rockets are waiting. Each one has a wish inside.',
    hint: 'Tap to read faster',
    button: 'Light the rockets',
  },

  rockets: {
    hint: 'Tap a rocket',
    wishes: [
      'Peace in every quiet morning',
      'Courage for your biggest dreams',
      'A hundred reasons to smile',
    ],
    button: 'Now, my promises',
  },

  promises: {
    title: 'My promises',
    accent: `for ${year}`,
    hint: 'Tap the popper',
    cards: [
      "I'll listen, even to the small things",
      "I'll stay, on the hard days too",
      "I'll always be your biggest fan",
    ],
    button: 'Raise a glass',
  },

  toast: {
    title: `Here's to ${year},`,
    accent: `and here's to you, ${to}.`,
    text: "To the plans we've made, and the ones we haven't thought of yet.",
    button: 'One more thing',
  },

  photos: {
    eyebrow: 'My favourite part',
    title: 'Us,',
    accent: 'and many more of us',
    hintOpen: 'Tap the lantern',
    hintClose: 'Tap the photo to keep it',
  },

  finale: {
    lines: ['Every sunrise,', 'every song,', 'every silly joke,', 'every road…'],
    turn: '…somehow brings me to you.',
    title: "You're my new year.",
    accent: "Let's make new memories.",
    text: "Here's to another year of us, my favourite place to be.",
    lastLine: 'I love you 3000',
    replay: 'Watch again',
  },
}
