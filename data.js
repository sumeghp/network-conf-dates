// Conference data. Each deadline: date (YYYY-MM-DD), time (HH:MM, default 23:59), tz ('AoE' | 'UTC' | IANA zone),
// status: 'announced' (official site) | 'provisional' (tentative / third-party listing) | 'estimated' (from last year's pattern)
// rank: ICORE 2026 rank (A*, A, B, C) where one exists. tier: Guofei Gu's security ranking (1, 2, 3), where listed.
// Last checked: 10 Dec 2026
window.LAST_CHECKED = "2026-12-10";
window.TOPICS = {
  gen:    { label: "General security",              color: "#C03E66" },
  crypto: { label: "Cryptography",                  color: "#4C57C9" },
  net:    { label: "Network & wireless security",   color: "#0F8A7E" },
  sys:    { label: "Systems & software security",   color: "#B87A0B" },
  priv:   { label: "Privacy",                       color: "#8A4CC4" },
  hw:     { label: "Hardware & embedded security",  color: "#C4561E" },
  mal:    { label: "Malware, intrusion & forensics", color: "#8B5A3A" },
  usable: { label: "Usable security",               color: "#3E7A3A" },
  fin:    { label: "Blockchain & financial crypto", color: "#2F6F9F" },
  ml:     { label: "AI & ML security",              color: "#B0457F" },
  theory: { label: "Foundations & formal methods",  color: "#5B6B7F" }
};
window.CONFERENCES = [
  /* ---------- Top tier ---------- */
  {
    id: "sp27", country: "Canada", start: "2027-05-17", short: "IEEE S&P", rank: "A*", tier: 1, year: 2027, name: "IEEE Symposium on Security and Privacy (Oakland)",
    topics: ["gen"], region: "Americas", place: "Montreal, Canada", dates: "17–20 May 2027",
    url: "https://sp2027.ieee-security.org/cfpapers.html",
    deadlines: [
      { label: "Cycle 1 abstract registration", date: "2026-06-04", status: "announced" },
      { label: "Cycle 1 papers", date: "2026-06-11", status: "announced" },
      { label: "Cycle 2 abstract registration", date: "2026-11-10", status: "announced" },
      { label: "Cycle 2 papers", date: "2026-11-17", status: "announced" }
    ]
  },
  {
    id: "ccs27", country: "United States", start: "2027-10-11", short: "CCS", rank: "A*", tier: 1, year: 2027, name: "ACM Conference on Computer and Communications Security",
    topics: ["gen"], region: "Americas", place: "Atlanta, USA", dates: "11–15 Oct 2027",
    url: "https://www.sigsac.org/ccs/CCS2027/",
    note: "The official site has no call yet. These dates are from a third-party listing based on the draft call; confirm on the official site.",
    deadlines: [
      { label: "First cycle abstract registration", date: "2027-01-11", status: "provisional" },
      { label: "First cycle papers", date: "2027-01-15", status: "provisional" },
      { label: "Second cycle abstract registration", date: "2027-04-12", status: "provisional" },
      { label: "Second cycle papers", date: "2027-04-19", status: "provisional" }
    ]
  },
  {
    id: "usenixsec27", country: "United States", start: "2027-08-11", short: "USENIX Security", rank: "A*", tier: 1, year: 2027, name: "USENIX Security Symposium",
    topics: ["gen", "sys"], region: "Americas", place: "Denver, USA", dates: "11–13 Aug 2027",
    url: "https://www.usenix.org/conference/usenixsecurity27/call-for-papers",
    deadlines: [
      { label: "Cycle 1 registration", date: "2026-08-18", status: "announced" },
      { label: "Cycle 1 papers", date: "2026-08-25", status: "announced" },
      { label: "Cycle 2 registration (fixed title, authors, topics)", date: "2027-01-19", status: "announced" },
      { label: "Cycle 2 papers", date: "2027-01-26", status: "announced" }
    ]
  },
  {
    id: "ndss28", country: "TBA", start: "2028-02-28", short: "NDSS", rank: "A*", tier: 1, year: 2028, name: "Network and Distributed System Security Symposium",
    topics: ["net", "gen"], region: "TBA", place: "Venue TBA", dates: "Feb/Mar 2028",
    url: "https://www.ndss-symposium.org/",
    note: "NDSS 2027 runs 22–26 Mar 2027 in Seoul; its deadlines have passed. NDSS 2027 closed on 6 May and 19 Aug 2026.",
    deadlines: [
      { label: "Summer cycle papers", date: "2027-05-05", status: "estimated" },
      { label: "Fall cycle papers", date: "2027-08-18", status: "estimated" }
    ]
  },
  {
    id: "crypto27", country: "United States", start: "2027-08-15", short: "Crypto", rank: "A*", tier: 1, year: 2027, name: "International Cryptology Conference (IACR)",
    topics: ["crypto"], region: "Americas", place: "UC Santa Barbara, USA", dates: "Aug 2027 (TBA)",
    url: "https://crypto.iacr.org/2027/",
    note: "Dates and deadline are not out yet. Crypto 2026 closed on 12 Feb 2026.",
    deadlines: [ { label: "Papers", date: "2027-02-11", status: "estimated" } ]
  },
  {
    id: "eurocrypt28", country: "TBA", start: "2028-05-01", short: "Eurocrypt", rank: "A*", tier: 1, year: 2028, name: "International Conference on the Theory and Applications of Cryptographic Techniques (IACR)",
    topics: ["crypto"], region: "Europe", place: "Venue TBA, Europe", dates: "Spring 2028",
    url: "https://www.iacr.org/conferences/",
    note: "Eurocrypt 2027 (11–15 Apr 2027, Eindhoven) closed on 17 Sep 2026.",
    deadlines: [ { label: "Papers", date: "2027-09-16", status: "estimated" } ]
  },

  /* ---------- Second tier ---------- */
  {
    id: "esorics27", country: "Austria", start: "2027-09-13", short: "ESORICS", rank: "A", tier: 2, year: 2027, name: "European Symposium on Research in Computer Security",
    topics: ["gen"], region: "Europe", place: "Vienna, Austria", dates: "13–17 Sep 2027",
    url: "https://www.esorics2027.org/call-for/papers",
    deadlines: [
      { label: "Cycle 1 papers", date: "2027-01-08", status: "announced" },
      { label: "Cycle 2 papers", date: "2027-04-20", status: "announced" }
    ]
  },
  {
    id: "raid27", country: "TBA", start: "2027-10-10", short: "RAID", rank: "A", tier: 2, year: 2027, name: "International Symposium on Research in Attacks, Intrusions and Defenses",
    topics: ["mal", "sys"], region: "TBA", place: "Venue TBA", dates: "Autumn 2027",
    url: "https://raid2026.org/",
    note: "RAID 2026 (Lancaster, UK) closed on 16 Apr 2026.",
    deadlines: [ { label: "Papers", date: "2027-04-15", status: "estimated" } ]
  },
  {
    id: "acsac27", country: "TBA", start: "2027-12-06", short: "ACSAC", rank: "A", tier: 2, year: 2027, name: "Annual Computer Security Applications Conference",
    topics: ["gen", "sys"], region: "Americas", place: "Venue TBA, USA", dates: "Dec 2027",
    url: "https://www.acsac.org/",
    note: "ACSAC 2026 (Los Angeles, 7–11 Dec) closed on 26 May 2026.",
    deadlines: [ { label: "Papers", date: "2027-05-25", status: "estimated" } ]
  },
  {
    id: "dsn27", country: "Germany", start: "2027-06-22", short: "DSN", rank: "A", tier: 2, year: 2027, name: "IEEE/IFIP International Conference on Dependable Systems and Networks",
    topics: ["sys", "net"], region: "Europe", place: "Berlin, Germany", dates: "22–25 Jun 2027",
    url: "https://dsn2027-berlin.github.io/important-dates/",
    deadlines: [
      { label: "Research track abstracts", date: "2026-11-25", status: "announced" },
      { label: "Research track papers", date: "2026-12-02", status: "announced" },
      { label: "Disrupt track abstracts", date: "2027-01-25", status: "announced" },
      { label: "Disrupt track papers", date: "2027-02-01", status: "announced" },
      { label: "Industry track abstracts", date: "2027-03-01", status: "announced" },
      { label: "Industry track papers", date: "2027-03-08", status: "announced" }
    ]
  },
  {
    id: "imc27", country: "United States", start: "2027-10-25", short: "IMC", rank: "A", tier: 2, year: 2027, name: "ACM Internet Measurement Conference",
    topics: ["net"], region: "Americas", place: "Atlanta, USA", dates: "25–29 Oct 2027",
    url: "https://conferences.sigcomm.org/imc/2027/",
    deadlines: [
      { label: "Cycle 1 registration", date: "2026-11-10", status: "announced" },
      { label: "Cycle 1 papers", date: "2026-11-17", status: "announced" },
      { label: "One-shot revisions from IMC 2026", date: "2026-12-02", status: "announced" },
      { label: "Cycle 2 registration", date: "2027-03-31", status: "announced" },
      { label: "Cycle 2 papers", date: "2027-04-07", status: "announced" }
    ]
  },
  {
    id: "asiaccs27", country: "Macau", start: "2027-07-12", short: "AsiaCCS", rank: "A", tier: 2, year: 2027, name: "ACM Asia Conference on Computer and Communications Security",
    topics: ["gen"], region: "Asia", place: "Macau", dates: "12–16 Jul 2027",
    url: "https://asiaccs2027.cityu.edu.mo/call-for-papers/index.html",
    deadlines: [
      { label: "First round papers", date: "2026-08-21", status: "announced" },
      { label: "Second round papers", date: "2026-12-11", status: "announced" }
    ]
  },
  {
    id: "pets27", country: "Netherlands", start: "2027-07-19", short: "PETS", rank: "A", tier: 2, year: 2027, name: "Privacy Enhancing Technologies Symposium (PoPETs)",
    topics: ["priv"], region: "Europe", place: "Delft, Netherlands", dates: "19–24 Jul 2027",
    url: "https://www.petsymposium.org/cfp27.php",
    note: "Papers go to the PoPETs journal, which has four issue deadlines a year.",
    deadlines: [
      { label: "Issue 1 papers", date: "2026-05-31", status: "announced" },
      { label: "Issue 2 papers", date: "2026-08-31", status: "announced" },
      { label: "Issue 3 papers", date: "2026-11-30", status: "announced" },
      { label: "Issue 4 papers", date: "2027-02-28", status: "announced" }
    ]
  },
  {
    id: "eurosp27", country: "Spain", start: "2027-07-05", short: "EuroS&P", rank: "A", tier: 2, year: 2027, name: "IEEE European Symposium on Security and Privacy",
    topics: ["gen"], region: "Europe", place: "Madrid, Spain", dates: "5–9 Jul 2027",
    url: "https://eurosp2027.ieee-security.org/cfp.html",
    deadlines: [
      { label: "Abstract registration (mandatory)", date: "2026-11-25", status: "announced" },
      { label: "Papers", date: "2026-12-02", status: "announced" }
    ]
  },
  {
    id: "csf27", country: "Japan", start: "2027-09-13", short: "CSF", rank: "A", tier: 2, year: 2027, name: "IEEE Computer Security Foundations Symposium",
    topics: ["theory"], region: "Asia", place: "Tokyo, Japan", dates: "13–17 Sep 2027",
    url: "https://csf2027.ieee-security.org/",
    deadlines: [
      { label: "Summer cycle papers", date: "2026-08-03", status: "announced" },
      { label: "Fall cycle papers", date: "2026-10-15", status: "announced" },
      { label: "Winter cycle papers", date: "2027-01-28", status: "announced" }
    ]
  },
  {
    id: "soups27", country: "United States", start: "2027-08-08", short: "SOUPS", rank: "A", tier: 2, year: 2027, name: "Symposium on Usable Privacy and Security",
    topics: ["usable", "priv"], region: "Americas", place: "Denver, USA (with USENIX Security)", dates: "8–10 Aug 2027",
    url: "https://www.usenix.org/conference/soups2027",
    note: "The call for papers isn't out yet. SOUPS 2026 papers closed on 19 Feb 2026.",
    deadlines: [ { label: "Papers", date: "2027-02-18", status: "estimated" } ]
  },
  {
    id: "asiacrypt27", country: "Japan", start: "2027-12-13", short: "Asiacrypt", rank: "A", tier: 2, year: 2027, name: "International Conference on the Theory and Application of Cryptology and Information Security (IACR)",
    topics: ["crypto"], region: "Asia", place: "Nagoya, Japan", dates: "13–17 Dec 2027",
    url: "https://www.iacr.org/events/",
    note: "Asiacrypt 2026 (Hong Kong, 7–11 Dec) closed on 22 May 2026.",
    deadlines: [ { label: "Papers", date: "2027-05-21", status: "estimated" } ]
  },
  {
    id: "tcc27", country: "TBA", start: "2027-11-15", short: "TCC", rank: "B", tier: 2, year: 2027, name: "Theory of Cryptography Conference (IACR)",
    topics: ["crypto", "theory"], region: "TBA", place: "Venue TBA", dates: "Nov/Dec 2027",
    url: "https://www.iacr.org/meetings/tcc/",
    note: "TCC 2026 (New York, 10–13 Nov) closed on 19 May 2026.",
    deadlines: [ { label: "Papers", date: "2027-05-18", status: "estimated" } ]
  },
  {
    id: "ches27", country: "Mexico", start: "2027-09-06", short: "CHES", rank: "A", tier: 2, year: 2027, name: "Conference on Cryptographic Hardware and Embedded Systems (TCHES)",
    topics: ["hw", "crypto"], region: "Americas", place: "Cancún, Mexico", dates: "6–9 Sep 2027",
    url: "https://ches.iacr.org/2027/",
    note: "Papers go to the TCHES journal. Each issue has a submission window of 23–28 of the month; the countdown is to the last day.",
    deadlines: [
      { label: "Issue 1 papers", date: "2026-08-28", status: "announced" },
      { label: "Issue 2 papers", date: "2026-11-28", status: "announced" },
      { label: "Issue 3 papers", date: "2027-02-28", status: "announced" },
      { label: "Issue 4 papers", date: "2027-05-28", status: "announced" }
    ]
  },
  {
    id: "fc28", country: "TBA", start: "2028-02-21", short: "FC", rank: "A", tier: 2, year: 2028, name: "Financial Cryptography and Data Security",
    topics: ["fin", "crypto"], region: "TBA", place: "Venue TBA", dates: "Feb/Mar 2028",
    url: "https://ifca.ai/",
    note: "FC 2027 (Barbados, 8–12 Feb 2027) closed on 24 Sep 2026.",
    deadlines: [ { label: "Papers", date: "2027-09-23", status: "estimated" } ]
  },

  /* ---------- Third tier ---------- */
  {
    id: "securecomm27", country: "China", start: "2027-10-15", short: "SecureComm", rank: "C", tier: 3, year: 2027, name: "EAI International Conference on Security and Privacy in Communication Networks",
    topics: ["net"], region: "Asia", place: "Hefei, China", dates: "15–18 Oct 2027",
    url: "https://securecomm.eai-conferences.org/2027/",
    deadlines: [
      { label: "First round papers", date: "2027-02-01", status: "announced" },
      { label: "Second round papers", date: "2027-04-15", status: "announced" }
    ]
  },
  {
    id: "cns27", country: "TBA", start: "2027-09-13", short: "CNS", tier: 3, year: 2027, name: "IEEE Conference on Communications and Network Security",
    topics: ["net"], region: "TBA", place: "Venue TBA", dates: "Sep 2027",
    url: "https://cns2026.ieee-cns.org/",
    note: "CNS 2026 (Newark, Delaware) closed on 18 May 2026.",
    deadlines: [ { label: "Papers", date: "2027-05-17", status: "estimated" } ]
  },
  {
    id: "dimva27", country: "Netherlands", start: "2027-06-30", short: "DIMVA", rank: "B", tier: 3, year: 2027, name: "Conference on Detection of Intrusions and Malware & Vulnerability Assessment",
    topics: ["mal", "sys"], region: "Europe", place: "University of Twente, Enschede, Netherlands", dates: "30 Jun–2 Jul 2027",
    url: "https://www.dimva.org/dimva2027/",
    deadlines: [
      { label: "Cycle 1 abstract registration", date: "2026-12-03", status: "announced" },
      { label: "Cycle 1 papers", date: "2026-12-10", status: "announced", note: "Firm deadline." },
      { label: "Cycle 2 abstract registration", date: "2027-02-11", status: "announced" },
      { label: "Cycle 2 papers", date: "2027-02-18", status: "announced", note: "Firm deadline." }
    ]
  },
  {
    id: "acns27", country: "United Kingdom", start: "2027-06-28", short: "ACNS", rank: "B", tier: 3, year: 2027, name: "International Conference on Applied Cryptography and Network Security",
    topics: ["crypto", "net"], region: "Europe", place: "Royal Holloway, Egham, UK", dates: "28 Jun–1 Jul 2027",
    url: "https://acns2027.isg.rhul.ac.uk/",
    deadlines: [
      { label: "Cycle 1 papers", date: "2026-09-24", status: "announced" },
      { label: "Cycle 2 papers", date: "2027-01-21", status: "announced" },
      { label: "Posters", date: "2027-04-05", status: "announced" }
    ]
  },
  {
    id: "acmsac28", country: "TBA", start: "2028-04-03", short: "ACM SAC", tier: 3, year: 2028, name: "ACM Symposium on Applied Computing (security tracks)",
    topics: ["gen"], region: "TBA", place: "Venue TBA", dates: "Spring 2028",
    url: "https://www.sigapp.org/sac/",
    note: "SAC 2027 (Gwangju, South Korea, 5–9 Apr 2027) closed on 2 Oct 2026. ICORE lists SAC as a multiconference, so it has no single rank.",
    deadlines: [ { label: "Track papers", date: "2027-10-01", status: "estimated" } ]
  },
  {
    id: "acisp27", country: "Australia", start: "2027-07-07", short: "ACISP", rank: "B", tier: 3, year: 2027, name: "Australasian Conference on Information Security and Privacy",
    topics: ["crypto", "gen"], region: "Oceania", place: "Melbourne, Australia", dates: "7–10 Jul 2027",
    url: "https://acisp.org/",
    deadlines: [
      { label: "Round 1 papers", date: "2026-11-30", status: "announced" },
      { label: "Round 2 papers", date: "2027-03-01", status: "provisional", note: "From a third-party listing; confirm on the official site." }
    ]
  },
  {
    id: "icics27", country: "China", start: "2027-10-27", short: "ICICS", rank: "C", tier: 3, year: 2027, name: "International Conference on Information and Communications Security",
    topics: ["gen", "crypto"], region: "Asia", place: "Chengdu, China", dates: "27–30 Oct 2027",
    url: "https://icics2027.github.io/ICICS-bot/",
    deadlines: [
      { label: "First round papers", date: "2027-02-28", status: "announced" },
      { label: "Second round papers", date: "2027-05-30", status: "announced" },
      { label: "Posters", date: "2027-08-10", status: "announced" }
    ]
  },
  {
    id: "isc27", country: "TBA", start: "2027-10-27", short: "ISC", rank: "C", tier: 3, year: 2027, name: "Information Security Conference",
    topics: ["gen", "crypto"], region: "TBA", place: "Venue TBA", dates: "Oct/Nov 2027",
    url: "https://www.iacr.org/events/",
    note: "ISC 2026 (Rennes, France) closed on 2 Jul 2026.",
    deadlines: [ { label: "Papers", date: "2027-07-01", status: "estimated" } ]
  },
  {
    id: "icisc27", country: "South Korea", start: "2027-11-17", short: "ICISC", tier: 3, year: 2027, name: "International Conference on Information Security and Cryptology",
    topics: ["crypto"], region: "Asia", place: "Seoul, South Korea", dates: "Nov 2027",
    url: "https://www.icisc.org/",
    note: "ICISC 2026 closed on 28 Aug 2026 (later extended to 27 Sep). ICORE lists it as a national (Korea) venue.",
    deadlines: [ { label: "Papers", date: "2027-08-27", status: "estimated" } ]
  },
  {
    id: "sacmat27", country: "United Kingdom", start: "2027-07-19", short: "SACMAT", rank: "C", tier: 3, year: 2027, name: "ACM Symposium on Access Control Models and Technologies",
    topics: ["sys"], region: "Europe", place: "Durham, UK", dates: "19–21 Jul 2027",
    url: "https://www.sacmat.org/2027/call-for-papers.php",
    deadlines: [
      { label: "Cycle 1 papers (extended)", date: "2026-11-04", status: "announced" },
      { label: "Cycle 2 papers", date: "2027-02-12", status: "announced" }
    ]
  },
  {
    id: "ifipsec27", country: "Sweden", start: "2027-06-14", short: "IFIP SEC", rank: "B", tier: 3, year: 2027, name: "IFIP International Information Security and Privacy Conference",
    topics: ["gen"], region: "Europe", place: "Linköping, Sweden", dates: "14–16 Jun 2027",
    url: "https://ifipsec.org/cfp.html",
    deadlines: [ { label: "Papers", date: "2026-12-15", status: "announced" } ]
  },
  {
    id: "wisec27", country: "Singapore", start: "2027-06-29", short: "WiSec", rank: "B", tier: 3, year: 2027, name: "ACM Conference on Security and Privacy in Wireless and Mobile Networks",
    topics: ["net"], region: "Asia", place: "Singapore", dates: "29 Jun–2 Jul 2027",
    url: "https://ntu-dtc.github.io/wisec2027/call-for-papers/",
    deadlines: [
      { label: "Cycle 1 papers", date: "2026-11-30", status: "announced" },
      { label: "Cycle 2 papers", date: "2027-02-15", status: "announced" },
      { label: "Posters and demos", date: "2027-04-05", status: "announced" }
    ]
  },
  {
    id: "codaspy27", country: "United States", start: "2027-06-14", short: "CODASPY", tier: 3, year: 2027, name: "ACM Conference on Data and Application Security and Privacy",
    topics: ["sys", "priv"], region: "Americas", place: "Fort Collins, Colorado, USA", dates: "14–17 Jun 2027",
    url: "https://www.codaspy.org/2027/important-dates.html",
    deadlines: [
      { label: "SoK abstracts", date: "2026-11-02", status: "announced" },
      { label: "Abstracts", date: "2026-11-16", status: "announced" },
      { label: "Research, dataset/tool, BlueSky & SoK papers", date: "2026-11-23", status: "announced" },
      { label: "Posters", date: "2027-02-15", status: "announced" }
    ]
  },
  {
    id: "cans27", country: "TBA", start: "2027-11-22", short: "CANS", rank: "B", tier: 3, year: 2027, name: "International Conference on Cryptology and Network Security",
    topics: ["crypto", "net"], region: "TBA", place: "Venue TBA", dates: "Nov/Dec 2027",
    url: "https://www.iacr.org/events/",
    note: "CANS 2026 (Wollongong, Australia) closed on 10 Jun 2026.",
    deadlines: [ { label: "Papers", date: "2027-06-10", status: "estimated" } ]
  },
  {
    id: "pst27", country: "United Kingdom", start: "2027-08-25", short: "PST", rank: "C", tier: 3, year: 2027, name: "International Conference on Privacy, Security and Trust",
    topics: ["priv", "gen"], region: "Europe", place: "Sheffield, UK", dates: "25–27 Aug 2027",
    url: "https://pstnet.ca/pst2027",
    deadlines: [ { label: "Papers", date: "2027-04-10", status: "announced" } ]
  },
  {
    id: "fse27", country: "Netherlands", start: "2027-05-24", short: "FSE", rank: "B", tier: 3, year: 2027, name: "Fast Software Encryption (ToSC)",
    topics: ["crypto"], region: "Europe", place: "Maastricht, Netherlands", dates: "24–28 May 2027",
    url: "https://fse.iacr.org/2027/",
    note: "Papers go to the ToSC journal. The last deadline feeding FSE 2027 is 1 Dec 2026.",
    deadlines: [
      { label: "ToSC 2026 issue 4", date: "2026-09-01", status: "announced" },
      { label: "ToSC 2027 issue 1", date: "2026-12-01", status: "announced" }
    ]
  },
  {
    id: "pkc28", country: "TBA", start: "2028-03-06", short: "PKC", rank: "B", tier: 3, year: 2028, name: "International Conference on Practice and Theory of Public-Key Cryptography (IACR)",
    topics: ["crypto"], region: "TBA", place: "Venue TBA", dates: "Spring 2028",
    url: "https://pkc.iacr.org/",
    note: "PKC 2027 (Taipei, 1–4 Mar 2027) closed on 16 Aug 2026.",
    deadlines: [ { label: "Papers", date: "2027-08-15", status: "estimated" } ]
  },
  {
    id: "ctrsa28", country: "United States", start: "2028-04-17", short: "CT-RSA", rank: "B", tier: 3, year: 2028, name: "Cryptographers' Track at the RSA Conference",
    topics: ["crypto"], region: "Americas", place: "San Francisco, USA", dates: "Spring 2028",
    url: "https://www.esat.kuleuven.be/cosic/events/ct-rsa-2027/",
    note: "CT-RSA 2027 (5–8 Apr 2027) closed on 22 Oct 2026.",
    deadlines: [ { label: "Papers", date: "2027-10-21", status: "estimated" } ]
  },
  {
    id: "host27", country: "United States", start: "2027-05-03", short: "HOST", tier: 3, year: 2027, name: "IEEE International Symposium on Hardware Oriented Security and Trust",
    topics: ["hw"], region: "Americas", place: "Washington DC, USA", dates: "3–6 May 2027",
    url: "https://host.conferences.computer.org/2027/",
    deadlines: [
      { label: "Fall papers", date: "2026-07-29", tz: "UTC", status: "announced" },
      { label: "Winter abstracts", date: "2026-11-01", status: "announced" },
      { label: "Winter papers", date: "2026-11-08", status: "announced" }
    ]
  },
  {
    id: "nspw27", country: "TBA", start: "2027-09-26", short: "NSPW", rank: "C", tier: 3, year: 2027, name: "New Security Paradigms Workshop",
    topics: ["gen"], region: "TBA", place: "Venue TBA", dates: "Sep 2027",
    url: "https://www.nspw.org/",
    note: "NSPW 2026 papers closed on 30 Apr 2026 (extended to 14 May).",
    deadlines: [ { label: "Papers", date: "2027-04-29", status: "estimated" } ]
  },
  {
    id: "ihmmsec27", country: "TBA", start: "2027-06-16", short: "IH&MMSec", rank: "C", tier: 3, year: 2027, name: "ACM Workshop on Information Hiding and Multimedia Security",
    topics: ["mal", "priv"], region: "TBA", place: "Venue TBA", dates: "Jun 2027",
    url: "https://www.ihmmsec.org/",
    note: "IH&MMSec 2026 (Florence) closed on 16 Feb 2026.",
    deadlines: [ { label: "Papers", date: "2027-02-15", status: "estimated" } ]
  },

  /* ---------- Other security venues ---------- */
  {
    id: "ispec27", country: "TBA", start: "2027-11-05", short: "ISPEC", rank: "C", year: 2027, name: "Information Security Practice and Experience Conference",
    topics: ["gen", "crypto"], region: "TBA", place: "Venue TBA", dates: "Nov 2027",
    url: "https://www.iacr.org/events/",
    note: "ISPEC 2026 (Xi'an) closed on 1 Jul 2026 (extended to 7 Aug).",
    deadlines: [ { label: "Papers", date: "2027-07-01", status: "estimated" } ]
  },
  {
    id: "nordsec27", country: "TBA", start: "2027-11-10", short: "NordSec", year: 2027, name: "Nordic Conference on Secure IT Systems",
    topics: ["gen"], region: "Europe", place: "Venue TBA, Nordic region", dates: "Nov 2027",
    url: "https://www.nordsec.org/",
    note: "NordSec 2026 (Aarhus) closed on 27 Aug 2026.",
    deadlines: [ { label: "Papers", date: "2027-08-26", status: "estimated" } ]
  },
  {
    id: "secdev27", country: "China", start: "2027-07-12", short: "SecDev", year: 2027, name: "ACM Secure Development Conference",
    topics: ["sys"], region: "Asia", place: "Shenzhen, China", dates: "12–13 Jul 2027",
    url: "https://conf.researchr.org/home/secdev-2027",
    note: "Co-located with FSE 2027 (software engineering). The deadline is from a third-party listing; confirm on the official site.",
    deadlines: [ { label: "Papers", date: "2027-01-29", status: "provisional" } ]
  },
  {
    id: "ares27", country: "TBA", start: "2027-08-23", short: "ARES", rank: "B", year: 2027, name: "International Conference on Availability, Reliability and Security",
    topics: ["gen"], region: "Europe", place: "Venue TBA, Europe", dates: "Aug 2027",
    url: "https://www.ares-conference.eu/",
    note: "The ARES 2027 call is 'coming soon'. ARES 2026 (Linköping) closed on 9 Mar 2026; its workshops closed in April and May.",
    deadlines: [ { label: "Papers", date: "2027-03-08", status: "estimated" } ]
  },
  {
    id: "dbsec27", country: "TBA", start: "2027-07-26", short: "DBSec", rank: "B", year: 2027, name: "IFIP WG 11.3 Conference on Data and Applications Security and Privacy",
    topics: ["priv", "sys"], region: "TBA", place: "Venue TBA", dates: "Jul 2027",
    url: "https://www.ifip.org/",
    note: "DBSec 2026 (Arlington, Virginia) closed in late March 2026.",
    deadlines: [ { label: "Papers", date: "2027-03-26", status: "estimated" } ]
  },
  {
    id: "pam27", country: "TBA", start: "2027-03-22", short: "PAM", rank: "B", year: 2027, name: "Passive and Active Measurement Conference",
    topics: ["net"], region: "TBA", place: "See website", dates: "22–24 Mar 2027",
    url: "https://pam2027.furg.br/",
    deadlines: [
      { label: "Abstract registration (extended)", date: "2026-11-06", status: "announced" },
      { label: "Papers (extended)", date: "2026-11-13", status: "announced" }
    ]
  },
  {
    id: "woot27", country: "United States", start: "2027-08-09", short: "WOOT", year: 2027, name: "USENIX WOOT Conference on Offensive Technologies",
    topics: ["sys", "mal"], region: "Americas", place: "Denver, USA (with USENIX Security)", dates: "9–10 Aug 2027",
    url: "https://www.usenix.org/conference/woot27/call-for-papers",
    deadlines: [
      { label: "Cycle 1 papers", date: "2026-12-17", status: "announced" },
      { label: "Cycle 2 papers", date: "2027-03-02", status: "announced" }
    ]
  },
  {
    id: "vehiclesec27", country: "United States", start: "2027-08-09", short: "VehicleSec", year: 2027, name: "USENIX Symposium on Vehicle Security and Privacy",
    topics: ["sys", "hw"], region: "Americas", place: "Denver, USA (with USENIX Security)", dates: "9–10 Aug 2027",
    url: "https://www.usenix.org/conference/vehiclesec27/call-for-papers",
    deadlines: [
      { label: "Cycle 1 papers", date: "2026-12-15", status: "announced" },
      { label: "Cycle 2 papers", date: "2027-03-11", status: "announced" }
    ]
  },
  {
    id: "sais27", country: "United States", start: "2027-06-07", short: "SAIS", year: 2027, name: "USENIX Conference on Secure Agentic-AI Systems",
    topics: ["ml"], region: "Americas", place: "Santa Clara, USA", dates: "7–8 Jun 2027",
    url: "https://www.usenix.org/conference/sais27",
    deadlines: [ { label: "Papers", date: "2027-02-04", status: "announced" } ]
  },
  {
    id: "satml28", country: "TBA", start: "2028-03-15", short: "SaTML", year: 2028, name: "IEEE Conference on Secure and Trustworthy Machine Learning",
    topics: ["ml"], region: "TBA", place: "Venue TBA", dates: "Spring 2028",
    url: "https://satml.org/",
    note: "SaTML 2027 (Reykjavik) closed on 29 Sep 2026, with abstracts due a week before.",
    deadlines: [ { label: "Papers", date: "2027-09-28", status: "estimated" } ]
  },
  {
    id: "weis27", country: "Germany", start: "2027-06-16", short: "WEIS", year: 2027, name: "Workshop on the Economics of Information Security",
    topics: ["gen"], region: "Europe", place: "Munich, Germany", dates: "16–17 Jun or 30 Jun–1 Jul 2027",
    url: "https://weis2027.econinfosec.org/",
    deadlines: [ { label: "Papers", date: "2027-01-21", status: "provisional", note: "Marked tentative on the official site." } ]
  },
  {
    id: "iciss27", country: "India", start: "2027-12-15", short: "ICISS", year: 2027, name: "International Conference on Information Systems Security",
    topics: ["gen"], region: "Asia", place: "Venue TBA, India", dates: "Dec 2027",
    url: "https://iciss.in/cfp/",
    note: "ICISS 2026 (CMI Chennai, 16–20 Dec) was due on 10 Jul 2026, extended to 24 Jul. ICORE lists it as a national (India) venue.",
    deadlines: [ { label: "Papers", date: "2027-07-09", status: "estimated" } ]
  },
  {
    id: "secrypt27", country: "Italy", start: "2027-07-20", short: "SECRYPT", rank: "C", year: 2027, name: "International Conference on Security and Cryptography",
    topics: ["crypto", "gen"], region: "Europe", place: "Rome, Italy", dates: "20–22 Jul 2027",
    url: "https://secrypt.scitevents.org/",
    deadlines: [
      { label: "Regular papers", date: "2027-02-16", status: "announced" },
      { label: "Position & regular papers (second call)", date: "2027-03-25", status: "announced" }
    ]
  },
  {
    id: "cascade27", country: "Germany", start: "2027-04-04", short: "CASCADE", year: 2027, name: "Constructive Approaches for Security Analysis and Design of Embedded Systems",
    topics: ["hw"], region: "Europe", place: "Heilbronn, Germany", dates: "4–7 Apr 2027",
    url: "https://cascade-conference.org/",
    deadlines: [
      { label: "Summer papers", date: "2026-07-03", status: "announced" },
      { label: "Winter papers", date: "2026-11-10", status: "announced" }
    ]
  },
  {
    id: "wistp27", country: "Tunisia", start: "2027-03-19", short: "WISTP", rank: "C", year: 2027, name: "International Conference on Information Security Theory and Practice",
    topics: ["gen"], region: "Africa", place: "Gabès, Tunisia", dates: "19–21 Mar 2027",
    url: "https://wistp2027.roc.cnam.fr/",
    deadlines: [ { label: "Papers", date: "2027-01-02", status: "provisional", note: "From the IACR events calendar; confirm on the official site." } ]
  },

  /* ---------- Other cryptography venues ---------- */
  {
    id: "pqcrypto27", country: "Canada", start: "2027-05-12", short: "PQCrypto", rank: "C", year: 2027, name: "International Conference on Post-Quantum Cryptography",
    topics: ["crypto"], region: "Americas", place: "Waterloo, Canada", dates: "12–14 May 2027",
    url: "https://pqcrypto2027.ca/",
    deadlines: [
      { label: "Abstracts", date: "2026-11-24", status: "announced" },
      { label: "Full papers", date: "2027-01-18", status: "announced" }
    ]
  },
  {
    id: "africacrypt27", country: "Côte d'Ivoire", start: "2027-07-07", short: "Africacrypt", year: 2027, name: "International Conference on Cryptology in Africa",
    topics: ["crypto"], region: "Africa", place: "Abidjan, Côte d'Ivoire", dates: "7–9 Jul 2027",
    url: "https://africacrypt2027.ci/call-for-papers",
    deadlines: [ { label: "Papers", date: "2027-01-15", status: "announced" } ]
  },
  {
    id: "cic27", country: "TBA", start: "2027-02-01", short: "CiC", year: 2027, name: "IACR Communications in Cryptology (journal)",
    topics: ["crypto"], region: "TBA", place: "Journal, no venue", dates: "Four issues a year",
    url: "https://cic.iacr.org/",
    note: "A diamond open-access IACR journal. 2026 issues closed on 2 Feb, 4 May, 27 Jul and 26 Oct 2026; 2027 dates aren't out yet.",
    deadlines: [
      { label: "Volume 4, issue 1", date: "2027-02-01", status: "estimated" },
      { label: "Volume 4, issue 2", date: "2027-05-03", status: "estimated" },
      { label: "Volume 4, issue 3", date: "2027-07-26", status: "estimated" },
      { label: "Volume 4, issue 4", date: "2027-10-25", status: "estimated" }
    ]
  },
  {
    id: "sac27", country: "Canada", start: "2027-08-23", short: "SAC", rank: "B", year: 2027, name: "Selected Areas in Cryptography",
    topics: ["crypto"], region: "Americas", place: "Victoria, Canada", dates: "23–27 Aug 2027",
    url: "https://sacworkshop.org/SAC27/",
    note: "Not to be confused with ACM SAC.",
    deadlines: [
      { label: "Cycle 1 papers", date: "2027-02-08", status: "announced" },
      { label: "Cycle 2 papers", date: "2027-05-17", status: "announced" }
    ]
  },
  {
    id: "aft27", country: "TBA", start: "2027-10-05", short: "AFT", rank: "B", year: 2027, name: "Advances in Financial Technologies",
    topics: ["fin"], region: "TBA", place: "Venue TBA", dates: "Oct 2027",
    url: "https://aftconf.github.io/",
    note: "AFT 2026 (London) closed on 27 May 2026.",
    deadlines: [ { label: "Papers", date: "2027-05-26", status: "estimated" } ]
  },
  {
    id: "provsec27", country: "TBA", start: "2027-09-24", short: "ProvSec", rank: "C", year: 2027, name: "International Conference on Provable and Practical Security",
    topics: ["crypto", "theory"], region: "TBA", place: "Venue TBA", dates: "Sep 2027",
    url: "https://www.iacr.org/events/",
    note: "ProvSec 2026 (Queenstown, New Zealand) closed on 31 May 2026.",
    deadlines: [ { label: "Papers", date: "2027-05-31", status: "estimated" } ]
  },
  {
    id: "latincrypt27", country: "TBA", start: "2027-10-01", short: "Latincrypt", year: 2027, name: "International Conference on Cryptology and Information Security in Latin America",
    topics: ["crypto"], region: "Americas", place: "Venue TBA, Latin America", dates: "Autumn 2027",
    url: "https://www.iacr.org/events/",
    note: "Latincrypt runs every two years. Latincrypt 2025 (Medellín) closed on 16 May 2025.",
    deadlines: [ { label: "Papers", date: "2027-05-14", status: "estimated" } ]
  },
  {
    id: "indocrypt27", country: "India", start: "2027-12-12", short: "Indocrypt", year: 2027, name: "International Conference on Cryptology in India",
    topics: ["crypto"], region: "Asia", place: "Venue TBA, India", dates: "Dec 2027",
    url: "https://indocrypt2026.cdacb.in/",
    note: "Indocrypt 2026 (Bengaluru, 13–16 Dec) closed on 15 Aug 2026. ICORE lists it as a national (India) venue.",
    deadlines: [ { label: "Papers", date: "2027-08-15", status: "estimated" } ]
  },
  {
    id: "space27", country: "India", start: "2027-12-15", short: "SPACE", year: 2027, name: "International Conference on Security, Privacy and Applied Cryptographic Engineering",
    topics: ["hw", "crypto"], region: "Asia", place: "Venue TBA, India", dates: "Dec 2027",
    url: "https://space2026.isec.tugraz.at/",
    note: "SPACE 2026 (Bengaluru, 16–19 Dec) had two cycles, originally due 19 Jun and 11 Sep 2026 (both later extended).",
    deadlines: [
      { label: "Cycle 1 papers", date: "2027-06-18", status: "estimated" },
      { label: "Cycle 2 papers", date: "2027-09-10", status: "estimated" }
    ]
  },
  /* ---------- More conferences in India ---------- */
  {
    id: "pkia27", country: "India", start: "2027-09-09", short: "PKIA", year: 2027, name: "IEEE International Conference on Public Key Infrastructure and its Applications",
    topics: ["crypto"], region: "Asia", place: "Bengaluru, India (expected)", dates: "Sep 2027",
    url: "https://pkiindia.in/pkia/",
    note: "PKIA 2026 (Bengaluru, 10–11 Sep) was due on 30 Apr 2026, extended to 31 May.",
    deadlines: [ { label: "Papers", date: "2027-04-30", status: "estimated" } ]
  },
  {
    id: "ants27", country: "India", start: "2027-12-16", short: "IEEE ANTS", year: 2027, name: "IEEE International Conference on Advanced Networks and Telecommunications Systems",
    topics: ["net"], region: "Asia", place: "Venue TBA, India", dates: "Dec 2027",
    url: "https://ants2026.ieee-ants.org/call-papers",
    note: "A general networking conference that also takes security papers. ANTS 2026 (IIT Roorkee, 17–20 Dec) was due on 1 Jun 2026, extended to 8 Jul.",
    deadlines: [ { label: "Papers", date: "2027-06-01", status: "estimated" } ]
  },
  {
    id: "iseaisap28", country: "India", start: "2027-12-16", short: "ISEA-ISAP", year: 2028, name: "ISEA International Conference on Security and Privacy",
    topics: ["gen", "net"], region: "Asia", place: "Venue TBA, India", dates: "Winter 2027–28",
    url: "https://iitjammu.ac.in/isea-isap2027/",
    note: "The 2027 edition (IIT Jammu, 17–19 Dec 2026) was due on 30 Jul 2026, extended to 10 Aug.",
    deadlines: [ { label: "Papers", date: "2027-07-30", status: "estimated" } ]
  },
  {
    id: "comsnets28", country: "India", start: "2028-01-04", short: "COMSNETS", year: 2028, name: "International Conference on Communication Systems and Networks",
    topics: ["net"], region: "Asia", place: "Bengaluru, India (expected)", dates: "Jan 2028",
    url: "https://comsnets.org/call_for_papers",
    note: "A general networking conference that also takes security papers. COMSNETS 2027 runs 5–9 Jan 2027 in Bengaluru. The estimate follows COMSNETS 2026, which closed on 15 Sep 2025 after an extension. ICORE lists it as a national (India) venue.",
    deadlines: [ { label: "Papers", date: "2027-09-15", status: "estimated" } ]
  }
];
