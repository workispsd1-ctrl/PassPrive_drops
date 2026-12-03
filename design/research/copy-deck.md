# PassPrivé soft-launch page: research and copy deck

Paste-ready copy for the pre-launch "Drops" landing page, plus the conversion research behind the choices.

**How to read this deck**

- **PICK** marks the recommended option. Everything else is an alternate.
- `[CAPS IN BRACKETS]` is a fact nobody has given us yet. Do not ship a bracket.
- `[POLICY NEEDED]`, `[LEGAL CHECK]`, `[CONFIRM]`, `[CLAIM CHECK]` need a decision from the client, listed together in section 14.
- Sentence case everywhere. Amounts as `MUR 4,000`. `PassPrivé` and `Privé Credits` always with the accent. `1 credit = MUR 1`.
- A " / " inside a headline is the line break.

**Vocabulary (keep it consistent on every screen)**

| Word | Means | Never call it |
|---|---|---|
| Privé Drops, Drop 01 | The pre-launch deal programme and each numbered deal | offer, promo, campaign |
| lands / live / gone | A drop's three states | launches, expires |
| early member | Anyone who redeemed a drop with a verified number (free) | subscriber, waitlister |
| founding member | Someone who bought a membership in the pre-sale | VIP, premium user |
| your code / mocktail code | The deal code shown at the restaurant | voucher, coupon, OTP |
| 6-digit code | The SMS verification code | promo code, PIN |
| deal reveals | The in-app monthly allowance (10 / 50 / unlimited) | unlocks |

---

## 0. What the research says, and what the page does about it

Evidence grade: **A** = primary research, regulator or first-hand account. **B** = large benchmark, correlational or reported secondhand. **C** = practitioner or vendor advice.

