# Licensing, funding and going public: a plain-language guide

This guide helps the owner make the decisions that block GG-015. It is general information, not legal advice. For anything high-stakes, ask a lawyer.

## 1. What a license is

By default, anything you create is "all rights reserved". Nobody may copy, change or reuse it without your permission. A license is a public statement of the permissions you give everyone in advance. Without a license file, a public repository is visible, but nobody is legally allowed to use it.

Two things to know:
- **Open licenses cannot be taken back for copies already released.** If you publish under MIT and later change your mind, anyone who already has the files keeps their rights. You can use a different license for future versions.
- **You can only license what you own.** Check this before choosing (see section 6).

GlassGlyph has two kinds of content, and each can have its own license:
- **Code:** the TypeScript, the Angular and React adapters, the CLI and the catalog site.
- **Artwork:** the 50 SVG glyphs, plus the 29 extension drafts.

## 2. Code license options

| License | In one sentence | Who uses it |
|---|---|---|
| **MIT** | Do almost anything, including commercial use, as long as you keep my copyright notice. No warranty. | Tabler, Iconoir, Heroicons, most of the JavaScript world |
| **ISC** | Same idea as MIT with shorter wording. | Lucide |
| **Apache-2.0** | Like MIT, plus an explicit patent grant, and it asks people to state their changes. Longer text. | Larger company-backed projects |
| **GPL / AGPL** | Anyone who distributes a modified version must also release it under the same license. | Rarely used for UI libraries, because it scares off companies |
| **Proprietary (no open license)** | Others may look but not use. | Not compatible with a public library you want people to install |

**Recommendation for code: MIT.** It is the norm for icon libraries, it is short, and companies accept it without a review.

## 3. Artwork license options

Software licenses were written for code. Artwork often uses Creative Commons (CC) licenses.

| License | What it allows | Trade-off |
|---|---|---|
| **MIT** (same as the code) | Free use, including commercial, with the notice kept | One license for the whole repo, which keeps things simple. Nobody must credit you visibly, only keep the notice in the files. |
| **CC BY 4.0** | Free use, including commercial, but users must **give visible credit** to you | You get attribution. Some users find the credit requirement annoying. |
| **CC BY-SA 4.0** | Like CC BY, but changed versions must use the same license | Stronger sharing rule. Some companies avoid it. |
| **CC BY-NC 4.0** | Free use, but **not commercial** | Not "open source". Most companies could not use it, which defeats the purpose of a library for glazing software. |
| **CC0** | You give up all rights. No credit needed. | Maximum freedom, no attribution at all. |
| **Proprietary / paid** | You decide each use | This is the Tabler and undraw model for premium parts. It is not compatible with a free public library. |

**Recommendation for artwork: MIT, or CC BY 4.0 if you want visible credit.** Do not use "NonCommercial" options if you want companies to build with this.

A simple, common setup is:
- Code: **MIT**
- Artwork: **MIT** (one `LICENSE` file), or **CC BY 4.0** (a separate `LICENSE-ARTWORK` file)

A third option is to keep the artwork's license stricter than the code's, for example keeping a premium pack closed later. If that matters to you, say so before choosing, because it changes the split.

## 4. Funding handles

A funding handle is your account name on a donation platform. GitHub reads `.github/FUNDING.yml` and shows a **Sponsor** button on the repository. Example file:

```yaml
github: your-github-username
open_collective: your-collective-slug
ko_fi: your-kofi-name
custom: ["https://your-own-link.example"]
```

The agent will never invent a handle, so you must create the account first.

| Platform | How it works | Things to check |
|---|---|---|
| **GitHub Sponsors** | Monthly or one-time sponsors, shown directly on your repo and profile | You must be in a supported region and set up payouts. Check your country on GitHub's "supported regions" page. GitHub takes no fee on personal sponsorships at the time of writing. |
| **Open Collective** | Transparent budget page. You need a "fiscal host" (an organization that holds the money legally), for example the Open Source Collective | The host takes a percentage. Open source projects usually need an open license first, so decide the license before applying. |
| **Ko-fi** | One-time "buy me a coffee" donations and memberships | Simple setup, usually pays out through PayPal or Stripe. Check availability for your country. |
| **Buy Me a Coffee** | Same idea as Ko-fi | Takes a small percentage. |
| **Liberapay** | Recurring donations for open source and non-profits | Smaller audience. |
| **PayPal.me or a bank link** | A direct payment link | Easiest to start, but no recurring tiers or sponsor display. |

Fees and country support change, so verify them on each platform's own page before choosing. A practical start is **GitHub Sponsors if your country is supported, plus one simple backup such as Ko-fi**. You can list several handles in `FUNDING.yml`.

Tell me which handles you have, and GG-015 and GG-016 will use exactly those. If you have none yet, GG-016 can ship a Sponsor page without a donate button and add it later.

## 5. Making the repository public

Switching to public is a manual step that only you take, in GitHub under **Settings > General > Danger Zone > Change visibility**. Do it last. Before that:

1. **Pick the licenses** (sections 2 and 3). Tell the agent, so GG-015 can add the files and update all 50 glyphs' `license` field.
2. **Audit the history.** Making a repo public exposes every past commit, not just the latest. GG-015 includes a scan for secrets, personal data and any third-party material. Delete or rewrite anything sensitive before going public, because forks and caches keep copies.
3. **Decide the name.** The repo is currently `Earsongchay/glass-glyph`. Renaming later redirects old links, but npm package names are separate and still unchecked. `@glassglyph` needs a free npm scope, and you must own it.
4. **Decide the 29 extension glyphs.** They were made for GlassFlow. Decide whether to publish them or keep them out of the public repo. This is GG-017.
5. **Turn on safety settings** after going public: secret scanning, Dependabot alerts, private vulnerability reporting, and branch protection on `main`.
6. **Hosting:** GitHub Pages is available for public repositories on a free account, which resolves the earlier hosting question. Confirm the Pages source is set to GitHub Actions.

## 6. One check before you choose: who owns the work

Your account uses a company email address. If any of this project was built during paid work hours, with company equipment, or as part of your job, your employer's policy or contract may give the company some rights over it. Releasing it under an open license could then require their permission. Check your employment agreement or ask your employer if there is any doubt. If the work was entirely your own, on your own time and equipment, this does not apply.

Also confirm that the glyphs are your own original drawings. The provenance fields say `original-vector`, and the pipeline rule is no tracing, but the license can only cover work you made.

## 7. What to send back

A short message such as:

- Code license: MIT
- Artwork license: MIT (or CC BY 4.0)
- Funding: GitHub Sponsors `<username>`, Ko-fi `<name>` (or none yet)
- Repo name: keep `glass-glyph`
- Extension glyphs: keep out of V1 (or include)
- I own this work and can license it publicly: yes

With those, I can complete GG-015.
