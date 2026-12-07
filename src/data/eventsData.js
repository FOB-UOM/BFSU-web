// ─────────────────────────────────────────────────────────────────────────────
// EVENTS — edit this file to add, change or remove events.
// Full instructions: CONTENT_UPDATE_GUIDE.md
//
// RULES
//  • slug       : lowercase-with-dashes, unique, never change once published (it is the URL).
//  • status     : "upcoming" | "completed".  Upcoming events appear first and get the "Upcoming" tab.
//  • isoDate    : "YYYY-MM-DD" or null (never guess).  isoEndDate: optional, for multi-day events.
//  • icon       : one of the keys in src/utils/iconKeys.js.
//  • cover      : "/images/events/xyz.webp" or null.  gallery: array of image paths.
//  • blocks     : article body. Sinhala / Tamil / English text can be mixed freely, the
//                 language of each block is detected automatically for correct fonts.
//  • source     : { platform: "facebook" | "linkedin" | "other", url: "https://…" } or null.
//  • reviewed   : MUST be true to appear on the site (see CONTENT_UPDATE_GUIDE.md).
//  • showOnHome : false hides it from the Home preview.
// Do NOT import anything in this file. It must stay plain data.
// ─────────────────────────────────────────────────────────────────────────────

export const eventsData =
[
    {
        slug: "hanthana-trip-batch-24",
        title: "Hanthana trip batch 24. මොරටු සුළඟ හන්තානට🌳🍂",
        isoDate: "2026-01-24",
        status: "completed",
        location: "Hanthana Mountain Range",
        summary: "A successful beginning to a promising year, strengthening the bonds of brotherhood.",
        icon: "users",
        cover: "/images/hanthana-trip.webp",
        gallery: [],
        blocks: [
            {
                type: "paragraph",
                text: "සාර්ථක වසරක ආරම්භය සනිටුහන් කරමින් මොරටුව විශ්වවිද්‍යාලයීය ව්‍යාපාර පීඨ 24 කණ්ඩායමේ හන්තාන චාරිකාව 2026 ජනවාරි මස 24 වන දින සහෝදරත්වයේ සහ සුන්දර මතක රැසක එකතුවෙන් නිමා විය❤️."
            },
            { type: "paragraph", text: "ව්‍යාපාර පීඨ ශිෂ්‍ය සංගමය\nමොරටුව විශ්වවිද්‍යාලය" },
            {
                type: "paragraph",
                text: "Many amazing memories were captured during the Hanthana trip of 24 batch of the Moratuwa Business Faculty on the 24th of January, 2026. A successful beginning to a promising year, strengthening the bonds of brotherhood. ❤"
            },
            { type: "paragraph", text: "Business Faculty Students' Union\nUniversity of Moratuwa." },
            {
                type: "link",
                label: "View the full album on Facebook",
                url: "https://www.facebook.com/share/p/1DW9LVobGK/?mibextid=wwXIfr"
            }
        ],
        source: { platform: "facebook", url: "https://www.facebook.com/share/p/1DW9LVobGK/?mibextid=wwXIfr" },
        reviewed: true,
        showOnHome: true
    },
    {
        slug: "sarasavi-panhida-2025",
        title: "සරසවි පන්හිඳ 2025",
        isoDate: "2025-04-08",
        isoEndDate: "2025-04-11",
        status: "completed",
        location: "Bandarawela & Mullaitivu",
        summary: "අධ්‍යාපනයේ වසන්තය ගෙනයන්නට, 'සරසවියක් වන්නට, සරසවියෙන් සවියක්' අධ්‍යාපනික සත්කාරය.",
        icon: "file",
        cover: null,
        gallery: [],
        blocks: [
            { type: "heading", text: "සරසවි පන්හිඳ 2025" },
            {
                type: "paragraph",
                text: "හීන පොදිබැඳුණු ජීවිත මිටියාවත්වලට,\nඅධ්‍යාපනයේ වසන්තය ගෙනයන්නට,\nසවියක්-අත්වැලක් වූ,\nඅනේක-නෙක විධ,\nඋපකාර-සත්කාරයන්ට,\nසියදහස්වාරයක් තුතියි!"
            },
            {
                type: "paragraph",
                text: "ඒ අංකුර ජීවිත මතුයම් දිනක,\nහැඩී-වැඩී රූස්ස ගස් ලෙසින,\nසෙවන-සිසිලස උදාකරමින්,\nතනා නිමවයි අප පැතූ හෙටදින!"
            },
            {
                type: "paragraph",
                text: "\"සරසවියක් වන්නට, සරසවියෙන් සවියක්\" යන තේමාව යටතේ මොරටුව විශ්වවිද්‍යාලයීය ව්‍යාපාර පීඨ ශිෂ්‍ය සංගමය විසින් සංවිධානය කළ \"සරසවි පන්හිඳ\" අධ්‍යාපනික සත්කාරය පසුගියදා සාර්ථකව නිමාවිය."
            },
            {
                type: "paragraph",
                text: "2025 උසස්පෙළ විභාගය සඳහා සිංහල සහ ඉංග්‍රීසි මාධ්‍යයෙන් මුහුණදෙන සොයුරු සොයුරියන් වෙනුවෙන් අප්‍රේල් 08 සහ 09 යන දෙදින තුළ බණ්ඩාරවෙල මධ්‍ය විද්‍යාලයේදී මෙන්ම, දෙමළ මාධ්‍යයෙන් මුහුණ දෙන සොයුරු සොයුරියන් වෙනුවෙන් අප්‍රේල් 09 සහ 11 යන දෙදින තුළ මුලතිව් උදයාර්කාඩු මහා විද්‍යාලය තුළදී, සොයුරු සොයුරියන් සියයකට අධික ප්‍රමාණයකගේ සහභාගීත්වයෙන් යුතුව \"සරසවි පන්හිඳ\" අධ්‍යාපනික සත්කාරය සාර්ථකව පැවැත්වුණි."
            },
            {
                type: "paragraph",
                text: "පුංචි හිත්වල, විසල් සිහින විචිත්‍රවත් කරන්නට සරසවි පන්හිඳට නන් අයුරින් සවියක් වූ සියලු දෙනාටමත්, මොරටුව විශ්වවිද්‍යාලයේ ව්‍යාපාර පීඨයේ සියලුම සොයුරු සොයුරියන්ටත් අපගේ කෘතඥපූර්වක ස්තූතිය!"
            },
            { type: "paragraph", text: "තවත් මෙවැනි අධ්‍යාපනික සත්කාරයක් සමඟින් නුදුරේම මුණගැසෙමු." },
            { type: "paragraph", text: "ව්‍යාපාර පීඨ ශිෂ්‍ය සංගමය\nමොරටුව විශ්වවිද්‍යාලය." },
            { type: "divider" },
            { type: "heading", text: "பல்கலைக்கழக பன்ஹிந்த 2025" },
            {
                type: "paragraph",
                text: "கனவுகளில் சிக்கிய வாழ்க்கையின் பள்ளத்தாக்குகளுக்கு,\nகல்வியின் வசந்தத்தை கொண்டு வர,\nஒரு வலிமை - ஒரு உதவி கரம்,\nபல, பல வழிகளில்,\nஉதவியாளர்களுக்கு,\nநூறாயிரம் முறை நன்றி!"
            },
            {
                type: "paragraph",
                text: "அந்த துளிர்க்கும் வாழ்க்கை ஒரு நாள் வெளிப்படும்,\nஅழகான மரங்கள் போல் வளர்ந்து,\nநிழலையும் குளிர்ச்சியையும் தருகிறது,\nநாம் விரும்பும் நாளை இறுதியாக வந்துவிட்டது!"
            },
            {
                type: "paragraph",
                text: "\"பல்கலைக்கழகமாக மாறுவதற்கு பல்கலைக்கழகத்தில் இருந்து பலம்\" என்ற தொனிப்பொருளில் மொரட்டுவ பல்கலைக்கழகத்தின் வணிக பீட மாணவர் ஒன்றியத்தினால் ஏற்பாடு செய்யப்பட்ட \"பல்கலைக்கழக பன்ஹிந்த\" கல்வி நிகழ்வு அண்மையில் வெற்றிகரமாக நிறைவுற்றது."
            },
            {
                type: "paragraph",
                text: "2025ஆம் ஆண்டுக்கான உயர்தரப் பரீட்சைக்கு சிங்கள மொழி மற்றும் ஆங்கில மொழி மூலமும், தமிழ் மொழி மூலமும் நூற்றுக்கணக்கான சிங்கள தமிழ்ச் சகோதர சகோதரிகளுக்கான \"சரசவி பன்ஹிந்த\" கல்வி நிகழ்வு ஏப்ரல் 08 மற்றும் 09 ஆம் திகதிகளில் பண்டாரவளை மத்திய கல்லூரியிலும், 09 மற்றும் 11 ஆம் திகதிகளில் உடையார்கட்டு மகா வித்தியாலயத்திலும் சிறப்பாக நடைபெற்றது."
            },
            {
                type: "paragraph",
                text: "சிறிய மனங்களில் பெரிய கனவுகளை நனவாக்க பல்கலைக்கழக சமூகத்திற்கு பல்வேறு வழிகளில் பலமாக விளங்கும் அனைவருக்கும் மற்றும் மொரட்டுவைப் பல்கலைக்கழக வணிகவியல் பீட சகோதர சகோதரிகள் அனைவருக்கும் எமது மனமார்ந்த நன்றிகள்!"
            },
            { type: "paragraph", text: "இது போன்ற மற்றொரு கல்வி நிகழ்வுடன் விரைவில் சந்திப்போம்." },
            { type: "paragraph", text: "வணிகபீட மாணவர் சங்கம்\nமொரட்டுவ பல்கலைக்கழகம்." },
            {
                type: "link",
                label: "View more photos on Facebook",
                url: "https://www.facebook.com/share/p/1Ap6F9neTS/"
            }
        ],
        source: { platform: "facebook", url: "https://www.facebook.com/share/p/1Ap6F9neTS/" },
        reviewed: true,
        showOnHome: true
    },
    {
        slug: "bfsu-cricket-match-2025",
        title: "BFSU Cricket Match 2025",
        isoDate: null,
        status: "completed",
        location: "University Ground",
        summary: "The annual inter-batch cricket tournament full of excitement and sportsmanship.",
        icon: "users",
        cover: null,
        gallery: [],
        blocks: [
            {
                type: "paragraph",
                text: "The highly anticipated BFSU Cricket Match 2025 concluded with thrilling performances from all batches."
            }
        ],
        source: null,
        reviewed: true,
        showOnHome: true
    },
    {
        slug: "kodu-heena",
        title: "Kodu Heena",
        isoDate: null,
        status: "completed",
        location: "UoM Premises",
        summary: "A special evening dedicated to performing arts and musical excellence.",
        icon: "heart",
        cover: null,
        gallery: [],
        blocks: [
            {
                type: "paragraph",
                text: "Kodu Heena brought the faculty together for a breathtaking evening of music, drama, and extraordinary performances."
            }
        ],
        source: null,
        reviewed: true,
        showOnHome: true
    },
    {
        slug: "wasath-hiru-mangalyaya-2025",
        title: "වසත් හිරු මංගල්‍යය 2025",
        isoDate: "2025-05-01",
        status: "completed",
        location: "Faculty Premises",
        summary: "නැටුම්, ගැයුම්, වැයුම් මැද අවුරුදු සිරි සමරමින්, සතුට සහ සිනහව පිරුණු සොඳුරු මතකයන්...",
        icon: "calendar",
        cover: null,
        gallery: [],
        blocks: [
            { type: "paragraph", text: "🌞🌞 වසත් හිරු මංගල්‍යය 2025 🌞🌞", bold: true },
            {
                type: "paragraph",
                text: "පසුගිය මැයි මස පළමුවැනි දින ව්‍යාපාර පීඨ ශිෂ්‍ය සංගමය විසින් සංවිධානය කළ වසත් හිරු මංගල්‍යය 2025 සාර්ථකව නිමා විය."
            },
            {
                type: "paragraph",
                text: "නැටුම්, ගැයුම්, වැයුම් මැද අවුරුදු සිරි සමරමින්, සතුට සහ සිනහව පිරුණු සොඳුරු මතකයන් සනිටුහන් වූ මොහොත මෙසේ විය......."
            },
            { type: "paragraph", text: "ව්‍යාපාර පීඨ ශිෂ්‍ය සංගමය\nමොරටුව විශ්වවිද්‍යාලය" },
            {
                type: "link",
                label: "View more photos on Facebook",
                url: "https://www.facebook.com/share/p/1B9HzirGrd/"
            }
        ],
        source: { platform: "facebook", url: "https://www.facebook.com/share/p/1B9HzirGrd/" },
        reviewed: true,
        showOnHome: true
    },
    {
        slug: "iced-coffee-dansala-2025",
        title: "Iced Coffee දන්සල'2025",
        isoDate: "2025-07-31",
        status: "completed",
        location: "University Premises",
        summary: "The Business Faculty organized its first-ever Iced Coffee Dansala, successfully bringing the community together.",
        icon: "coffee",
        cover: null,
        gallery: [],
        blocks: [
            {
                type: "paragraph",
                text: "මොරටුව විශ්වවිද්‍යාලයීය ව්‍යාපාර පීඨ සහෝදරත්වය විසින් සංවිධානය කරනු ලැබූ Iced Coffee දන්සල'2025, ජූලී මස 31 වන දින ඉතා සාර්ථක අයුරින් පවත්වනු ලැබීය."
            },
            {
                type: "paragraph",
                text: "අප ව්‍යාපාර පීඨය විසින් ප්‍රථම වරට පවත්වනු ලැබු මෙම කර්තව්‍යයේ සංවිධායක කටයුතු 24 කණ්ඩායම විසින් සිදුකරනු ලැබූ අතර, පීඨයේ සියලු සිසුන්ගේ සහයෝගය ද ඇතිව එදින කටයුතු මෙසේ සාර්ථකව දිගහැරන ලදී."
            },
            { type: "paragraph", text: "ව්‍යාපාර පීඨ ශිෂ්‍ය සංගමය\nමොරටුව විශ්වවිද්‍යාලය" },
            {
                type: "link",
                label: "View the full album on Facebook",
                url: "https://www.facebook.com/share/p/1GkgHs59Dv/"
            }
        ],
        source: { platform: "facebook", url: "https://www.facebook.com/share/p/1GkgHs59Dv/" },
        reviewed: true,
        showOnHome: true
    }
    ];