| # | Finding | Grade | What we do with it | Source |
|---|---|---|---|---|
| 1 | Visitors decide in the first 10 seconds whether to stay; the value proposition has to be legible in that window. | A | Hero = 8 plain words + one line. The tile says the deal in 5 words. | https://www.nngroup.com/articles/how-long-do-users-stay-on-web-pages/ |
| 2 | Pages written at a 5th to 7th grade reading level converted at 11.1% vs 5.3% for professional-level copy (Unbounce 2024 benchmark; correlational). | B | Short words, short sentences, no jargon. "Redeem", "code", "plate", "free". | https://unbounce.com/conversion-benchmark-report/ |
| 3 | One CTA: 13.5% average conversion; two: 11.9%; three or more: 10.5% (Unbounce, 18,639 pages, reported secondhand; correlational). A VWO test that cut choices on a landing page lifted revenue 19%. Counter-example: a second CTA helped on a B2B homepage. | B | One primary action for the whole page: **Redeem deal**. The membership pre-sale is offered after the code is revealed and in fold 2, never beside the hero CTA. | https://foundrycro.com/blog/cta-button-conversion-rate-benchmarks-2026/ · https://vwo.com/blog/reducing-choices-landing-page-increased-revenue-19/ · https://tinuiti.com/blog/marketing/multiple-cta-conversion-rate/ |
| 4 | Scarcity works through loss aversion, but "the most significant risk with using scarcity is decreased trust and credibility"; use it "in moderation and with true information". | A | Only real limits: actual code count, actual end date. No resetting timers, no invented "12 people are looking". | https://www.nngroup.com/articles/scarcity-principle-ux/ |
| 5 | A crawl of about 11K shopping sites found 157 deceptive countdown timers on 140 sites (timers that reset or whose offer stayed valid after zero). | A | If a countdown is shown it must count to the real `[END_DATE]` and the drop must really close. | https://webtransparency.cs.princeton.edu/dark-patterns |
| 6 | Monzo: a visible queue position plus "invite a friend to move up", then Golden Tickets, drove roughly 40% of 2017 sign-ups at no cost. Harry's: nearly 100,000 emails in one pre-launch week, 77% via referrals, on a two-page site. Robinhood: about 1M waitlist with a position counter (secondary sources only). | A / A / B | Success screen gives a real early-member number and a WhatsApp share. Each friend needs their own code, so sharing creates sign-ups. | https://tomblomfield.com/post/691384431502557184/monzo-growth · https://tim.blog/2014/07/21/harrys-prelaunch/ · https://viral-loops.com/blog/how-robinhood-got-1-million-users/ |
| 7 | Superhuman kept a six-figure waitlist for years (reported figures vary from 180,000 to 275,000) while onboarding every new user on a live 30-minute call. The founder says it was not staged scarcity; commentators disagree on whether the limit was needed. | C | A cap is believed when people can see the reason for it. Ours is visible: a restaurant can only pour so many free mocktails. Say the number. | https://uxplanet.org/how-superhuman-grows-8dba0016d419 · https://valueaddvc.com/blog/how-to-build-a-waitlist-that-creates-real-demand |
| 8 | Drop mechanics: Supreme releases on a fixed weekly day; Nothing Phone (1) sold a pre-order pass whose deposit came off the final price, and at least one reviewer could not complete the pass purchase on the retailer's page; Zomato Gold sold limited memberships weekly, then went invite-only, with "1+1 on food". When usage limits were added later, members complained publicly that they had been cheated. | B | Number the drops, announce the next date, state every limit before sign-up, and make the flow bullet-proof. "Pay now, get it back as credits" follows the Nothing deposit logic. | https://omr.com/en/daily/supreme-drop-strategy/ · https://www.androidcentral.com/phones/nothing-phone-1-is-now-up-for-pre-order-but-theres-a-catch · https://www.techradar.com/news/zomato-gold-will-become-invite-only-starting-april-28 · https://www.businesstoday.in/current/corporate/zomato-gold-users-say-they-ve-been-cheated-user-limit-restricted/story/282497.html |
| 9 | Dining-deal apps explain themselves in three steps (Too Good To Go: find, reserve, collect and show the app at the counter). EatClub applies the saving at the venue with nothing to print. The Entertainer states group limits in its rules of use. | B | "How it works" is three steps of at most four words. Limits sit on the tile, not only in the terms. | https://www.toogoodtogo.com/en-gb/how-does-the-app-work · https://www.pointhacks.com.au/eatclub-how-it-works/ · https://apps.apple.com/us/app/the-entertainer/id702813714 |
| 10 | 14% of online shoppers are reluctant to give a phone number; unexplained phone fields cause false numbers and abandonment. Fix: say why you need it and what you will do with it. | A | One line under the field says exactly why: to text the code, one code per number. | https://baymard.com/blog/explain-phone-number-field |
| 11 | OTP: switching between browser and SMS app raises drop-off. Use one input, `inputmode="numeric"`, `autocomplete="one-time-code"`, and end the SMS with `@domain #code` (message 140 characters or fewer) so the phone can offer the code. | A | Single 6-digit field, auto-submit, resend timer, "change number". SMS template in section 4 follows the format. | https://web.dev/articles/sms-otp-form |
| 12 | Decoy and anchoring effects are real in the lab (Huber, Payne and Puto, 1982), but the popular conversion numbers are anecdotes. UK regulators (used here as a benchmark; check Mauritian consumer law) require a "was" price to be a genuine, established price. | A (rule) / C (uplift) | Show was/now side by side, lead each card with the credits-back line. The "was" prices must be the real launch prices: see P1 in section 14. | https://www.qut.edu.au/insights/business/the-decoy-effect-how-you-are-influenced-to-choose-without-really-knowing-it · https://www.asa.org.uk/advice-online/promotional-savings-claims.html |
| 13 | Founding-member pages: name the thing in the button ("Reserve your founding member spot" rather than "Get started"), and use a real pricing window. Advice, not test data. | C | Card buttons carry tier and price. Founding price has one stated end. | https://framerwebsites.com/blog/product-launch-landing-page |
| 14 | Mobile: more than half of mobile visits are abandoned when a page takes over 3 seconds to load (Google, 2016 data). StatCounter shows mobile ahead of desktop in Mauritius in most 2026 months (about 54% to 59%), with noisy months. | A / B | Write for a 390 px screen first: 8-word headline, 3-word buttons. The first impression is the WhatsApp link preview, so og tags are part of the hero (section 12). | https://blog.google/products/admanager/the-need-for-mobile-speed/ · https://gs.statcounter.com/platform-market-share/desktop-mobile/mauritius |
| 15 | Mauritius Data Protection Act 2017: consent must be "freely given, specific, informed and unambiguous" (s.2); the controller must prove it and it can be withdrawn (s.24); tying a service to consent that is not needed for it weakens the consent (s.24(3)); under-16s need a parent's consent (s.30); the right to object to direct marketing must be "explicitly brought to the attention" of the person (s.40). | A | Unticked box, plain words, launch contact named, opt-out stated at the point of consent. Wider marketing is a second, optional box. | https://afrinic.net/assets/pdf/misc/DPA_2017_updated.pdf |
| 16 | Mauritian mobile numbers are 8 digits; since the ICTA migration of 1 September 2013 they start with 5. The 2025 numbering plan also lists 70 to 72 ranges for tourist and non-citizen SIMs. | A | Field mask `5XXX XXXX`, fixed `+230` prefix, error message says the rule. Validation should not reject 7-prefix numbers: see X6. | https://www.icta.mu/documents/2021/11/faq_8Digit_en.pdf · https://lab.icta.mu/documents/2025/05/numbering_plan.pdf |

**Not found:** an independent, published drop-off rate for SMS OTP at sign-up. Vendor figures exist; none are quoted here. Measure it in our own funnel (number entered, OTP sent, OTP verified, code revealed, code validated at the restaurant).

