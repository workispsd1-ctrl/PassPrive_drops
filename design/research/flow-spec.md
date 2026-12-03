# PassPrivé soft launch: UX flow spec and Mauritius constraints

Researched and written 26 Nov 2026. Scope: the four interactive flows on the landing page (deal redemption, merchant validation, membership presale, merchant interest), plus guardrails and analytics.

Reading rules for this document:

- **[PLACEHOLDER]** = the client has not confirmed it. Draw it as visibly swappable text; never invent a value.
- **[COUNSEL]** = a legal point the client's lawyer should confirm. Nothing here is legal advice; it flags what was found and how sure the finding is.
- Confidence tags: **(primary)** = read in the Act, regulation or regulator document itself; **(secondary)** = law-firm note, news report or vendor guide; **(not found)** = searched, nothing located, which is not proof that no rule exists.
- Canvas note: the design canvas forbids `position:fixed`. On desktop the flow runs **in place inside the deal tile column** (the tile body swaps to the step panel, the photo shrinks to a header strip). On mobile it is a **bottom sheet** drawn as `position:absolute` inside the hero section. Same steps, same copy.

---

## 0. Research findings that shape the design

### 0.1 Ten things the designer must respect

| # | Constraint | Design consequence |
|---|---|---|
| 1 | Mauritius mobile numbers are `+230` plus **8 digits starting with 5** (tourist SIMs 70 to 72). Landlines have 7 digits. | Fixed `+230` chip, one 8-digit field formatted `5XXX XXXX`, landline-specific error. |
| 2 | Consent must be a **clear affirmative action**, specific and informed; the controller must be able to **prove** it; the right to object to direct marketing must be **explicitly brought to the person's attention**. | Checkbox is never pre-ticked; the text names PassPrivé, the channels and the purposes; "opt out anytime" sits in the checkbox line itself. |
| 3 | At the moment of collection the person must be told a fixed list of things (who, why, recipients, voluntary or not, retention, rights, complaint route, transfers abroad). | A one-tap "How we use your number" expander under the checkbox, plus a full Privacy Notice link. |
| 4 | A promo **code** is a "coupon" under the 2025 coupon regulations: terms, restrictions and **expiry date must be clearly shown**; a valid coupon cannot be refused; bait advertising is banned. | The code screen always shows the expiry date and the restrictions; counters are real; a code already issued stays valid after "sold out". |
| 5 | Advertising, promoting or offering **free or discounted alcoholic drinks (over 0.5% ABV)** is prohibited, including brand logos and imagery. | The deal is a mocktail and says so. No alcohol cues in any image or copy on the page. |
| 6 | Advertised prices must be VAT inclusive and say so (if the seller is VAT registered). | "VAT inclusive" micro-label next to every membership price **[PLACEHOLDER: VAT status]**. |
| 7 | Misleading price indications and misleading promotion are offences. The app captures show Black struck from **9,000** and Plus from **6,000**, while the brief says 14,000 and 8,000. | "Was" prices are **[PLACEHOLDER]** until the client confirms the genuine regular price in writing. |
| 8 | Two-way SMS is reported as not supported in Mauritius through international aggregators. | No "Reply STOP". Every marketing SMS carries an opt-out link; WhatsApp messages carry a stop button. |
| 9 | Letter names differ between English, French and Creole speakers (E/I, G/J). | The variable part of the promo code is **digits only**. |
| 10 | No statutory cooling-off right for online purchases was found; refund terms are therefore whatever the seller states. | Refund and "if launch slips" terms must be on the order summary before payment. |

### 0.2 Mobile numbers and SMS

