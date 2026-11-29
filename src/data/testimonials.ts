/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  BhummiVastu — Testimonials Data File
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *  HOW TO ADD A GOOGLE REVIEW
 *  ──────────────────────────
 *  1. Open Google Maps / Google Business Profile for BhummiVastu.
 *  2. Find the review you want to import.
 *  3. Copy the following fields and paste them as a new entry in the
 *     `testimonials` array below, following the format shown.
 *
 *  REQUIRED FIELDS (copy exactly from Google)
 *  ───────────────────────────────────────────
 *  name       → Reviewer's display name on Google
 *  rating     → Star rating given (1–5)
 *  date       → Date of review  e.g. "March 2024"  or "April 2025"
 *  text       → Full review text (paste verbatim)
 *
 *  OPTIONAL FIELDS (fill in manually after copy-paste)
 *  ─────────────────────────────────────────────────────
 *  service    → Service(s) used. Single service OR multiple as an array.
 *               Single:   service: "Residential Vastu"
 *               Multiple: service: ["Residential Vastu", "IT Career Astrology"]
 *               Choose from:
 *                 "Residential Vastu"
 *                 "Commercial Vastu"
 *                 "Industrial Vastu"
 *                 "Astro-Vastu (Homes)"
 *                 "Astro-Vastu (Commercial)"
 *                 "IT Career Astrology"
 *                 "Personal Life Astrology"
 *                 "Prashna Kundali"
 *  location   → City / area of the reviewer  e.g. "Whitefield, Bangalore"
 *  featured   → Set to `true` for top reviews to highlight on homepage
 *               (keep featured count to 3–5 at most)
 *  initials   → 1–2 letter avatar fallback. Auto-derived from name if omitted.
 *
 *  COPY-PASTE TEMPLATE (one review — single service)
 *  ──────────────────────────────────────────────────
 *  {
 *    name:     '',          // Reviewer name from Google
 *    rating:   5,           // Stars: 1 | 2 | 3 | 4 | 5
 *    date:     '',          // e.g. 'March 2025'
 *    text:     '',          // Full review text
 *    service:  '',          // Optional — one service
 *    location: '',          // Optional — city/area
 *    featured: false,       // true = show on homepage
 *    initials: '',          // Optional — auto-generated if blank
 *  },
 *
 *  COPY-PASTE TEMPLATE (one review — multiple services)
 *  ──────────────────────────────────────────────────────
 *  {
 *    name:     '',
 *    rating:   5,
 *    date:     '',
 *    text:     '',
 *    service:  ['Residential Vastu', 'IT Career Astrology'],  // array for multiple
 *    location: '',
 *    featured: false,
 *    initials: '',
 *  },
 *
 * ─────────────────────────────────────────────────────────────────────────────
 */

export interface Testimonial {
  name: string;
  rating: 1 | 2 | 3 | 4 | 5;
  date: string;
  text: string;
  service?: string | string[];
  location?: string;
  featured?: boolean;
  /** Internal quality order; lower numbers are stronger testimonials. */
  rank?: number;
  /** Short themes paraphrased from the review text. */
  highlights?: string[];
  initials?: string;
}

/**
 * Paste Google Business reviews here.
 * Newest review first (reverse chronological).
 */