**Mobile notes that shaped the copy**

- Most links will be opened inside WhatsApp, Instagram or Facebook's in-app browser. The 6-digit SMS arrives in another app, so the OTP step must survive the visitor leaving and coming back, and the deal code is also sent by SMS as a safety net.
- On a phone the tile is the hero. Keep the teaser above it to eyebrow, headline and one line so the Redeem button is within one short scroll.
- Button labels are three words or fewer so they never wrap at 390 px.

---

## 1. Naming

### Programme name: 8 options

| # | Name | On the page | Why | Watch out |
|---|---|---|---|---|
| 1 | **Privé Drops** (**PICK**) | "Drop 01 · live now" | Keeps the client's word and adds the brand's own, so it is ownable and searchable. Numbers make it a series and a reason to come back. | "Drop" is streetwear slang; gloss it once: "one deal at a time". |
| 2 | The Drop | "This week's drop" | Singular, ritual, short. | Generic; nothing to own. |
| 3 | Privé Reveals | "Reveal 01" | Matches the app's "deal reveals", so the word carries over at launch. | Lower energy; clashes with the monthly reveal allowance. |
| 4 | Privé Unwrapped | "Drop 01, unwrapped" | Christmas in one word. | Dead on 26 December. Use as a seasonal verb, not the name. |
| 5 | First Dibs | "First dibs: CocoChill" | Says early members get first pick. | Idiom may not travel for French- and Kreol-first readers. |
| 6 | Privé Firsts | "First no. 1" | Early access, plain. | Flat; numbering reads awkwardly. |
| 7 | The Early Table | "At the early table" | Warm, dining-led. | Boxes the brand into restaurants; retail and hotels follow. |
| 8 | Island Drops | "Island Drop 01" | Local pride. | Loses the brand; sounds like a travel deal. |

**Recommendation:** Privé Drops, numbered with two digits (Drop 01, Drop 02). A drop **lands**, is **live**, then is **gone**. At launch the bridge is one sentence: "In the app, drops become deal reveals."

### Christmas campaign line

| Use | Line |
|---|---|
| **PICK**, campaign | Christmas, one drop at a time. |
| Drop 01 tag (midsummer + mocktail) | Christmas, served cold. |
| Alternate | Christmas comes early for early members. |
| Alternate | Zwaye Nwel. The first round is on the house. |
| Ribbon above the nav | Zwaye Nwel · Drop 01 is live · early members only |

**Kreol Morisien, verified.** "Zwaye Nwel!" = Merry Christmas, "Bonn ane!" = Happy New Year, "Alavot!" = cheers, "Bonn apeti!" = enjoy your meal. Source: Arnaud Carpooran (author of the Diksioner Morisien), *Créole mauricien: guide de conversation*, Assimil, section "Souhaits", pp. 58-59: https://www.assimil.it/estratti/Assimil-9782700506617_estratto.pdf. Written without accents, as in the source. Use at most three touches on an English page (ribbon, code reveal, sign-off) and have a native speaker read the final page.

