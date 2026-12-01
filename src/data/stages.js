/** @fileoverview Data extracted verbatim from the original btec-it-unit-11-cyber-incident-response.html (lines 1245-1252). */
export const stages = [
 {n:'01',t:'Preparation',s:'Plan before it happens',d:'Build the Incident Response Plan, train the team, run drills, keep backups and contact lists ready. Most exam answers under-credit this stage — preparation is what makes everything else fast.'},
 {n:'02',t:'Detection & Analysis',s:'Spot it, confirm it, grade it',d:'Monitoring, alerts and user reports detect a possible incident. Analysts confirm whether it is real, what type it is, and classify its severity and impact on confidentiality, integrity and availability.'},
 {n:'03',t:'Containment',s:'Stop the spread first',d:'Isolate affected devices/systems, disable compromised accounts, block malicious traffic. Short-term containment stops damage now; long-term containment keeps systems usable while the fix is prepared. Preserve evidence while you contain.'},
 {n:'04',t:'Eradication',s:'Remove the root cause',d:'Delete malware, close the vulnerability, remove attacker access, patch the flaw that let them in. If you skip this and just recover, the attacker simply comes back.'},
 {n:'05',t:'Recovery',s:'Restore safely & monitor',d:'Restore from clean backups, rebuild systems, bring services back in a controlled way, then monitor closely for signs the threat has returned before returning to normal operations.'},
 {n:'06',t:'Lessons Learned',s:'Review & improve',d:'Post-incident review: timeline, what worked, what failed. Update the plan, policies and training. Report to regulators where required (e.g. ICO within 72 hours for personal data breaches).'}
];
