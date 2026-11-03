# Security & crypto conferences dates

Countdowns to conference deadlines across computer security and cryptography: the top four (IEEE S&P, CCS, USENIX Security, NDSS), IACR conferences, network and wireless security, systems and hardware security, privacy, usable security, malware and forensics, blockchain, and AI security.

**Live site:** https://sumeghp.github.io/network-conf-dates/

Inspired by [aideadlin.es](https://aideadlin.es/), which does the same for AI/ML conferences. Sister sites: [Edu conferences dates](https://github.com/sumeghp/educonf-dates) and [DH conferences dates](https://github.com/sumeghp/dhconf-dates).

The venue list starts from [Guofei Gu's security conference ranking](https://people.engr.tamu.edu/guofei/sec_conf_stat.htm), with more venues added from the [IACR events calendar](https://www.iacr.org/events/) and [sec-deadlines](https://sec-deadlines.github.io/).

## Features

- Live countdowns for every deadline, with the next one front and centre
- A six-week calendar showing each deadline on its day
- Filters by topic, region, country and status, plus search
- Sorting by next deadline, most time left, conference date, name or ICORE rank
- Times shown in your own time zone, Anywhere on Earth, IST, UTC and others
- Star the conferences you care about (saved in your browser)
- One-click Google Calendar links, or copy deadlines as `.ics`
- Dark mode and an OpenDyslexic font option

## How reliable are the dates?

Every deadline carries a status:

| Status | Meaning |
|---|---|
| **announced** | Published on the conference's official website |
| **provisional** | Marked tentative by the organisers, or taken from a third-party CFP listing |
| **estimated** | The call isn't out yet; the date follows last year's pattern |

Deadlines without a stated time zone are treated as 23:59 Anywhere on Earth (UTC−12). Always confirm on the conference website before planning around a date.

When every deadline of a conference's current edition has passed, the site lists the next edition with estimated dates (for example NDSS 2028 or Eurocrypt 2028), and the note says when the current edition closed.

## Ranks and tiers

- `rank` is the [ICORE 2026](https://portal.core.edu.au/conf-ranks/) rank (A*, A, B, C). Venues ICORE doesn't rank, or lists only as national venues, show (NR).
- `tier` is the venue's tier (1, 2 or 3) in [Guofei Gu's ranking](https://people.engr.tamu.edu/guofei/sec_conf_stat.htm), where it is listed.

## Add or correct a conference

All data lives in [`data.js`](data.js). Each conference looks like this:

```js
{
  id: "eurosp27", country: "Spain", start: "2027-07-05",
  short: "EuroS&P", rank: "A", tier: 2, year: 2027,  // rank: ICORE; tier: Gu's ranking (both optional)
  name: "IEEE European Symposium on Security and Privacy",
  topics: ["gen"],                // keys from TOPICS at the top of data.js
  region: "Europe",               // Asia, Europe, Americas, Africa, Oceania or TBA
  place: "Madrid, Spain", dates: "5–9 Jul 2027",
  url: "https://eurosp2027.ieee-security.org/cfp.html",
  deadlines: [
    { label: "Abstract registration (mandatory)", date: "2026-11-25", status: "announced" },
    { label: "Papers", date: "2026-12-02", status: "announced",
      note: "Optional note shown in the details" }
  ]
}
```

Deadline fields: `date` (YYYY-MM-DD), optional `time` (HH:MM, default 23:59), optional `tz` (`AoE` by default, or `UTC`, or an IANA zone like `Europe/London`), `status`, and an optional `note`.

To contribute:

1. **Open an issue** using the "Suggest a conference" template, with a link to the call for papers, or
2. **Send a pull request** editing `data.js`. Please link the source in the PR description.

## Running locally

It's a static site with no build step. Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server
```

## Credits

- Built by [Sumegh P](https://github.com/sumeghp)
- [OpenDyslexic](https://opendyslexic.org/) font by Abbie Gonzalez, used under the SIL Open Font License
- Fonts: Bricolage Grotesque and Instrument Sans via Google Fonts

If this saves you a missed deadline, you can [buy me a coffee](https://buymeacoffee.com/sumeghp).

## Licence

Code: MIT (see [LICENSE](LICENSE)). Conference information is collected from public calls for papers.