- **Format (primary).** Since 1 Sep 2013 all mobile numbers are 8 digits with a leading 5; fixed lines stayed at 7 digits. ICTA FAQ: https://www.icta.mu/documents/2021/11/faq_8Digit_en.pdf
- **Current numbering plan (primary, PDF dated 13 May 2025).** Leading digit 5: 8 digits, "Mobile / Fixed-Mobile Converged". Leading digit 7: 8 digits, **70 to 72 = mobile numbers for tourists and non-citizen residents**, 73 to 79 = machine-to-machine. Leading 2, 4, 6 (and 814, 83x for Agalega and Rodrigues): 7-digit fixed lines. No trunk prefix. https://www.icta.mu/documents/2025/05/numbering_plan.pdf
- **Validation library (primary, Google libphonenumber metadata for MU).** Display format is 4+4 (`5251 2345`). Valid mobile ranges are narrower than "any 5": 52(5-9), 54, 55, 57, 58, 59(0-8), 70(0-7), 73(0,1,3). A few 54xx blocks are classed as fixed wireless. https://github.com/google/libphonenumber/blob/master/resources/PhoneNumberMetadata.xml
- **Recommendation.** Client side: accept `^5\d{7}$` or `^7[0-2]\d{6}$` (lenient, instant). Server side: libphonenumber `isValidNumberForRegion(MU)` and let SMS delivery be the final test.
- **Number portability:** conflicting vendor claims (Twilio says not available). Do not infer the operator from the prefix; the UI does not need it.
- **SMS sender rules (secondary, vendors disagree).** Twilio: alphanumeric sender IDs supported without pre-registration, **two-way SMS not supported**, no domestic long codes or short codes through Twilio. ClickSend says alpha tags need pre-registration. Confirm with the chosen aggregator. https://www.twilio.com/en-us/guidelines/mu/sms
- **Sender ID.** Max 11 characters, ASCII: `PassPrive` (no accent) **[PLACEHOLDER: confirm with aggregator]**.
- **OTP conventions.** Nothing Mauritius-specific was found. Use the global ones: origin-bound last line `@domain #code` for browser autofill, `autocomplete="one-time-code"`, message under 140 characters (https://web.dev/articles/sms-otp-form). NIST SP 800-63B-4 section 3.1.3.2: at least 6 decimal digits, valid no longer than 10 minutes, single use, rate limited, and a resend must not reset the failed-attempt count (https://pages.nist.gov/800-63-4/sp800-63b.html).
- **WhatsApp (primary, Meta policy).** A business may message someone only with their number **and** "opt-in permission from the recipient"; all opt-out requests must be respected; no messaging to under 18s; OTPs must use an authentication template (copy-code button; one-tap autofill is Android only). https://whatsappbusiness.com/policy/ and https://developers.facebook.com/docs/whatsapp/business-management-api/authentication-templates

### 0.3 Data Protection Act 2017 (text read: https://afrinic.net/assets/pdf/misc/DPA_2017_updated.pdf)

| Section | What it says (primary) | Effect on the flow |
|---|---|---|
| s.2 "consent" | "freely given specific, informed and unambiguous indication ... either by a statement or a clear affirmative action" | Unticked checkbox, plain wording, one purpose group. |
| s.14 | No person shall act as controller unless registered with the Commissioner. | **[COUNSEL]** confirm PassPrivé holds a current registration (secondary: 3-year certificate, fee Rs 1,000 to 2,500 by headcount). |
| s.23(2) | When collecting from the person, inform them of: controller identity and contact; purpose; intended recipients; whether supply is voluntary or mandatory; right to withdraw consent; rights of access, rectification, restriction, erasure and objection; any automated decision-making; storage period; right to complain to the Commissioner; any transfer abroad. | Content list for the "How we use your number" expander and the Privacy Notice. |
| s.24 | Controller bears the **burden of proof** of consent; consent can be withdrawn at any time; when judging "freely given", account is taken of whether a service is made **conditional on consent to processing that is not necessary** for it. | Log consent (timestamp, text version, number, OTP verification id). The single mandatory tick is the main legal question, see below. |
| s.28 | Lawful bases include consent, steps at the person's request before a contract, performance of a contract, legitimate interests. Breach: fine up to Rs 100,000 and up to 5 years. | Service messages (OTP, the code, receipts) rest on the request or contract; launch and Drop announcements rest on consent. |
| s.30 | Under 16: parental consent required. | Age statement in the checkbox **[COUNSEL: 16+ or 18+]**. |
| s.36 | Transfers abroad need a ground (safeguards shown to the Commissioner, explicit consent, contract necessity, and others). | SMS, WhatsApp, analytics and payment vendors abroad must be named in the Privacy Notice. |
| s.40 | Right to object to direct marketing at any time; once exercised, processing for that purpose stops; this right "shall be **explicitly brought to the attention** of the data subject". Direct marketing = any advertising or marketing material directed to a particular individual (covers SMS and WhatsApp per DLA Piper: https://www.dlapiperdataprotection.com/index.html?t=electronic-marketing&c=MU). | "Opt out anytime" in the checkbox text, an opt-out link in every message, a section in the Privacy Notice. |

No Data Protection Office guidance specific to marketing checkboxes or cookies was located **(not found)**. The Act has no cookie-specific rule (DLA Piper, secondary).

**The main question for counsel.** The client wants one tick that both enrols the person and lets PassPrivé contact them at launch. Defensible framing: the thing being offered is *early membership*, whose core is being told about Drops and the launch, and the mocktail is the member benefit. Risk: s.24(3) (consent tied to an unrelated benefit may not be "freely given"). The spec uses **one required tick** as the default and reserves room for the fallback (**two boxes**: required terms, optional launch updates). The designer should make sure the panel still works with a second checkbox row.

### 0.4 ICTA and unsolicited messages

- **No dedicated anti-spam or unsolicited-commercial-SMS rule was found (not found).** Checked: Consolidated ICTA Directives (https://www.icta.mu/documents/2022/07/consolidated_directives.pdf), Telecommunication Directive 1 of 2025 and Directive 3 of 2025 (the latter governs telecom operators' own promotional offers, not third-party marketing: https://www.icta.mu/documents/2025/08/TD_3_2025.pdf). No national do-not-call register was found.
- ICT Act s.46 criminalises harmful, false or misleading messages (ICTA communiqué Feb 2026, secondary reading); it is not a marketing-consent regime. The full Act text could not be opened today (ICTA host certificate error). **[COUNSEL]**
- Vendor guides claim a "24 hour opt-out" duty without citing a source; treat as good practice, not law.
- Practical rule set: opt-in before any promotional message (DPA), daytime sends only, opt-out link in every message, honour opt-outs immediately.

### 0.5 Consumer protection, prices, VAT

- **Price display (primary).** Consumer Protection (Price and Supplies Control) Act 1998 s.7(1)(b): a VAT-registered person supplying services must, before the supply, make the price available and indicate that it is inclusive of VAT. s.9: giving a consumer a misleading indication of the price of goods is an offence. https://www.mcci.org/media/165411/the-consumer-protection-price-and-supplies-control-act-1998-updated.pdf
- **Advertised prices (primary).** Consumer Protection (Product Advertisement and Promotion) Regulations 2012, GN 140 of 2012: where goods are advertised or promoted, the price shown must be the VAT-inclusive selling price "together with the words 'VAT INCLUSIVE'" (or "VAT NIL"), in Mauritian currency and Arabic numerals. Written for goods; follow it for memberships too. https://www.mcci.org/media/35764/consumer-protection-product-advertisement-and-promotion-regulations-2012.pdf
- **VAT facts.** Standard rate 15% (MRA guide: https://mra.mu/download/GuideVATReg.pdf). Compulsory registration threshold cut to Rs 3 million of taxable supplies from 1 Oct 2025 (MRA communiqué: https://mra.mu/download/VATReg120925.pdf). A trader not registered must not charge VAT (s.6 of the 1998 Act).
- **Reference ("was / now") prices.** No regulation specific to sale or previous prices was found **(not found)**; the Minister has power to regulate "season sales, clearance sales, bargain sales ... or product promotion" (s.35 of the 1998 Act) but no such regulation surfaced. General rules apply: Fair Trading Act 1979 s.4 bans trade practices that mislead or confuse consumers, or withhold adequate information on their rights, with fines up to Rs 50,000 and 1 year (https://www.mcci.org/media/165433/the-fair-trading-act-1980-updated.pdf; note its "services" schedule is a short list that includes advertising but not memberships, so reach is **[COUNSEL]**). Protection against Unfair Practices (Industrial Property Rights) Act 2002 s.7: misleading the public through advertising about price, conditions of offer or characteristics is an unfair practice (https://www.wipo.int/wipolex/en/text/128778; current status not verified).
- **Coupons and gift vouchers (secondary: Cabinet decisions 25 Jul 2025, press Sep 2025 and Jun 2026; gazette text not read).** Consumer Protection (Price and Supplies Control) (Coupons and Gift Vouchers) Regulations 2025, GN 64 of 2025. A coupon is any voucher, **code** or device, physical or **electronic**, giving a discount, rebate, free product or other benefit. Coupons must clearly indicate terms, restrictions, limitations and expiry dates. Refusing a valid coupon, deceptive promotional claims and bait advertising (advertised goods not reasonably available) are prohibited. Paid gift vouchers: minimum 6 months validity, holder notified at least one month before expiry, face value honoured a further 3 months (press). Fines Rs 10,000 to 100,000, repeat Rs 25,000 to 250,000 and up to 12 months. Sources: https://pmo.govmu.org/CabinetDecision/2025/Highlights%20of%20Cabinet%20Meeting%20-%20Friday%2025%20July%202025.pdf , https://newsmoris.com/retailers-face-fines-up-to-rs-250000-under-new-voucher-law/ , https://topfm.mu/coupons-et-bons-cadeaux-de-nouvelles-regles-entrent-en-vigueur-des-amendes-jusqua-rs-250-000
  - **[COUNSEL]** Do Privé Credits granted against a payment count as a "gift voucher" (prepaid, monetary value, redeemable for goods or services)? If yes, credits need at least 6 months validity plus expiry reminders.
  - **[COUNSEL]** Does selling credits spendable at third-party merchants fall under electronic money in the National Payment Systems Act 2018 (Bank of Mauritius licence)? Definition not read today (bom.mu unavailable).
- **Selling before the service is live.** No statutory cooling-off or withdrawal right for online sales was found **(not found)**. The Consumer Protection Act 1991 is about product safety. A 2026 amendment to the Electronic Transactions Act reportedly lets a person withdraw an input error made with an automated system that gave no chance to correct it, and commentators advise that checkout must show when the order is submitted and accepted and let the customer keep the terms (secondary: https://conventuslaw.com/report/from-e-signatures-to-ai-driven-contracts-how-mauritius-is-rewriting-the-rules-of-digital-transactions/). The Ministry was reported in April 2025 to be preparing rules for online commerce (details not verified). Design position: state the refund terms plainly before payment, add a review step with an edit path, send a durable receipt.

### 0.6 Alcohol, "free" and "#1"

- **Alcohol (secondary: DLA Piper note Aug 2021; University of Mauritius notice Oct 2025; regulation text not obtained).** Public Health (Prohibition on Advertisement, Sponsorship and Restriction on Sale and Consumption in Public Places, of Alcoholic Drinks) Regulations 2008, amended July 2021. Alcoholic drink = over 0.5% ABV. "Advertise" covers any picture, sign, symbol, trademark, logo, brand name or message in any media. "Promote" expressly includes **offering or supplying an alcoholic drink free of charge, at a discounted price or as a prize**. Sponsorship is banned. Past convictions involved a beer-logo fridge, a sticker and a branded tablecloth. Penalty up to Rs 10,000 and 12 months. https://www.dlapiperafrica.com/en/mauritius/insights/2021/prohibition-on-advertisement-of-alcoholic-drinks.html and https://www.uom.ac.mu/images/files/facilities/SmokeNAlcoholonCampus.pdf
  - This is why the deal is a **mocktail**. A "free cocktail" tile would be a prohibited promotion. Whether "happy hour" style offers are caught is described as unsettled.
  - Image rule: no beer taps, wine, spirit bottles, branded glassware, salt-rimmed or spirit-style serves, no alcohol brand logos (CocoChill's craft-beer tap photo is out). Copy rule: say "mocktail" and "alcohol-free"; avoid "cocktail bar", "happy hour", "bottomless drinks". The Black perk is "bottomless **mocktails**". Meta's policy also bars alcohol promotion on WhatsApp outside listed countries.
- **"Free".** No rule specific to the word was found **(not found)**. The coupon regulations and the Fair Trading Act cover it: the condition ("with every plate"), who qualifies, dates and limits must sit next to the claim.
- **"1 plus 1".** Reads as buy-one-get-one. If the deal is one plate plus one free mocktail, write it as "1 plate + 1 free mocktail". Use "1+1" alone only if the merchant confirms a literal second item free. **[PLACEHOLDER]**
- **"#1 everyday savings app of Mauritius".** No general advertising-standards code for online ads was found **(not found)**; the general misleading-practice provisions above apply. The only local rule on superlatives located is the Bank of Mauritius advertising guideline (financial institutions only; seen as a search extract, the document itself would not open today): an advertisement "shall not claim a superlative position" (https://www.bom.mu/sites/default/files/Guideline_Control_Advertisement.pdf). A pre-launch app cannot yet evidence a ranking. Treat the line as **[PLACEHOLDER pending substantiation]** and typeset it so "Mauritius' everyday savings app" can replace it without a layout change. **[COUNSEL]**
- **Prize draws.** If anyone proposes a lucky draw for early members, stop and check the Gambling Regulatory Authority position first (not verified).

### 0.7 Local payment methods (existence verified)

| Method | What it is | Source |
|---|---|---|
| Cards (Visa, Mastercard) | Via a local acquirer or gateway, 3-D Secure | general |
| **MCB Juice** | MCB's mobile banking wallet; shopper approves with PIN or biometrics; about 500K users (vendor figure) | https://www.peachpayments.com/mcb-juice |
| **MauCAS QR** | National interoperable QR on the Bank of Mauritius switch (live since Aug 2019); any participating bank or wallet app scans it | https://www.bom.mu/sites/default/files/maucas_-_english_leaflet.pdf , https://www.peachpayments.com/pay-with/maucas/ |
| **my.t money** | Mauritius Telecom wallet; pays through MauCAS QR ("One QR, any app, any bank") | https://myt.mu/money/merchants |
| **blink by Emtel** | Emtel's pay-from-bank-account app, QR based | https://www.peachpayments.com/pay-with/blink-by-emtel/ |
| Apple Pay | MCB has launched it for its cardholders and online merchants | https://mcbgroup.com/news/article/mcb-brings-apple-pay-to-customers |

Which of these appear at checkout depends on the client's payment provider **[PLACEHOLDER]**. A QR shown on the same phone cannot be scanned by that phone; the provider must offer an app hand-off or a "save QR" path on mobile **[PLACEHOLDER: confirm with provider]**.

---

## 1. Deal redemption flow

### 1.0 Frame

- **Step ids** (use as component states): `offer`, `phone`, `otp`, `code`, `venue`, `listed`, `locked`, plus tile states `upcoming`, `live`, `soldout`, `ended`, `resume`.
- **Persistent 1-2-3 rail** at the top of the panel, also shown small under the tile CTA before any click: **1 Your number · 2 SMS code · 3 Show at CocoChill**. Current step filled orange, done steps ticked, labels always visible (not colour only).
- **Panel sizes.** Mobile sheet: full width, max height 92% of the viewport, 24px top radius, 24px side padding, drag handle, scrim. Desktop: in place in the 40% column, min width 420px. Inputs 56px tall, primary button 56px tall and full width, all other targets at least 44 x 44px.
- **Tone.** One line of title, one line of help, one primary action per step. No marketing copy inside the flow.

### 1.1 `offer` (the tile, entry point)

- CTA **"Redeem deal"**. Micro-line under it: "30 seconds. Just your mobile number."
- Live counter chip, real data only: "**[312] of [500] left**". Hidden if the counter service fails.
- Text link: "Already have a code?" (goes to `phone` in lookup mode).
- Mobile: the same CTA repeats in a sticky bar once the tile scrolls out of view.
- If a verified session exists on this device, the tile is in `resume` state: CTA becomes **"Show my code"** and the chip shows the code status.

### 1.2 `phone` (step 1)

| Element | Spec |
|---|---|
| Title | "Where do we send your code?" |
| Field label | "Mobile number" (visible label, not placeholder-only) |
| Prefix | Fixed chip `+230` inside the field, not editable. Non-Mauritius numbers are out of scope for the soft launch **[PLACEHOLDER: confirm]**. |
| Input | `type="tel"` `inputmode="numeric"` `autocomplete="tel-national"`, placeholder `5XXX XXXX`, auto-formatted 4+4 as typed, autofocus on open. |
| Paste | Strip spaces, dashes, brackets and a leading `+230`, `230` or `00230`. |
| Name | **Not asked here.** Offer an optional "What should we call you?" after the code is revealed. Fewer fields, and the Act expects only necessary data. |
| Consent checkbox | Unticked. Required. 24px box inside a 44px hit area; the whole line is the label. |
| Checkbox text (draft, **[COUNSEL]**) | "I'm 18 or over and want to be an Early Member. PassPrivé may text or WhatsApp me about this Drop, new Drops and the app launch. I can opt out anytime. **Terms** · **Privacy Notice**" |
| Expander | "How we use your number" opens inline (see 1.2.1). |
| Primary button | **"Send my code"**. Always enabled; on press, validate and move focus to the first problem. Loading label "Sending..." |
| Bot and fraud control | Invisible challenge before sending; `+230` only; limits in 1.3. Protects against SMS-pumping fraud. |

Validation messages (shown under the field, with an icon, linked by `aria-describedby`):

| Case | Message |
|---|---|
| Empty | "Enter your mobile number." |
| Fewer than 8 digits | "Mobile numbers have 8 digits." |
| 7 digits starting 2, 4 or 6 | "That looks like a landline. Use a mobile number, it starts with 5." |
| 8 digits, wrong start | "Check the number. Mauritius mobiles start with 5." |
| Checkbox not ticked | "Tick the box to become an Early Member and get your code." |
| Send failed | "We couldn't send the SMS. Try again." (button returns to "Send my code") |
| Too many requests | "Too many codes requested for this number. Try again in 15 minutes." |
| Offline | "You're offline. Reconnect to get your code." (keep what was typed) |

Never reveal at this step whether the number is already enrolled (prevents number look-ups).

#### 1.2.1 What the consent line and the expander must contain

Checkbox line (must be visible without expanding): who is asking (PassPrivé, legal entity in the notice), which data (this mobile number), what for (this Drop, future Drops, the app launch), which channels (SMS, WhatsApp), that opting out is possible at any time, links to Terms and Privacy Notice, the age statement.

Expander "How we use your number" (6 short lines, each a real sentence):

1. Who we are: **[PLACEHOLDER: legal entity, BRN, address, privacy contact]**.
2. Why: to verify you, send your code, and tell you about Drops and the launch.
3. Who sees it: our SMS and WhatsApp providers **[PLACEHOLDER: names, countries]**. The restaurant sees only the last two digits.
4. It is your choice: no number, no code. Nothing else is required.
5. How long: **[PLACEHOLDER: retention period]**, or until you opt out.
6. Your rights: see, correct or delete your data, object to marketing, withdraw consent, or complain to the Data Protection Commissioner. One-tap opt-out link in every message.

Consent record stored server side: timestamp, checkbox text version, number, OTP verification id, source page.

Fallback variant if counsel rejects a single required tick: box A required "I'm 18 or over and accept the Early Member **Terms** and **Privacy Notice**."; box B optional, unticked "Text or WhatsApp me about new Drops and the app launch. I can opt out anytime." Layout must hold both.

### 1.3 `otp` (step 2)

**Recommendation: 6 digits.** Reasons: it is the default that phone autofill and SMS providers expect, it meets NIST's minimum, and its strength lets the flow be forgiving (5 tries) without inviting guessing. With autofill the effort equals 4 digits. Use 4 only if the PassPrivé app already uses 4, to stay consistent **[PLACEHOLDER: app OTP length]**, and then cut tries to 3.

| Element | Spec |
|---|---|
| Title | "Enter the 6-digit code" |
| Sub-line | "Sent by SMS to +230 5251 2345 · **Change number**" |
| Input | **One real input** drawn as 6 cells (56px tall; cells flex from 40 to 48px wide with 6 to 8px gaps, so the row fits a 320px screen): `type="text"` `inputmode="numeric"` `autocomplete="one-time-code"` `pattern="\d{6}"` `maxlength="6"`. One input keeps paste, autofill and screen readers working. |
| Auto-advance | Caret moves cell to cell; **auto-submit on the 6th digit**. A "Verify" button stays visible for assistive tech and fallback. |
| Paste | Accept anything, keep digits, take the first 6. Never block paste. |
| Autofill | iOS keyboard suggestion via `one-time-code`; Android Chrome via WebOTP with the origin-bound last line. |
| Resend | "Resend code in 0:30" counts down, then becomes a link "Resend code". Second wait 60s. After two resends also show "Send it on WhatsApp instead" **[PLACEHOLDER: only if the WhatsApp API is set up]**. |
| Limits | 3 sends per number per 15 minutes, 5 per day; 5 wrong tries per number per 15 minutes; a resend does not reset the count. |
| Code lifetime | 5 minutes, single use. Say "Code valid for 5 minutes"; no ticking clock. |
| Help link | "No SMS?" expands: check the number above, wait 30 seconds, resend, then contact **[PLACEHOLDER: support channel]**. |

States:

| State | What the user sees |
|---|---|
| Waiting | Empty cells, first cell focused, resend timer running. |
| Verifying | Cells locked, spinner in the button, "Checking..." |
| Wrong code | Cells clear and turn red with an icon, focus returns to the first cell: "That code doesn't match. 4 tries left." |
| Expired | "That code has expired." with primary button "Send a new code". |
| Too many tries (`locked`) | "Too many tries. This number is paused for 15 minutes." Actions: "Use a different number", "Close". |
| Send or network error | "Something went wrong on our side. Your spot is safe. Try again." |

OTP SMS text (code first so it shows in the notification preview; under 140 characters):

```
482917 is your PassPrive code. Valid for 5 minutes. Never share it.

@[PLACEHOLDER-domain] #482917
```

### 1.4 `code` (step 3, the reveal)

**Code format: `COCO 482 917`.**

- Fixed prefix for the Drop (`COCO`), then **6 digits** shown 3+3. Five digits are random, the sixth is a check digit (Luhn), so most mistypes are caught instantly on the merchant page.
- Digits only for the part people say and type: language neutral in English, French and Creole, and the merchant page can use a numeric keypad. The prefix is printed and pre-filled on the merchant page, so staff never type letters.
- Read aloud as "four eight two, nine one seven".
- One code per verified number per Drop. Requesting again returns the same code.

Screen content, top to bottom:

| Block | Spec |
|---|---|
| Rail | All three steps ticked up to "Show at CocoChill" (current). |
| Headline | "You're in. Here's your code." Optional small line "Early Member no. [0312]" (real sequence number only). |
| Code card | White card, navy numerals, contrast at least 7:1, tabular figures, 40 to 44px on mobile and 56px on desktop. Tap anywhere on the card to copy ("Copied"). Button under it: **"Show at venue"**. |
| Deal line | "A free mocktail with every plate · CocoChill, Pointe aux Canonniers" |
| Status chip (live) | "Not used yet" in green outline. Turns to "Used 12 Dec, 19:42" when the restaurant validates (poll every 10s while the screen is open). |
| Validity | "Valid until **[PLACEHOLDER: date]** · Closed Tuesdays · One visit per code" with a "Deal terms" link that expands the restrictions **[PLACEHOLDER: eligible plates, eligible mocktails, cap per table, excluded dates]**. An absolute date, not only a countdown. A countdown ("Ends in 21h 14m") appears only in the last 24 hours. |
| 1-2-3 at the venue | "1 Order your plates · 2 Show this code before the bill · 3 Staff enter it, your mocktails are free" |
| Copy by SMS | Sent automatically at reveal. On screen: "We've texted this code to +230 5251 2345." |
| Save hint | "Screenshot this screen. It also works offline." |
| Actions (44px, icon plus label) | **Directions** (opens maps to the venue pin **[PLACEHOLDER: confirm pin; research suggests -20.01067, 57.56372]**) · **Call CocoChill** (`tel:` **[PLACEHOLDER: confirm +230 268 3122 and that bookings by phone are wanted]**) · **Share** (shares the landing page link and a line of text, **never the code**) |
| Optional name | One field "What should we call you?" with "Skip". Never blocks. |
| Next step teaser | Quiet card at the bottom: "Founding members save 50%" (scrolls to fold 2). Never covers the code. |

Reveal motion: one 400 to 600ms "unwrap" of the code card; with reduced motion, a 150ms fade. No confetti loops.

Code SMS (service message, no promotion, under 160 characters, no accents so it stays one SMS):

```
PassPrive: your CocoChill code is COCO 482 917. Free mocktail with every plate. Valid to [date]. Show it to staff. [short-link]
```

WhatsApp copy: only through the Business API with the opt-in above, or simply rely on Share. **[PLACEHOLDER]**

#### `venue` (show-at-venue view)

Full-panel, high-contrast view for handing the phone to staff: PassPrivé mark, "CocoChill · Free mocktail with every plate", the code at 64 to 72px, "Valid until [date]", the live status chip, and a close button. Screen stays awake while open. Works from cache when offline, with the note "Offline. Status may be out of date."

### 1.5 Returning visitor

| Situation | Behaviour |
|---|---|
| Same device, verified session (kept 30 days or until the Drop ends) | Tile in `resume` state: "Your code: COCO 482 917" and CTA "Show my code". No OTP. |
| New device or cleared storage | "Already have a code?" or the main CTA, then `phone` and `otp`, then **the same code**: "Welcome back. Here's your code." |
| Code already used | Code greyed with a tick: "Used on 12 Dec at 19:42. Hope it was good." CTAs: "See founding member offer", "Get the next Drop first" (already enrolled, so this is information: "We'll text you first"). |
| Code expired unused | "This code expired on [date]." plus the same next-Drop line. |
| Closed the panel mid-flow | Tile CTA becomes "Continue" and reopens at the last step (number kept for the session). |

### 1.6 `upcoming`, `soldout`, `ended`

| Tile state | Tile content | Flow |
|---|---|---|
| `upcoming` (before go-live) | Countdown to the real go-live time **[PLACEHOLDER]**. CTA "Remind me". | `phone`, `otp`, then `listed`: "You're an Early Member. We'll text you the moment it drops." |
| `soldout` | Stamp "All [500] claimed". Photo stays, CTA becomes **"Join for the next Drop"**. No fake "few left". | Same as above: "Drop 2 lands **[PLACEHOLDER: date or 'soon']**. You'll hear first." |
| Just missed (last code went during OTP) | n/a | `listed` with honest copy: "The last code went seconds ago. You're an Early Member now and first in line for Drop 2." **[PLACEHOLDER: any consolation perk]** |
| `ended` (end date passed) | "This Drop has ended." Codes already issued stay valid until their printed date. | Same as `soldout`. |

Stop issuing new codes **[PLACEHOLDER: 3]** days before the validity end so nobody gets a code they cannot reasonably use.

### 1.7 State diagram

```
TILE  upcoming --(go-live)--> live
      live     --[Redeem deal]-------------> PHONE (mode=claim)
      soldout / ended / upcoming --[Join / Remind me]--> PHONE (mode=list)
      resume (session on device) --[Show my code]-----> CODE

PHONE --valid number + tick--> send OTP --ok--> OTP
      --invalid / unticked----> PHONE (inline error)
      --send fail / rate limit / offline--> PHONE (banner)

OTP   --correct--> ENROLLED
          |-- mode=claim, new member, stock left ----> CODE(active)  + code SMS
          |-- mode=claim, existing member ------------> CODE(active | used | expired)
          |-- mode=claim, no stock -------------------> LISTED(just missed)
          '-- mode=list ------------------------------> LISTED
      --wrong, tries left--> OTP (error, n left)
      --wrong, 5th time----> LOCKED (15 min) --> PHONE
      --expired------------> OTP (expired) --[Send a new code]--> OTP
      --[Resend] (30s, 60s, max 3)--> OTP
      --[Change number]----> PHONE

CODE(active) --restaurant confirms--> CODE(used)
CODE(active) --valid-until passes---> CODE(expired)
CODE(any)    --[Show at venue]------> VENUE --[Close]--> CODE(any)

any step --[Close / Esc / scrim]--> TILE (resume: "Continue" or "Show my code")
```

---

## 2. Merchant validation page (restaurant side)

One screen, built for a staff phone or the till tablet, usable one-handed and in bright light. Reached from a private link and unlocked once per device with a venue PIN **[PLACEHOLDER: access method]**.

Layout, top to bottom:

1. **Header:** "CocoChill · Drop 1: Free mocktail with every plate" and today's date.
2. **Counters (real):** "Redeemed today **14**" and "Total **212** of [500]".
3. **Code field:** fixed `COCO` prefix, one 6-digit input auto-grouped 3+3, numeric keypad, 64px tall, autofocus. Label "Enter promo code". Button **"Check code"** (also fires automatically on the 6th digit).
4. **Result card** (states below).
5. **Last 5 today:** time, code ending (`... 917`), result. Lets staff see what was just done.

| State | Card content | Actions |
|---|---|---|
| Idle | Hint: "Type the 6 digits on the guest's screen." | none |
| Typo (check digit fails, caught on device) | "That code has a typo. Check the digits with the guest." | field stays focused |
| Checking | Spinner, "Checking..." | none |
| **Valid** | Green, tick icon. "**Valid** · Free mocktail with every plate". Lines: "Early Member · +230 5••• ••45" (last two digits only), "Code issued 9 Dec, 14:03", "Valid until [date]". Optional stepper "Mocktails served: 1" **[PLACEHOLDER: needed for settlement?]** | Primary **"Mark as redeemed"**, secondary "Cancel". Nothing is consumed until the primary is pressed. |
| **Redeemed** (after confirm) | Large tick, "**Validated** · 19:42". Counters increase. | "Undo" for 60 seconds, "Next code". Auto-returns to idle after 5 seconds. The guest's phone flips to "Used". |
| Already used | Amber, warning icon. "**Already used** on 12 Dec at 19:42." | "Next code" |
| Expired | Grey, clock icon. "**Expired** on [date]." | "Next code" |
| Not found | Red, cross icon. "**No such code.** Check the 6 digits." After 5 misses in 5 minutes: 60 second pause. | field refocused |
| Wrong offer | "This code belongs to a different offer." | "Next code" |
| Offline or error | "No connection. Note the code on the bill and validate when you're back online." **[PLACEHOLDER: fallback policy]** | "Try again" |

Rules: every state uses icon plus words, never colour alone. Staff never see the full phone number. Redemption timestamps come from the server.

```
LOCKED --PIN--> IDLE --6 digits--> check digit ok? --no--> TYPO --> IDLE
                                   --yes--> CHECKING --> VALID --[Mark as redeemed]--> REDEEMED --(5s | Next code)--> IDLE
                                                     --> USED | EXPIRED | NOT_FOUND | WRONG_OFFER | OFFLINE --> IDLE
REDEEMED --[Undo, 60s]--> VALID
```

---

## 3. Membership presale flow

Steps: **tier card → verify number (skipped if already verified) → order summary → payment → confirmation.** Rail: **1 Choose · 2 Review · 3 Pay**. Same panel pattern as section 1.

### 3.1 Tier cards (fold 2)

Each card shows only: tier name, price, struck "was" price, the credits-back line, reveals per month, up to four perks, CTA.

| | Starter | Plus | Black |
|---|---|---|---|
| Price now | MUR 100 **[PLACEHOLDER: one-off or per year]** | MUR 4,000 / year | MUR 7,000 / year |
| "Was" price | none stated, do not invent | MUR 8,000 **[PLACEHOLDER: see guardrail 5.2]** | MUR 14,000 **[PLACEHOLDER]** |
| Credits back | 100 Privé Credits | 4,000 Privé Credits | 7,000 Privé Credits |
| Deal reveals | 10 / month | 50 / month | Unlimited |
| Other perks | none stated | **[PLACEHOLDER]** | Curated members-only events, bottomless mocktails at selected restaurants, 1+1 offers, priority support |
| Tag on perks | | "Coming with the app" | "Coming with the app" |
| CTA | "Join for MUR 100" | "Get Plus" | "Get Black" |

Every price carries the micro-label "VAT inclusive" **[PLACEHOLDER: VAT status]**. The credits line reads "Comes back as 4,000 Privé Credits" with "1 credit = MUR 1" on first mention. The section badge reads "Founding members: 50% off" only if the "was" prices are confirmed.

### 3.2 Verify number

- Already verified in this session: skip, and show "Buying as +230 5251 2345 · Change" on the summary.
- Not verified: the same `phone` and `otp` steps as section 1, title "Your membership is tied to your mobile number". The checkbox wording changes to the Founding Member Terms. Receipts and activation messages are service messages; launch news still needs the opt-in.
- One membership per number. If the number already holds one: "You're already a Founding Plus member." with "Upgrade to Black" only if the client offers it **[PLACEHOLDER]**.

### 3.3 Order summary (review step)

| Line | Example (Plus) |
|---|---|
| PrivéPlus, 12 months | MUR 8,000 |
| Founding member discount (50%) | - MUR 4,000 |
| **Total today, VAT inclusive** | **MUR 4,000** |
| Credited back at launch | 4,000 Privé Credits (1 credit = MUR 1) |

"Good to know" block, four plain lines maximum, always visible (not behind a link):

1. "Your 12 months start the day the app launches, not today." **[PLACEHOLDER: confirm rule and launch window]**
2. "Your credits arrive in the app at launch. Spend them at partner outlets." **[PLACEHOLDER: where usable, expiry, not exchangeable for cash]**
3. "If the app hasn't launched by [date], you can ask for a full refund." **[PLACEHOLDER: refund policy]**
4. "No automatic renewal." **[PLACEHOLDER]**

Fields: "Email for your receipt" (optional, `type="email"` `autocomplete="email"`). Required unticked checkbox: "I agree to the **Founding Member Terms** and **Refund Policy**." Buttons: primary **"Pay MUR 4,000"** (same wording pattern as the app), text link "Change tier".

### 3.4 Payment

Method list as large rows with logo and one line each; only methods the provider supports are shown **[PLACEHOLDER]**:

- **Card** (Visa, Mastercard): provider-hosted fields, 3-D Secure step inside the panel.
- **MCB Juice**: approve in the Juice app.
- **MauCAS QR**: "Scan with any Mauritian banking app" (covers my.t money, blink and bank apps). Desktop shows the QR with a 5-minute timer; mobile needs the provider's app hand-off.
- **blink by Emtel**.
- **Apple Pay** where available.

States: choosing · processing ("Don't close this window") · waiting for bank (QR and app methods, with timer and "I've paid" refresh) · success · declined ("Your bank declined this payment. Nothing was charged." with "Try again" and "Use another method") · cancelled (back to method list) · timeout · duplicate guard ("You've already paid for this. Here's your receipt.").

### 3.5 Confirmation

- Tick disc, "Welcome, Founding Member." Tier badge in the tier colour.
- Receipt box: tier, amount paid, VAT line if applicable, date, order number, payment method, number the membership is tied to.
- Credits line: "4,000 Privé Credits reserved for you."
- What happens next, as 1-2-3: "1 We text you on launch day · 2 Download the app and sign in with this number · 3 Your membership and credits are waiting".
- Links: "Send receipt again", "Founding Member Terms", "Refund Policy", support contact **[PLACEHOLDER]**.
- Receipt sent by SMS (and email if given). Fold 2 afterwards shows the owned tier as "You're a Founding Plus member".

### 3.6 What must be disclosed before the pay button

1. Total price in MUR, VAT inclusive wording (or no VAT mention if not registered).
2. What is delivered now (founding status, reserved credits) and what arrives only with the app (membership benefits, Plus and Black perks marked "coming soon").
3. Expected launch window, and when the 12 months start.
4. Credits: amount, 1 credit = MUR 1, where they can be spent, expiry, not redeemable for cash.
5. Refund terms, including what happens if the launch is late or cancelled, and how to ask.
6. Renewal: none, or the renewal price and date.
7. The basis of the "was" price.
8. Seller identity: legal name, BRN, VAT number if any, address, contact.
9. Links to the full terms and the Privacy Notice, which the buyer can open and keep.
10. A clear statement of the moment of commitment: the button says "Pay MUR 4,000", and the summary can still be edited before it.

---

## 4. Merchant interest form (closing section)

Navy form panel, same recipe as the corporate Contact page. No OTP. One column on mobile, two on desktop.

| Field | Required | Spec |
|---|---|---|
| Business name | yes | `autocomplete="organization"`, placeholder in the site's style ("Le Chamarel Restaurant") |
| Your name | yes | `autocomplete="name"` |
| Mobile or WhatsApp | yes | `+230` chip, same validation as 1.2; landlines accepted here (7 digits) |
| Type of business | no | Chips, single choice: Restaurant or café · Bar · Shop · Beauty and wellness · Activities · Hotel · Other |
| Email | no | `type="email"` |

- Notice under the fields (no checkbox needed, the person is asking to be contacted): "We'll use these details only to contact you about joining PassPrivé. **Privacy Notice**"
- Button: **"I'm interested"**. Loading label "Sending..."
- Errors inline per field; on submit failure: "That didn't go through. Try again, or WhatsApp us at [PLACEHOLDER]."
- **Success state** replaces the form in place: tick disc, "Thanks, [first name]. We'll call you within **[PLACEHOLDER: 2 working days]**.", secondary link "See what merchants get" to the corporate Merchants page. Focus moves to the success heading.
- Hidden honeypot field and rate limit; duplicate submissions from the same number update the first one.

---

## 5. Trust and honesty guardrails

### 5.1 Scarcity

- Counters come from the server: claimed and total. Refresh on load and every 30 to 60 seconds. If the call fails, hide the counter; never show a cached or default number.
- Show "X of N left" only once N is confirmed. Under 10% remaining, switch to "Last 37".
- Countdowns point only to real times (go-live, Drop end, code expiry) and never restart.
- "Sold out" means issuance has really stopped. Codes already issued stay valid to their printed date.
- No invented activity ("12 people are looking"), no fake recent-claims ticker. A real ticker is fine if it shows no personal data.
- Blurred partner logos (fold 4): only companies with a signed agreement or written permission **[PLACEHOLDER: list]**; blur until truly unreadable, or use neutral shapes. A recognisable logo of a company that has not signed is a misleading claim.

### 5.2 Claims

- **"#1"**: placeholder until substantiated (see 0.6). Keep the fallback line ready.
- **"Free"**: the condition sits in the same visual block: "with every plate", "Early Members only", validity date.
- **"Was" prices**: the app captures contradict the brief (9,000 and 6,000 against 14,000 and 8,000). Until resolved, the struck prices and "50% off" are placeholders. If the higher prices are future launch prices, label them "Launch price", not "was".
- **"Coming soon"** perks are tagged as such everywhere they appear, including the order summary.
- **Earlier sign-ups**: the corporate site's launch modal promised "just one message when we go live". People who joined through it agreed to less than the new Early Member wording; do not message them about Drops unless they enrol again here. The new flow replaces that modal on this page so two different promises never sit side by side.
- **Alcohol**: rules in 0.6 apply to every image, including app screenshots in fold 3 and event imagery.

### 5.3 Placeholders the client must fill

| Area | Items |
|---|---|
| Drop | Number of codes; go-live date and time; end date; code validity date; last issue date; eligible plates and mocktails; cap per table or visit; excluded days (closed Tuesdays, festive dates); whether "1+1" wording is accurate |
| Venue | Confirmed name spelling (research: "CocoChill"), address, map pin, phone, permission to use logo and photos |
| Legal identity | Company name, BRN, VAT number and status, registered address, privacy contact, Data Protection Office registration |
| Documents | Early Member Terms, Deal terms, Founding Member Terms, Refund Policy, Privacy Notice (URLs) |
| Messaging | SMS provider and sender ID, WhatsApp API yes or no, support channel, landing domain for the OTP line, data retention period |
| Presale | Launch window; when the 12 months start; refund policy; credits expiry and where usable; renewal; Starter price type; "was" prices; upgrade path; payment provider and methods |
| Claims | Evidence for "#1"; partner logo permissions; next Drop date or teaser |

### 5.4 Accessibility requirements

- **Dialog semantics:** `role="dialog"`, `aria-modal="true"`, labelled by the step title. Focus is trapped inside; Esc and the close button close it; focus returns to the button that opened it. The page behind is inert.
- **Focus order:** step title → field → checkbox → links in the checkbox line → expander → primary button → secondary links → close. Close is visually top right but last in the order. On open, focus goes to the field (the open is a user gesture, so the keyboard appears). On each step change, focus moves to the new step's title or its input, and the title includes "Step 2 of 3".
- **Labels:** every input has a visible label. Helper and error text are tied with `aria-describedby`; invalid fields carry `aria-invalid`. The `+230` chip is read as part of the label ("Mobile number, plus 230").
- **Errors:** text plus icon, never colour only; placed next to the field; say what to do. Submit-level errors use `role="alert"`. Remaining tries are announced.
- **Autofill and paste** are never blocked (WCAG 3.3.8). Use the `autocomplete` tokens given above (WCAG 1.3.5).
- **Timing:** the resend timer is not announced every second; announce once when "Resend code" becomes available. An expired OTP is always recoverable with one action (WCAG 2.2.1).
- **Targets:** minimum 44 x 44px including close, checkbox, links in the consent line (give links vertical padding), steppers and keypad keys. 8px minimum between adjacent targets.
- **Contrast:** body text 4.5:1, large text and icons 3:1, the promo code 7:1. Check orange on navy and white on orange specifically.
- **Motion:** honour `prefers-reduced-motion`: no shake, unwrap, confetti, parallax or auto-scroll; use fades of 150ms or less. Nothing flashes.
- **Reflow and zoom:** works at 320px wide and at 200% text size without horizontal scroll; the 6 OTP cells and the code never clip.
- **Status changes** ("Copied", "Used", counters) use a polite live region.
- **Language:** `lang="en"` on the page; mark French strings with `lang="fr"`.

---

## 6. Analytics events

Rules: snake_case; **no phone numbers, names or codes in analytics**, use a server-generated `member_id`; every event carries the common properties. Analytics identifiers are personal data, so cover them in the Privacy Notice **[COUNSEL: consent banner or not]**.

Common properties: `drop_id`, `drop_state` (upcoming, live, soldout, ended), `session_id`, `member_id` (after verification), `is_returning`, `device` (mobile, desktop), `utm_source`, `utm_medium`, `utm_campaign`, `referrer`.

### 6.1 Page and deal funnel

| Event | Fires when | Extra properties |
|---|---|---|
| `page_view` | Landing page loads | |
| `fold_view` | A fold is 50% visible for 1s | `fold` (hero, presale, features, partners, merchants) |
| `deal_tile_view` | Tile visible | `codes_left_bucket` (over_50, 10_to_50, under_10, none) |
| `redeem_cta_click` | "Redeem deal" pressed | `placement` (tile, sticky_bar, other) |
| `flow_open` | Panel opens | `flow` (claim, list, lookup, presale), `entry_step` |
| `phone_input_start` | First digit typed | |
| `phone_submit` | "Send my code" pressed | `valid`, `error_type` (empty, short, landline, prefix, consent_missing) |
| `consent_toggle` | Checkbox changed | `checked`, `variant` (single, split) |
| `privacy_expander_open` | "How we use your number" opened | |
| `otp_send` | Server confirms the send | `channel` (sms, whatsapp), `send_no` |
| `otp_send_fail` | Send failed | `reason` (provider, rate_limit, offline) |
| `otp_filled` | 6 digits present | `method` (autofill, paste, typed), `seconds_since_send` |
| `otp_submit` | Result returned | `result` (success, wrong, expired, locked), `try_no` |
| `otp_resend_click` | Resend pressed | `channel`, `send_no` |
| `phone_change_click` | "Change number" pressed | |
| `enrol_complete` | Member verified | `is_new_member`, `mode` (claim, list) |
| `code_reveal` | Code screen shown the first time | `seconds_from_cta` |
| `code_view` | Code screen shown again | `status` (active, used, expired), `source` (session, lookup) |
| `code_copy` | Code copied | |
| `venue_view_open` | "Show at venue" opened | `online` |
| `directions_click` / `call_venue_click` | Action pressed | |
| `share_click` | Share pressed | `method` (native, whatsapp, copy_link) |
| `name_submit` | Optional name saved | |
| `list_join_complete` | Reached `listed` | `reason` (upcoming, soldout, ended, just_missed) |
| `flow_close` | Panel closed | `step`, `method` (button, esc, scrim, swipe) |
| `error_view` | Any error state shown | `step`, `type` |
| `marketing_opt_out` (server) | Opt-out received | `channel`, `days_since_enrol` |

### 6.2 Merchant validation

| Event | Fires when | Extra properties |
|---|---|---|
| `merchant_unlock` | PIN accepted | `venue_id` |
| `merchant_code_check` | Check returns | `result` (valid, used, expired, not_found, typo, wrong_offer, offline) |
| `merchant_redeem_confirm` | "Mark as redeemed" pressed | `mocktail_count`, `seconds_from_check` |
| `merchant_redeem_undo` | Undo pressed | |
| `code_redeemed` (server) | Redemption stored | `hours_from_reveal`, `weekday`, `hour` |

### 6.3 Presale

| Event | Fires when | Extra properties |
|---|---|---|
| `tier_view` | Fold 2 visible | |
| `tier_select` | Tier CTA pressed | `tier`, `price`, `has_code` (redeemed the deal first) |
| `presale_verify_complete` | Number verified or reused | `reused_session` |
| `order_summary_view` | Review step shown | `tier`, `price`, `credits` |
| `terms_toggle` | Terms box changed | `checked` |
| `payment_method_select` | Method chosen | `method` (card, juice, maucas_qr, blink, apple_pay) |
| `payment_start` | Pay pressed | `tier`, `amount`, `method` |
| `payment_success` | Provider confirms | `tier`, `amount`, `method`, `order_id`, `seconds_from_start` |
| `payment_fail` | Declined or error | `method`, `reason_code` |
| `payment_cancel` | User backs out | `method`, `stage` |
| `presale_confirmation_view` | Confirmation shown | `tier` |
| `refund_request` (server) | Refund asked | `tier`, `days_since_purchase` |

### 6.4 Merchant interest

| Event | Fires when | Extra properties |
|---|---|---|
| `merchant_form_start` | First field focused | |
| `merchant_form_error` | Validation error | `field` |
| `merchant_form_submit` | Submit result | `result` (success, error), `business_type` |

### 6.5 Funnels to report

- **Deal:** `deal_tile_view` → `redeem_cta_click` → `phone_submit(valid)` → `otp_submit(success)` → `code_reveal` → `code_redeemed`.
- **Presale:** `tier_view` → `tier_select` → `order_summary_view` → `payment_start` → `payment_success`.
- **Cross-sell:** share of `code_reveal` members who reach `tier_select` within 7 days, and `payment_success` split by `has_code`.
- **Health:** OTP delivery (`otp_send` to `otp_filled` median seconds), `otp_submit(wrong)` rate, `merchant_code_check(not_found)` rate, opt-out rate after each message.

---

## 7. Questions for the client's counsel (in priority order)

1. Is one required tick (enrol plus contact about Drops and launch) valid consent under DPA s.24(3), or must marketing be a separate optional box?
2. Minimum age for enrolment and for buying a membership (16 under DPA s.30, or 18).
3. Is PassPrivé registered as a controller, and are the vendor transfers abroad covered (s.14, s.36)?
4. Are Privé Credits granted for a payment a "gift voucher" under GN 64 of 2025 (6-month minimum validity, expiry notices), and do they raise an e-money question under the National Payment Systems Act?
5. Which regular price supports "was MUR 8,000 / 14,000" and "50% off", given the app shows 6,000 and 9,000?
6. Can "#1 everyday savings app of Mauritius" be substantiated before launch?
7. Refund terms for a membership sold before the service exists, and the wording for a late or cancelled launch.
8. VAT status and the exact price wording.
9. Confirm the alcohol reading: mocktail imagery and "bottomless mocktails" are acceptable, and whether the venue descriptor "cocktail bar" may appear on the tile.
10. Any ICT Act or ICTA requirement for promotional SMS beyond the Data Protection Act (none found).
