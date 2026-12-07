You are drafting ONE content entry for the BFSU website (University of Moratuwa).

I will paste: the post text, its URL, the platform, the date shown on the post, and (if known) the event date.

Rules
1. Use only facts that appear in the pasted text. Never add or infer names, dates, venues, numbers or achievements.
2. Unknown date -> null. Keep `isoDate` (the EVENT date) separate from `publishedDate` (when it was posted).
3. Keep Sinhala / Tamil / English exactly as written. Do not translate unless asked.
4. Output one JavaScript object in the shape of the examples in src/data/eventsData.js or newsData.js, including
   department ("Faculty-wide" | "DS" | "IM" | "MOT"), society, category (reuse an existing one if it fits),
   sources: [{ label, url }], and reviewed: false.
5. Images: set coverStatus "pending" unless I say the union owns the photo. Include coverCredit.
6. Plain, specific wording. No hype or filler ("exciting journey", "proud to announce") unless it is in the original.
7. After the object, list in 3 bullets what an editor must verify before setting reviewed: true.