**Seasonal imagery cue for the designer:** Mauritians associate Christmas with flamboyant trees in red bloom, lychees and the beach, not snow (https://rove.me/to/mauritius/flamboyant-tree-blossom, https://www.audleytravel.com/us/mauritius/country-guides/a-seasonal-guide-to-mauritius). The copy never mentions snow, sleighs or "winter".

---

## 2. Hero (first fold, left)

**Eyebrow, above the headline (required positioning line)**

> The #1 everyday savings app of Mauritius

`[CLAIM CHECK]` Keep a basis on file for "#1". The corporate site already runs "#1 Savings App".

### Headlines: 10 options (max 8 words, 2 lines)

| # | Headline | Words |
|---|---|---|
| 1 | **The app lands soon. / The deals start now.** (**PICK**) | 8 |
| 2 | Skip the waitlist. / Sip a mocktail. (runner-up; use for og:title and ads) | 6 |
| 3 | Your first deal / is your membership. | 6 |
| 4 | Don't join a waitlist. / Redeem a deal. | 7 |
| 5 | Save every day. / Start with a mocktail. | 7 |
| 6 | Christmas comes early / for early members. | 6 |
| 7 | Everyday savings, / one drop at a time. | 7 |
| 8 | Mauritius, / your first drop is here. | 6 |
| 9 | Good deals drop / before the app does. | 7 |
| 10 | First the deals. / Then the app. | 6 |

**Why no. 1 wins:** it says what is coming and what to do today in eight plain words, and leaves the offer itself to the tile, so the two halves of the fold read as one message instead of two competing ones. "Now" carries the urgency honestly, with no timer needed.

### Sub-headlines: 5 options (max 22 words)

| # | Sub-headline | Words |
|---|---|---|
| a | **PassPrivé opens with Privé Drops: one deal at a time, for early members only. Redeem the first and you're in.** (**PICK**) | 20 |
| b | Deals, cashback and table bookings in one app, coming soon. Until then, one deal drops at a time. Start with the first. | 22 |
| c | No waitlist. Redeem Drop 01 with your mobile number and you're an early member, first in line for every drop after it. | 22 |
| d | Discover, book, pay and earn cashback in one app, launching [MONTH]. Early members get the deals first, one drop at a time. | 22 |
| e | Your mobile number is all it takes. Redeem the first drop today and you're a member before the app even opens. | 21 |

**"Coming with the app" strip (optional, under the sub-headline, icons + words):** Deals · Cashback · Table booking · Pay in app · Events

### Primary CTA

One primary button per screen, and it lives on the tile.

| Label | Note |
|---|---|
| **Redeem deal** (**PICK**) | The client's wording; the same verb the app will use. |
| Get my free mocktail | A/B challenger: first person, names the reward. One secondhand test reports first-person labels beating second-person; treat as a hypothesis. |
| Redeem Drop 01 | Use when more than one drop is on the page. |
| Get my code | Use inside the flow, not on the tile. |

- Left column: no second button. One quiet text link at most: **How it works**.
- Phone, sticky bar after the tile scrolls away: "Free mocktail at CocoChill" + **Redeem deal**.

### Proof / urgency line (real numbers only)

| When | Line |
|---|---|
| **PICK**, from day one | Drop 01 · [CODES_TOTAL] codes · ends [END_DATE] |
| When the live counter is wired | [CODES_LEFT] of [CODES_TOTAL] codes left |
| Once it is true and above [THRESHOLD] | [MEMBER_COUNT] early members so far |

Never round up, never seed. If the counter cannot be live, use the static line.

---

## 3. Deal tile (first fold, right)

Top to bottom:

| Element | Copy |
|---|---|
| Chips | Drop 01 · Live now |
| Photo alt text | A mocktail and a plate by the pool at CocoChill, Pointe aux Canonniers. |
| Blue strip, merchant label | **CocoChill** |
| Blue strip, descriptor | Restaurant · cocktail bar · pool |
| Blue strip, location | Pointe aux Canonniers, Grand Baie |
| Deal headline (huge) | see below |
| Supporting line | see below |
| Terms line | see below |
| Button | **Redeem deal** |
| Under the button | Mobile number only. No app needed yet. |

`[CONFIRM]` The client dictated "Cocochill Mauritius". The venue's own site (coco-chill.com) and Instagram write **CocoChill**, at Pointe aux Canonniers, closed on Tuesdays. Use the venue's spelling and logo once they approve.

**Deal headline options (very short, very large)**

| # | Headline | Words |
|---|---|---|
| 1 | **Free mocktail with every plate** (**PICK**) | 5 |
| 2 | A free mocktail. Every plate. | 5 |
| 3 | Order a plate. Mocktail's free. | 5 |
| 4 | Plate ordered. Mocktail free. | 4 |
| 5 | 1+1: your plate + a free mocktail | see note |

**Note on "1+1".** In dining memberships "1+1" means buy one, get the same thing free (Zomato Gold "1+1 on food", The Entertainer "buy one get one free"). A plate plus a mocktail is a different promise, and a guest who reads "1+1" may expect a second plate. Recommendation: lead with option 1; if the client wants "1+1" visible, make it a small badge next to the headline, and keep true 1+1 for the Black tier.

**Supporting line**

| # | Line |
|---|---|
| a | **Order any plate, show your code, and the mocktail is on the house.** (**PICK**) |
| b | For early members of the soft launch only. |
| c | One code per mobile number. [CODES_TOTAL] codes in this drop. |

**Terms microcopy**

- On the tile (one line): `Until [END_DATE] · dine-in · one code per number · Terms`
- In the terms sheet: `Valid [START_DATE] to [END_DATE] at CocoChill, [ADDRESS]. Dine-in only. One free mocktail [FROM THE MOCKTAIL MENU / MOCKTAIL NAME] with each [ELIGIBLE DISHES] ordered, up to [MAX_PER_TABLE] per table. One code per mobile number, one use. [CODES_TOTAL] codes available. Closed on Tuesdays [CONFIRM]. Cannot be combined with other offers [CONFIRM]. No cash alternative.`

**Tile states**

| State | Chip | Line | Button |
|---|---|---|---|
| Live | Live now | (as above) | Redeem deal |
| Running low (real count) | [CODES_LEFT] codes left | (as above) | Redeem deal |
| Visitor already has it | You have this one | Your code is saved to this number. | Show my code |
| Gone | All codes claimed | Drop 02 lands [DROP_02_DATE]. Early members hear first. | Tell me first |
| Ended | Drop 01 has ended | Drop 02 lands [DROP_02_DATE]. | Tell me first |
| Teaser tile | Drop 02 · lands [DROP_02_DATE] | Under wraps. Early members hear first. | (none) |

---

## 4. Redeem flow microcopy

Happens in place, inside the tile. The deal headline stays pinned on top through all three steps. Stepper, always visible:

> **1** Number · **2** Verify · **3** Your code

### Step 1: phone entry

| Element | Copy |
|---|---|
| Title | **Your number is your membership** (**PICK**) / First, your mobile number |
| Field label | Mobile number |
| Prefix (fixed) | +230 |
| Placeholder | 5XXX XXXX |
| Helper | We'll text a 6-digit code to check it's you. One mocktail code per number. |
| Checkbox 1, required, unticked | I agree to the [Terms] and [Privacy Notice], and PassPrivé may contact me on this number about my deal and the app launch. |
| Line under checkbox 1 | By SMS or WhatsApp [CHANNELS]. You can opt out any time. |
| Checkbox 2, optional, unticked | Also tell me about new drops and partner offers. |
| Button | **Verify my number** |
| Reassurance under the button | No spam. We don't sell your number. [CONFIRM] |

`[LEGAL CHECK]` Two boxes is the cautious reading of the Data Protection Act 2017 (s.24(3), s.40): the required box covers what an early member signed up for (the deal and the launch), the optional box covers wider marketing. Single-box fallback if counsel accepts it: "I agree to the [Terms] and [Privacy Notice], and PassPrivé may contact me on this number about my deals, new drops and the app launch. I can opt out any time."
`[POLICY NEEDED]` Minimum age. Under-16s need parental consent (s.30). If the answer is 16+ or 18+, start the box with "I'm [AGE] or over,".

Errors:

| Case | Copy |
|---|---|
| Empty or wrong format | Enter an 8-digit Mauritian mobile number, like 5XXX XXXX. |
| Box not ticked | Tick the box so we can text your code and tell you when the app is live. |
| SMS failed | We couldn't send the SMS. Check the number and try again. |
| Too many requests | Too many tries. Try again in [X] minutes. |

### Step 2: OTP

| Element | Copy |
|---|---|
| Title | Enter the 6-digit code |
| Sub | Sent by SMS to +230 5XXX XX[NN]. **Change number** |
| Button (auto-submits on the 6th digit) | **Reveal my code** |
| Checking | Checking… |
| Resend, waiting | Resend in 0:[SS] |
| Resend, ready | Didn't get it? **Resend code** |
| After resend | New code sent. |
| Other channel [IF BUILT] | Get it on WhatsApp instead |
| Error, wrong code | That code doesn't match. Check the SMS and try again. |
| Error, expired | That code has expired. Tap resend for a new one. |
| Error, locked | Too many wrong tries. Wait [X] minutes, then resend. |

### Step 3: success

| Element | Copy |
|---|---|
| Eyebrow | You're in · early member no. [MEMBER_NO] |
| Title | **Alavot. Here's your mocktail code.** (**PICK**; "Alavot" = cheers) / You're in. Here's your mocktail code. |
| Code | [PP-XXXX] |
| Copy control | Tap to copy → Copied |
| Validity | Valid until [END_DATE] at CocoChill, [ADDRESS]. One use. |
| Save hint 1 | We've texted it to you too. |
| Save hint 2 | Screenshot this so it's ready at the table. |
| Wallet [IF BUILT] | Add to Apple Wallet · Add to Google Wallet |
| Map link | Get directions |

How to use it, three steps:

| # | Step | Line |
|---|---|---|
| 1 | Go to CocoChill | [OPENING_HOURS]. Closed on Tuesdays [CONFIRM]. |
| 2 | Order any plate | Tell your server you have a PassPrivé code. |
| 3 | Show this code | They enter it. Your mocktail is free. |

Share prompt:

| Element | Copy |
|---|---|
| Title | Going with friends? |
| Line | Each of them needs their own code. |
| Button | **Share on WhatsApp** |
| Secondary | Copy link → Link copied |
| Pre-filled message | I just got a free mocktail code for CocoChill from PassPrivé. Early members only, limited codes. Get yours: [URL] |

Then, in this order:

| Element | Copy |
|---|---|
| Next drop | Drop 02 lands [DROP_02_DATE]. You'll hear first. |
| Bridge to the pre-sale | One more thing: founding memberships are 50% off, and what you pay comes back in Privé Credits. **See founding prices** |
| After the restaurant validates (if the screen is still open) | Validated. Enjoy. |

`[CONFIRM]` Show the member number only if it is the real sequence.

### Already redeemed

| Case | Copy |
|---|---|
| Title | You already have this one |
| Body | Your code for Drop 01 is [PP-XXXX]. Valid until [END_DATE]. |
| Buttons | **Show my code** · Text it to me again |
| Code already used | You used this code on [DATE] at CocoChill. Hope it was a good one. Drop 02 lands [DROP_02_DATE]. |

### Sold out

| Case | Copy |
|---|---|
| Title | Drop 01 is gone |
| Body | All [CODES_TOTAL] codes were claimed. Become an early member now and you'll hear about Drop 02 first. |
| Button | **Tell me first** |
| After verifying | You're in. We'll text you the moment Drop 02 lands. |
| Last code went mid-flow | The last code went while you were verifying. You're an early member now, so Drop 02 reaches you first. |
| Date passed | Drop 01 has ended. Drop 02 lands [DROP_02_DATE]. |

### The SMS texts

Sender name: `PassPrive` (sender names allow 11 characters and no accents). Plain characters only: no emoji, curly quotes or long dashes, which shorten the SMS limit to 70 characters.

1. **Verification** (must stay at 140 characters or fewer; the last line lets the phone offer the code):

```
Your PassPrivé code is 123456. Valid for [N] min. Never share it.

@[DOMAIN] #123456
```

2. **Deal code** (sent as soon as the code is revealed):

```
PassPrivé Drop 01: your code is [PP-XXXX]. Free mocktail with every plate at CocoChill until [DD MMM]. Show it to your server. Terms: [SHORT_URL]
```

3. **Next drop** (only to people who ticked for it):

```
PassPrivé: Drop 02 has landed. [DEAL IN 5 WORDS] at [MERCHANT]. Limited codes: [SHORT_URL] Opt out: [OPT_OUT_URL]
```

4. **App launch:**

```
PassPrivé is live. Get the app: [SHORT_URL] Your early member perks are inside. Opt out: [OPT_OUT_URL]
```

`[CONFIRM]` Opt-out method. A named sender cannot receive replies, so "Reply STOP" only works on a numeric sender or short code. Otherwise use an opt-out link, as drafted.

### Merchant side (dashboard validation)

| Element | Copy |
|---|---|
| Title | Validate a code |
| Field label / placeholder | Customer code / PP-XXXX |
| Button | **Validate** |
| Valid | Valid. Drop 01: one free mocktail per plate. Marked as used at [TIME]. |
| Already used | Already used on [DATE] at [TIME]. |
| Not found | No such code. Check the letters and try again. |
| Expired | This code expired on [END_DATE]. |

---

## 5. How it works (3 steps)

Section title: **Three steps to a free mocktail** (**PICK**) / How a drop works

| # | Step (max 4 words) | One short line |
|---|---|---|
| 1 | **Redeem the drop** | Enter your mobile number. That's your sign-up. |
| 2 | **Get your code** | Confirm by SMS. It appears on screen. |
| 3 | **Show it, sip it** | Your server enters it. Mocktail's free. |

Plainer alternate: Tap redeem · Verify your number · Show your code

---

## 6. Membership pre-sale (second fold)

**Eyebrow:** Founding membership · pre-sale

**Section headline options**

| # | Headline |
|---|---|
| 1 | **50% off. 100% back in Privé Credits.** (**PICK**) |
| 2 | Pay half now. Get it back in credits. |
| 3 | Founding members pay half. Then get it back. |
| 4 | Pay MUR 4,000. Get MUR 4,000 back. |
| 5 | Half price for the first ones in. |

**Sub-line:** Founding members pay half the yearly price. Whatever you pay today comes back as Privé Credits when the app launches. 1 credit = MUR 1.

**Founding price window (pick the one that is true):** Founding prices end [PRESALE_END_DATE] / when the app launches / after the first [N] founding members.

### Tier cards

| | **Privé Starter** | **Privé Plus** | **Privé Black** |
|---|---|---|---|
| Promise | The easy way in. | For the weekly regular. | Everything, and first in line. |
| Was | [CONFIRM] | MUR 8,000 | MUR 14,000 |
| Now | **MUR 100** [ONE-OFF OR PER YEAR] | **MUR 4,000**/yr | **MUR 7,000**/yr |
| Tag | Founding price | Founding price · 50% off | Founding price · 50% off |
| First line (bold) | Pay MUR 100 today, get 100 Privé Credits back | Pay MUR 4,000 today, get 4,000 Privé Credits back | Pay MUR 7,000 today, get 7,000 Privé Credits back |
| Benefits | 10 deal reveals a month | 50 deal reveals a month | Unlimited deal reveals |
| | 0.5% cashback in Privé Credits [CONFIRM] | 1.5% cashback in Privé Credits [CONFIRM] | 3% cashback in Privé Credits [CONFIRM] |
| | Every Privé Drop before launch | Every Privé Drop before launch | Every Privé Drop before launch |
| | | | Members-only curated events |
| | | | Bottomless mocktails at selected restaurants |
| | | | 1+1 offers: buy one, get one |
| | | | Priority support |
| Button | **Get Starter · MUR 100** | **Get Plus · MUR 4,000** | **Get Black · MUR 7,000** |

- **Label on everything that needs the app:** Coming soon with the app
- **Highlighted card label** (one card only): "Most perks" on Black, or "Our pick" on the tier the business wants to sell. Not "Most popular": there is no data yet.
- **Section button, if one is needed above the cards:** Become a founding member
- **If no money is taken yet:** Reserve my founding price
- **Payment line:** Pay with [PAYMENT_METHODS]. Receipt by SMS.
- **After payment:** Welcome, founding member. Your [AMOUNT] Privé Credits arrive on launch day.

### Honest reassurance line `[POLICY NEEDED]`

Draft, to be confirmed word for word before it goes live:

> Your 12 months start the day the app launches, not today. If the app isn't live by [DATE], we refund every rupee.

Second line, once decided:

> Privé Credits arrive on launch day and [never expire / are valid for [N] months]. Spend them at any PassPrivé partner.

The client must decide: refund trigger date and method; when credits are issued; whether credits expire (the corporate site mentions a 14-day window for some credits) and where they can be spent; the renewal price after year one and whether it renews automatically. If it does renew, say so on the card: "Renews at the regular price after 12 months unless you cancel."

---

## 7. App showcase (third fold)

**Section headline**

| # | Headline |
|---|---|
| 1 | **And that's just the first drop.** (**PICK**) |
| 2 | One app. All of this. |
| 3 | What lands with the app |

**Kicker (existing brand line from the corporate site footer):** Discover · Book · Pay · Repeat

**Captions (max 5 words each)**

| Screen | Caption | Words |
|---|---|---|
| Receipts | Snap a receipt, get cashback | 5 |
| Deals | Reveal deals near you | 4 |
| Pay | Pay the bill in app | 5 |
| Events | Events for members only | 4 |
| Booking | Book tables, skip the call | 5 |
| Floating chip | 1 credit = MUR 1 | |

`[CONFIRM]` The brief says cashback on receipts "anywhere"; the app capture says "Upload any receipt from outlets on the app". The caption above is true either way. Do not write "any receipt" or "anywhere" until this is settled.

**Fold-closing link:** Early members get it first. **Redeem Drop 01**

---

## 8. Partners teaser (fourth fold)

| # | Headline |
|---|---|
| 1 | **Squint. You know a few of these.** (**PICK**) |
| 2 | Can you guess who's joining? |
| 3 | Big names, still under wraps. |
| 4 | Recognise anyone? |
| 5 | Under wraps until launch day. |

**Sub-line:** Our corporate partners, revealed when the app launches. Early members find out first.

`[LEGAL CHECK]` Blur only logos of partners who have signed and agreed to be teased. A recognisable blurred logo is still a use of the mark.

---

## 9. Merchant close

| Element | Copy |
|---|---|
| Headline | **Want to be the next drop?** (**PICK**) / Got a restaurant, shop or venue? |
| One line | Tell us about your business and we'll call you within [SLA]. No fee to ask, no tech needed on your side. [CONFIRM] |
| Button | **I'm interested** / Request a call back |
| Field 1 | Business name |
| Field 2 | Your name |
| Field 3 | Mobile number (+230) |
| Field 4, select | Type of business: Restaurant or café · Bar · Shop · Hotel or spa · Activity or experience · Other |
| Field 5 | Town or area |
| Field 6 | Instagram or website (optional) |
| Consent line | We'll use these details only to contact you about partnering with PassPrivé. [Privacy Notice] |
| Success | Thanks, [FIRST_NAME]. We'll call you within [SLA]. |
| Error | Something went wrong on our side. Try again, or call [PHONE]. |
| Under the form | Prefer to talk? Call +230 5500 8521 [CONFIRM: number from the corporate site footer] |

---

## 10. Large-type statement (scroll reveal)

| # | Statement |
|---|---|
| A | **Mauritius goes out. / PassPrivé pays you back.** (**PICK**) |
| B | Go out more. / Pay less. / Get some back. |
| C | Every plate, / every bill, / a little back. |
| D | Eat. Shop. Stay. Play. / Save on all of it. |

A works word by word in a scroll reveal: the place, the habit, then the benefit lands on the last two words.

---

## 11. FAQ

1. **What is PassPrivé?**
   Mauritius' everyday savings app. Find outlets, book tables, pay your bill in the app, redeem deals and earn cashback as Privé Credits (1 credit = MUR 1). The app launches [LAUNCH_WINDOW].

2. **What is a Privé Drop?**
   A deal released to early members before the app launches, one at a time. Each drop has a set number of codes ([CODES_TOTAL] for Drop 01) and an end date. When the codes are gone, so is the drop.

3. **How do I use my code at CocoChill?**
   Order [ELIGIBLE DISHES], show your code, and your server enters it. One free mocktail per plate, up to [MAX_PER_TABLE] per table. Dine-in only, until [END_DATE]. One code per mobile number, one use.

4. **Why do you need my mobile number?**
   It is your membership, and it keeps the drop to one code per person. We use it to send your code and to tell you when the app is live. You can opt out any time. [CONFIRM: "We never share it with merchants."]

5. **How does founding membership work?**
   You pay the founding price today: MUR 100, MUR 4,000 or MUR 7,000. The same amount comes back as Privé Credits when the app launches, and your 12 months start that day. [POLICY NEEDED: credit expiry, renewal price]

6. **What if the app launches late?**
   [POLICY NEEDED] Draft: If the app isn't live by [DATE], you can ask for a full refund of your founding membership, paid back the way you paid. You stay an early member and keep your drops.

---

## 12. SEO and social

| Tag | Copy | Length |
|---|---|---|
| `<title>` | PassPrivé Drops: early member deals in Mauritius | 48 |
| Meta description | Mauritius' everyday savings app is almost here. Redeem Drop 01, a free mocktail with every plate at CocoChill, and become an early member. | 138 |
| og:title | Skip the waitlist. Sip a mocktail. | 34 |
| og:description | Free mocktail with every plate at CocoChill. Early members only. Redeem with your mobile number. | 96 |
| og:image (1200 × 630), text on the image | Free mocktail with every plate · Drop 01 · CocoChill | |
| og:image:alt | A mocktail and a plate at CocoChill, with the words "Free mocktail with every plate". | |
| twitter:card | summary_large_image (same title, description, image) | |

- Alternate `<title>` with the positioning line `[CLAIM CHECK]`: PassPrivé | The #1 everyday savings app of Mauritius
- The og tags are the real first fold: most visitors meet the page as a WhatsApp, Instagram or Facebook link preview. Swap the og:image and og:title for each new drop.
- Indexing: decide whether a time-limited drop page should be indexed at all; if the URL is reused per drop, keep `<title>` generic as above.

---

## 13. Page furniture

| Element | Copy |
|---|---|
| Nav links | Drops · Membership · The app · For merchants |
| Nav button | Redeem deal |
| Fold 2 jump link in the hero (optional, quiet) | Founding memberships, 50% off |
| Footer line | Zwaye Nwel from all of us at PassPrivé. |
| Footer legal | Terms · Privacy Notice · Drop terms · © 2026 PassPrivé |
| Footer brand line (from the corporate site) | Discover · Book · Pay · Repeat |

---

## 14. Decisions the client owes us

**Pricing and policy**

- **P1. "Was" prices.** The brief says Plus was MUR 8,000 and Black was MUR 14,000. The app captures and the corporate site show MUR 6,000 and MUR 9,000 struck through, with the same MUR 4,000 and MUR 7,000 "now" prices. "50% off" is only honest if 8,000 and 14,000 are the real prices at launch. Fix the app and site, or change the claim.
- **P2. Starter.** Is MUR 100 one-off or yearly? Does it have a "was" price? Does redeeming a drop make someone a Starter member for free, or is Starter a paid step up from early member? The deck assumes: early member is free, Starter is paid.
- **P3. Credits back.** When issued, expiry, where spendable, refundable or not.
- **P4. Late launch.** Refund trigger date and method; when the 12 months start; renewal price and auto-renewal.
- **P5. Cashback rates** 0.5% / 1.5% / 3% are taken from the app tiers; confirm they apply to founding members.

**Drop 01 facts**

- **D1.** Venue name spelling and logo approval (CocoChill), address, opening hours, closed day.
- **D2.** Start date, end date, number of codes, which dishes count as a "plate", which mocktails, limit per table, dine-in only, combinable or not.
- **D3.** "1+1" wording: badge, or drop it for this deal.
- **D4.** Date and merchant of Drop 02, or at least the day of the week drops land.

**Legal and data**

- **L1.** "#1 everyday savings app of Mauritius": basis for the claim.
- **L2.** Consent wording, one box or two; minimum age; channels (SMS, WhatsApp); opt-out method.
- **L3.** Whether the merchant ever sees the customer's number.
- **L4.** Sign-off from each corporate partner before a blurred logo is shown.
- **L5.** Terms, Privacy Notice and Drop terms pages must exist before the first SMS is sent.

**Product**

- **X1.** App launch window for the hero and FAQ.
- **X2.** Is payment taken on this page, and by which methods?
- **X3.** Are wallet passes and WhatsApp OTP in scope?
- **X4.** Receipts cashback: any receipt anywhere, or only outlets on the app?
- **X5.** Merchant call-back promise and phone number.
- **X6.** Which numbers can redeem: local 5-prefix only, or also 7-prefix SIMs sold to tourists and non-citizens, or foreign numbers? The corporate site addresses expats and tourists too.