export const testimonials: Testimonial[] = [
  {
    name: 'Rebecca',
    rating: 5,
    date: 'November 2026',
    text: `I recently had an online AstroVastu consultation with Minu Ji, and I absolutely loved the experience! As an Italian living in Italy, I was looking for a knowledgeable and experienced professional in this field. Choosing Minu Ji turned out to be absolutely the right decision! She is incredibly polite, kind and highly professional. Her knowledge and expertise are truly fascinating, and I could listen to her for hours! She explains everything with great care and dedication. What I particularly appreciated is how much she genuinely cares about her clients' satisfaction. She pays attention to every detail and provides a truly comprehensive service, from the initial consultation to the detailed Zoom report and the follow-up sessions afterwards. I really feel supported throughout the entire process. I really recommend Minu Ji not only to clients in India but also to International clients. Even from abroad, the whole experience was extremely rewarding. Thank you, Minu Ji, for such a wonderful experience!`,
    service: 'Online Astro-Vastu',
    location: 'Italy',
    featured: true,
    rank: 3,
    highlights: ['International client', 'Clear explanations', 'Detailed Zoom report', 'Follow-up support'],
  },
  {
    name: 'Nitu Singh',
    rating: 5,
    date: 'October 2026',
    text: `The overall experience was truly enriching and personalised. The Vastu recommendations were explained in great detail, with clear guidance and continuous support throughout the process of implementing the suggested remedies. The personal attention and hands-on assistance made the entire experience smooth, reassuring, and worthwhile.`,
    service: 'Residential Vastu',
    featured: true,
    rank: 2,
    highlights: ['Detailed guidance', 'Hands-on support', 'Personalised experience'],
  },
  {
    name: 'Poulami Putatunda',
    rating: 5,
    date: 'October 2026',
    text: `Review for Minu Saini – Vastu Consultant I had an excellent experience working with Minu Saini as our Vastu consultant. She is incredibly knowledgeable, patient, and genuinely committed to helping her clients. Minu ji took the time to understand our home layout and personal concerns in detail. Her explanations were simple, practical, and rooted in deep Vastu expertise. The remedies she suggested are easy to implement and once we implement them, we hope they will bring positive changes in the energy of our living space. What stood out most was her professionalism and willingness to answer all our questions thoroughly. She made us feel confident and supported throughout the process. I highly recommend Minu Saini to anyone seeking authentic and effective Vastu guidance. Her insights have truly helped bring balance and positivity into our home and daily life.`,
    service: 'Residential Vastu',
    featured: true,
    rank: 1,
    highlights: ['Patient expertise', 'Practical remedies', 'Thorough answers'],
  },
  {
    name: 'jitendra ji kashi vishwanath mandir',
    rating: 5,
    date: 'June 2026',
    text: `मई 2026 में आचार्य मीनू सैनी (BhummiVastu) की काशी यात्रा के दौरान उनसे अचानक मुलाकात हुई। ज्योतिष और वास्तु पर उनकी असाधारण पकड़ देखकर मैं बहुत प्रभावित हुआ और उनसे तुरंत एक गहरा जुड़ाव (Instant connect) महसूस हुआ। जब मैंने उनसे अपने लिए परामर्श लिया, तो उन्होंने मेरे भूतकाल की घटनाओं और व्यवहार के पैटर्न्स की जो गणना की, वह बेहद सटीक थी। उन्होंने जीवन के उन पहलुओं को सामने रखा जिन पर मेरा ध्यान कभी गया ही नहीं था। इसके साथ ही भविष्य को लेकर उनका मार्गदर्शन और दी गई सलाह बहुत व्यावहारिक है। उनके बताए उपाय (Remedies) बेहद सरल और करने में आसान हैं, जिनका सकारात्मक असर भी दिखने लगा है। मीनू जी स्वभाव से बेहद प्रोफेशनल हैं और भविष्यवाणियों के मामले में उनका ज्ञान अद्भुत है। सही और सटीक मार्गदर्शन के लिए उनका बहुत-बहुत धन्यवाद!

(Translated by Google) I met Acharya Meenu Saini (BhummiVastu) during her visit to Kashi in May 2026. I was impressed by her exceptional grasp of astrology and Vastu and felt an instant connection with her. When I consulted her, her calculations of my past events and behavior patterns were extremely accurate. She revealed aspects of my life that I had never noticed. Furthermore, her guidance and advice regarding the future are very practical. The remedies she suggests are simple and easy to implement, and their positive effects are already visible. Meenu is extremely professional by nature and her knowledge of predictions is astounding. Thank you very much for her accurate and precise guidance!`,
    service: 'Astrology and Vastu',
    featured: false,
    rank: 7,
    highlights: ['Accurate insights', 'Practical guidance', 'Simple remedies'],
  },
  {
    name: 'Nehha A Sehgal',
    rating: 5,
    date: 'June 2026',
    text: `We are truly grateful for the guidance and astrology remedies recommended by Minu Saini.Her deep understanding of Birth stars , energy principles, combined with practical and effective remedies, has brought remarkable stability and positivity into the challenges faced in past .Since following the suggested changes, we have experienced noticeable improvements in various aspects of our lives — from enhanced focus and performance & professional growth, and increase in finances.
Minu’s recommendations have truly worked for us and has brought remarkable stability.`,
    service: 'Astrology reading',
    location: 'Whitefield, Bangalore',
    featured: false,
    rank: 9,
    highlights: ['Practical remedies', 'Professional growth', 'Positive changes'],
  },
  {
    name: 'Anima Dayal',
    rating: 5,
    date: 'June 2026',
    text: `I had a wonderful experience with dear Meenu.She was extremely knowledgeable and explained everything clearly.Her insights were accurate and thoughtful.She listened patiently to all my concerns.I appreciated the full attention she gave throughout the consultation.She took ample time to answer every question in detail.Her guidance was practical, positive, and easy to understand.I felt comfortable and respected during the entire session.Her professionalism and expertise were truly impressive.
I highly recommend her to anyone seeking genuine and helpful astrological advice.`,
    service: 'Astrology reading',
    location: 'Aligarh, Uttar Pradesh',
    featured: false,
    rank: 10,
    highlights: ['Patient listening', 'Clear explanations', 'Detailed guidance'],
  },
  {
    name: 'Preeti Avasthi',
    rating: 5,
    date: 'April 2026',
    text: `Recently got a consultation from Minu Malik. She is extremely professional and provides a comfort to have an open discussion about concerns/ Placements at home. It was really great to learn so many aspect of my sweet home 🏠.
Her deep analysis on my floor plan and few corrective suggestions are a key take aways.The amount of time and honest advice that she has provided are truly reason we should consult her for a generic home review🏠 !!Thanks !`,
    service: 'Residential Vastu',
    location: 'Whitefield, Bangalore',
    featured: false,
    rank: 6,
    highlights: ['Floor-plan analysis', 'Honest advice', 'Actionable suggestions'],
  },
  {
    name: 'Monika Madan',
    rating: 5,
    date: 'March 2026',
    text: 'Rated 5 stars; no written comment.',
    featured: false,
    rank: 19,
  },
  {
    name: 'Snigdhaa Ritesh',
    rating: 5,
    date: 'February 2026',
    text: `Acharya Minu Malik is very competent and have vast knowledge about the subject.
Her consultation, guidance and personal touch is par excellence.`,
    service: 'Residential Vastu',
    location: 'Lucknow, Uttar Pradesh',
    featured: false,
    rank: 11,
    highlights: ['Vastu knowledge', 'Personal guidance'],
  },
  {
    name: 'Deepak Srivastava',
    rating: 5,
    date: 'November 2025',
    text: 'Rated 5 stars; no written comment.',
    featured: false,
    rank: 17,
  },
  {
    name: 'Radha Goel',
    rating: 5,
    date: 'July 2025',
    text: `I highly recommend Minu Mam for home vastu.She has in depth knowledge of vastu. The way she explained and answered all the queries with patience is commendable.i connected with her related to home vastu and she really helped me in understanding the vastu details of a house .I am fully satisfied with her and the trust level has made.thank you Minu Mam for the great job.🙏`,
    service: 'Residential Vastu',
    location: 'Whitefield, Bangalore',
    featured: false,
    rank: 14,
    highlights: ['Patient answers', 'Vastu expertise', 'Trustworthy support'],
  },
  {
    name: 'Akash Sehgal',
    rating: 5,
    date: 'June 2025',
    text: `We are truly grateful for the guidance and support extended by Minu Saini as our Vastu consultant. Her deep understanding of Vastu principles, combined with practical and effective remedies, has brought remarkable stability and positivity into our home.Since following the suggested changes, we have experienced noticeable improvements in various aspects of our lives — from enhanced focus and performance in education to professional growth, and increased financial stability. The shift in overall energy within the house has been genuinely uplifting.
What sets Minu Saini apart from others is not just her knowledge but also her calm, solution-oriented approach and ability to explain things in a simple, actionable manner. Minu’s recommendations have truly worked for us and I value her support.
We sincerely thank Minu for being an important part of our journey towards harmony, progress, and prosperity.`,
    service: ['Astro-Vastu (Homes)', 'Astrology reading'],
    location: 'Whitefield, Bangalore',
    featured: true,
    rank: 4,
    highlights: ['Practical remedies', 'Clear guidance', 'Positive changes'],
  },
  {
    name: 'Renu Singh',
    rating: 5,
    date: 'June 2025',
    text: `I had a truly wonderful experience with Minu and I’m so glad I chose her for Vastu consultation. Her deep knowledge and patient approach really stood out. She took the time to understand my needs, explained everything clearly, and provided practical, easy-to-implement suggestions without forcing any major changes.

What I appreciated most was her balanced and thoughtful guidance. It wasn’t just about directions and placements—it felt like she genuinely cared about bringing peace and positive energy into our home.

Since implementing her advice, I’ve noticed a shift in the overall atmosphere—more clarity and a general feeling of well-being. I highly recommend Minu to anyone seeking honest and effective Vastu guidance. A truly enriching experience!`,
    service: 'Residential Vastu',
    location: 'Whitefield, Bangalore',
    featured: true,
    rank: 5,
    highlights: ['Easy-to-implement advice', 'Patient approach', 'Balanced guidance'],
  },
  {
    name: 'Kushagra Gupta',
    rating: 5,
    date: 'June 2025',
    text: 'Great service!\n',
    service: ['IT Career Astrology', 'Residential Vastu'],
    location: 'Koramangala, Bangalore',
    featured: false,
    rank: 15,
    highlights: ['Helpful service'],
  },
  {
    name: 'Garima J. Saini',
    rating: 5,
    date: 'June 2025',
    text: `Awesome experience..
She researched and spend time on my questions to justify everything nicely and systematically.`,
    service: 'Residential Vastu',
    location: 'Noida, Uttar Pradesh',
    featured: false,
    rank: 12,
    highlights: ['Thorough research', 'Systematic answers'],
  },
  {
    name: 'Banasree Das',
    rating: 5,
    date: 'May 2025',
    text: `Thank you so much, very useful and helpful tips.
It helped me overcome many chalenges.
She explained in very simple and detailed terms.
I recomend to everyone else.`,
    service: 'Residential Vastu',
    location: 'Whitefield, Bangalore',
    featured: false,
    rank: 16,
    highlights: ['Simple explanations', 'Useful tips', 'Helpful guidance'],
  },
  {
    name: 'Priyanka Teotia',
    rating: 5,
    date: 'May 2025',
    text: `Minu ji is incredibly knowledgeable and insightful.
Her guidance brought balance and positivity to my home and life.
Professional, genuine, and deeply experienced — truly a trusted Vastu consultant.`,
    service: 'Residential Vastu',
    location: 'Whitefield, Bangalore',
    featured: false,
    rank: 13,
    highlights: ['Knowledgeable guidance', 'Home and life balance'],
  },
  {
    name: 'Sonal Mohan',
    rating: 5,
    date: 'May 2025',
    text: `I got the astrology consultation from them.
A job well done, very thorough and detailed!
Thank you!`,
    service: 'Astrology',
    location: 'Noida, Uttar Pradesh',
    featured: false,
    rank: 18,
    highlights: ['Thorough consultation', 'Detailed guidance'],
  },
  {
    name: 'Vandana Pathak',
    rating: 5,
    date: 'May 2025',
    text: 'Rated 5 stars; no written comment.',
    featured: false,
    rank: 20,
  },
  {
    name: 'GAURI PUROHIT',
    rating: 5,
    date: 'May 2025',
    text: `With BhummiVastus guidance I could bring positive changes in my life and in my relationships.
Thank you very much 🙏🙏`,
    service: 'Residential Vastu',
    location: 'Whitefield, Bangalore',
    featured: false,
    rank: 8,
    highlights: ['Positive life changes', 'Relationship support'],
  },
];

