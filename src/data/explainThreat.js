/** @fileoverview Data extracted verbatim from the original btec-it-unit-11-cyber-incident-response.html (lines 1470-1491). */
export const exBank = [
 {name:"Ransomware",parts:[
  ["WHAT","Ransomware is malware that encrypts a victim's files and demands payment for the decryption key."],
  ["HOW","It often arrives through a phishing attachment or an unpatched vulnerability, then spreads across the network encrypting shared files."],
  ["DAMAGE","It destroys availability — staff cannot access the data they need — and can cause huge financial and reputational damage."],
  ["STOP","Regular tested backups kept separately, patching, email filtering and staff training stop it spreading and let the organisation recover without paying."]]},
 {name:"Phishing",parts:[
  ["WHAT","Phishing is a social engineering attack using fake emails or messages that imitate a trusted sender."],
  ["HOW","It tricks the victim into clicking a malicious link or entering their password on a fake login page, stealing their credentials."],
  ["DAMAGE","Stolen credentials break confidentiality — the attacker can log in as the victim, steal personal data and launch further attacks."],
  ["STOP","Staff training, email filtering and MFA stop it: training spots the fake, filtering blocks it arriving, and MFA makes a stolen password useless on its own."]]},
 {name:"DDoS",parts:[
  ["WHAT","A DDoS attack floods a website or service with traffic from many infected devices (a botnet) at once."],
  ["HOW","The volume of requests overwhelms the server's bandwidth and processing power so it slows down or crashes."],
  ["DAMAGE","It attacks availability — legitimate customers cannot use the service, causing lost sales and reputational harm."],
  ["STOP","Firewalls, traffic filtering, rate limiting and DDoS mitigation / extra bandwidth absorb or block the flood so real users can still get through."]]},
 {name:"Worm",parts:[
  ["WHAT","A worm is malware that spreads by itself from computer to computer across a network, without needing a host file or a person to run it."],
  ["HOW","It exploits unpatched vulnerabilities in network services to copy itself onto every reachable machine."],
  ["DAMAGE","It can infect a whole network in minutes, damaging availability and integrity, and often carries ransomware or spyware with it."],
  ["STOP","Patching the vulnerabilities it exploits, firewalls between network segments, and up-to-date anti-malware stop it spreading."]]}
];
