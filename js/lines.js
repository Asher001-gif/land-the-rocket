// Random humor lines shown on the result screen.
// IMPORTANT: these are written ONLY by the game's author. Never add, edit or invent lines here without being given them.
export const LOSE_LINES = [
  'Mission Failed!',
  "I wasn't expecting that. ",
  'Is this even possible?',
  'You can do it!',
  "Don't worry.",
  'You tried atleast.',
  "Don't Try this at home!",
  "Just don't use physics here!",
  'No Goddd Please, Noo!',
  'Complete it, ASAP!',
  'chill aliens are not visiting us!',
  "now that's the problem!",
  'this was not physics fault!',
  '39+71 is not equal 100',
  'Checkmate!',
  'You died, Respawn?',
  'Try something Else!',
  ';(',
  'Aura negative.',
  'Stop wasting the fuel!',
  "Please say it's AI.",
  "It's a small mistake. The mistake:",
  'Do we need to replace this level?',
  'Another loss 🥀',
  "When you don't buy a subscription to that app.",
  'Gravity: +1, You: 0',
  'The ground came out of nowhere.',
  'Houston, we have a problem.',
  "That wasn't a landing, that was a delivery.",
  'Skill issue? Maybe. Physics issue? Definitely.',
  'Rocket insurance expired yesterday.',
  'The first rocket landing was done in 2015. People before that:',
  'Accuracy: 0%, Confidence: 100%',
  'Bro tried.',
  'Hold on, let me blame the wind.',
  'Task failed successfully.',
  'Even the fish felt that.',
  'Next time, try braking before the ground.',
  'Bro, that was the expensive one.',
  'GG (Good Glitch)',
];

export const WIN_LINES = [
  'Winning arc be like.',
  'Aura: 1000+',
  'Is this the power of the god?',
  'Tung tung tung Sahur!',
  'Correct.',
  'Wait, tomorrow is my exam!',
  'Energy drink effect:',
  'Motivational contents:',
  'You are incredible.',
  ' My levels are many, my equals are none!',
  'How?',
  'Done.',
  '777',
  'Great!',
  'When you buy a subscription to that app:',
  'Life then:',
  'yOOO!!!',
  'Smooth like butter.',
  'Space agencies are calling.',
  'Pilot license: approved.',
  "Touchdown! Chef's kiss.",
  "Easy. (It wasn't.)",
  'One small step for me…',
  "That's what I call a soft landing.",
  'Rocket scientist unlocked.',
  'Gravity lost this round.',
  'Main character energy.',
  'Waiting for season 2',
];

// Picks a random line, never the same one twice in a row for the same list.
const lastPick = new Map();
export function randomLine(list) {
  let i;
  do { i = Math.floor(Math.random() * list.length); } while (list.length > 1 && lastPick.get(list) === i);
  lastPick.set(list, i);
  return list[i].trim();
}
