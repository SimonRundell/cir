/** @fileoverview Data extracted verbatim from the original btec-it-unit-11-cyber-incident-response.html (lines 1056-1069). */
export const LEVELS = [
 {level:1,title:"Cyber Recruit",need:0,scMax:10,quizQ:6,flash:8,missions:3,unlock:"6-question quiz • First 8 flashcards • Score Check — pick 10, 20, 30, 50 or 100 • 3-task mission"},
 {level:2,title:"Threat Spotter",need:100,scMax:20,quizQ:8,flash:12,missions:4,unlock:"8-question quiz • 12 flashcards • Score Check — pick 10, 20, 30, 50 or 100 • 4-task mission"},
 {level:3,title:"Defender",need:250,scMax:30,quizQ:10,flash:16,missions:5,unlock:"10-question quiz • Full 16-card deck • Score Check — pick 10, 20, 30, 50 or 100 • 5-task mission"},
 {level:4,title:"Responder",need:450,scMax:50,quizQ:12,flash:16,missions:6,unlock:"12-question quiz • Full deck • Score Check — pick 10, 20, 30, 50 or 100 • 6-task mission"},
 {level:5,title:"Investigator",need:700,scMax:100,quizQ:14,flash:16,missions:7,unlock:"Full 14-question quiz • Full deck • Score Check — pick 10, 20, 30, 50 or 100 • 7-task mission"},
 {level:6,title:"Incident Lead",need:1000,scMax:100,quizQ:14,flash:16,missions:8,unlock:"Everything unlocked • Full 100-question test • 8-task mission • Timed mock-paper challenge"},
 {level:7,title:"Cyber Analyst",need:1350,scMax:100,quizQ:14,flash:16,missions:9,unlock:"Expert mixed Aims A–D quiz rounds • 9-task mission • Beat-your-best Score Check challenge"},
 {level:8,title:"Security Specialist",need:1750,scMax:100,quizQ:14,flash:16,missions:10,unlock:"Distinction drills: 8-mark written answers • 10-task mission • Harder scenario mix in every game"},
 {level:9,title:"Incident Commander",need:2200,scMax:100,quizQ:14,flash:16,missions:10,unlock:"Lead a full response start to finish • Timed mock under exam conditions • 10-task mission"},
 {level:10,title:"Threat Hunter",need:2750,scMax:100,quizQ:14,flash:16,missions:11,unlock:"Weak-topic hunter: replay only the Aims you miss • 11-task mission • Timed Score Check sprints"},
 {level:11,title:"Cyber Guardian",need:3400,scMax:100,quizQ:14,flash:16,missions:12,unlock:"Full 12-task mission • Teach-it-back challenges • Distinction answer building"},
 {level:12,title:"Cyber Master — Distinction Ready",need:4150,scMax:100,quizQ:14,flash:16,missions:12,unlock:"Top named rank • Full 12-task mission • Distinction-ready across Aims A–D • Legend ranks unlock next"}
];

/** After Level 12 the ladder never ends: every LEGEND_STEP XP earns a new Legend rank (Level 13, 14, 15…). */
export const LEGEND_STEP = 850;

/**
 * Builds the level definition for a Legend rank (level > 12).
 * @param {number} lvl - Level number, must be > 12.
 * @returns {{level:number,title:string,need:number,scMax:number,quizQ:number,flash:number,missions:number,unlock:string,legend:boolean}}
 */
export function legendDef(lvl) {
 var rank = lvl - 12;
 return {level:lvl,title:"Cyber Legend — Rank "+rank,need:LEVELS[LEVELS.length-1].need+rank*LEGEND_STEP,scMax:100,quizQ:14,flash:16,missions:12,unlock:"Legend rank "+rank+" • Full 100-question test • Full 12-task mission • Beat-your-best & timed distinction drills • Next Legend rank in 850 XP",legend:true};
}

/**
 * Returns the level definition for a given level number, including Legend ranks beyond 12.
 * @param {number} n - Level number.
 * @returns {object} The matching level definition.
 */
export function defForLevelNumber(n) {
 if (n <= LEVELS.length) return LEVELS[n-1];
 return legendDef(n);
}