/**
 * Utility helpers — used by the testimonials page and homepage widget.
 */

/** Returns featured testimonials in internal quality-rank order. */
export const featuredTestimonials = testimonials
  .filter((t) => t.featured)
  .sort((a, b) => (a.rank ?? Number.MAX_SAFE_INTEGER) - (b.rank ?? Number.MAX_SAFE_INTEGER));

/** Total count of all testimonials in this file. */
export const totalReviews = testimonials.length;

/** Average rating (rounded to 1 decimal). */
export const averageRating =
  Math.round((testimonials.reduce((sum, t) => sum + t.rating, 0) / testimonials.length) * 10) / 10;

/** Get initials from a name string (max 2 characters). */
export function getInitials(name: string, override?: string): string {
  if (override) return override.slice(0, 2).toUpperCase();
  const parts = name.trim().split(' ');
  return parts.length >= 2 ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase() : name.slice(0, 2).toUpperCase();
}

/** Normalise service to always be an array (handles string | string[] | undefined). */
export function serviceList(service?: string | string[]): string[] {
  if (!service) return [];
  return Array.isArray(service) ? service : [service];
}

/** Map rating to a Tailwind accent colour class. */
export function ratingColor(rating: number): string {
  if (rating >= 5) return 'text-amber-500';
  if (rating >= 4) return 'text-yellow-400';
  if (rating >= 3) return 'text-orange-400';
  return 'text-red-400';
}
