/* ===== Everything personal lives in this file: name, habits, rewards, notes. =====
   Edit only this file. index.html does not need to change. */
const CONFIG = {
  her: "Vaishnavi",
  from: "Pavan",
  pointsPerHabit: 5,
  goal: 100,          // points for each surprise
  bonusNeedPoints: 150, // points needed in a week to earn the bonus (a perfect week is 175)
  bonusPoints: 20,
  backfillDays: 7,    // how many days back she can open from the calendar and tick
  // Week 1 habits. For a new week, change these and use NEW ids.
  habits: [
    {id:"w1-water", icon:"💧", title:"Drink your water",       sub:"3 litres through the day"},
    {id:"w1-juice", icon:"🍹", title:"Your ABC juice",         sub:"One glass, every day"},
    {id:"w1-sleep", icon:"🌙", title:"8 hours of good sleep",  sub:"Rest well, my love"},
    {id:"w1-move",  icon:"🌿", title:"Move your body",         sub:"Some exercise today"},
    {id:"w1-kind",  icon:"💛", title:"Be kind to me",          sub:"Even when I’m being annoying"}
  ],
  // Surprises cycle in this order, one per 100 points.
  rewards: [
    {icon:"☕", title:"A coffee date",        msg:"Just the two of us. Pick the place."},
    {icon:"🌸", title:"A fresh flower",       msg:"Because you bloom when you look after yourself."},
    {icon:"✉️", title:"A handwritten note",   msg:"Words from my heart, on paper, just for you."},
    {icon:"🍫", title:"Your favourite treat", msg:"Something sweet for someone sweeter."},
    {icon:"🎁", title:"A surprise from me",   msg:"I’m not telling. Find me and collect it."}
  ],
  // One shows each day, rotating.
  notes: [
    "I’m proud of you for taking care of yourself.",
    "You make our home feel like home.",
    "Every small thing you do for your health is a gift to us both.",
    "I love you more than I can fit in one note.",
    "Look after yourself today. I need you around forever.",
    "You’re doing great, and I notice every bit of it.",
    "Thank you for being you."
  ]
};
/* ===== end of editable part ===== */
