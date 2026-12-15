/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { Globe } from 'lucide-react';

export type LanguageCode = 'en' | 'si' | 'ta';

export interface Translations {
  nav: Record<string, string>;
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    applyCta: string;
    whatsappCta: string;
    trust: { label: string; sub: string }[];
  };
  flagship: {
    eyebrow: string;
    title: string;
    subtitle: string;
    visaTitle: string;
    visaDesc: string;
    visaLink: string;
    visaBtn: string;
    flightTitle: string;
    flightDesc: string;
    flightLink: string;
    flightBtn: string;
    exploreAll: string;
  };
  showcase: {
    eyebrow: string;
    title: string;
    subtitle: string;
    processingLabel: string;
    routeLabel: string;
    verifiedTag: string;
    checklistCta: string;
  };
  checklist: {
    eyebrow: string;
    title: string;
    subtitle: string;
    progressLabel: string;
    resetLabel: string;
    faqTitle: string;
    faqSubtitle: string;
    items: { id: string; title: string; detail: string; requiredFor: string }[];
    faqs: { q: string; a: string }[];
  };
  officeMap: {
    title: string;
    subtitle: string;
    directionsCta: string;
    loading: string;
    fallbackNote: string;
  };
  footer: {
    tagline: string;
    quickLinks: string;
    directContact: string;
    newsletter: string;
    newsletterDesc: string;
    subscribeBtn: string;
    subscribedMsg: string;
  };
}

const TRANSLATIONS: Record<LanguageCode, Translations> = {
  en: {
    nav: {
      home: 'Home',
      'ticket-booking': 'Visas & Tickets',
      packages: 'Packages',
      destinations: 'Destinations',
      services: 'Services',
      about: 'About',
      gallery: 'Gallery',
      contact: 'Contact',
      admin: 'Admin Portal',
    },
    hero: {
      badge: 'GCC Employment Visas & Flight Ticket Specialists',
      title: 'Your Trusted Agency for GCC Work Visas & Flight Bookings',
      subtitle:
        'Specialized employment visa processing for UAE, Saudi Arabia, Qatar, Oman, Bahrain, and Kuwait, alongside instant international airline ticketing and Sri Lanka luxury tours.',
      applyCta: 'Apply for GCC Work Visa',
      whatsappCta: 'Contact via WhatsApp',
      trust: [
        { label: 'UAE & KSA', sub: 'Work Visa Stamping' },
        { label: 'Instant', sub: 'Flight Ticket Booking' },
        { label: 'Qatar & Oman', sub: 'Employment Permits' },
        { label: '24/7', sub: 'WhatsApp Assistance' },
      ],
    },
    flagship: {
      eyebrow: 'Flagship Services',
      title: 'GCC Employment Visas & Flight Ticket Bookings',
      subtitle:
        'We specialize in reliable, fast-track work visa processing for all GCC nations and best-rate international airline ticket reservations.',
      visaTitle: 'GCC Country Work Visas',
      visaDesc:
        'Complete, verified work visa processing and documentation for all GCC countries: United Arab Emirates (UAE), Saudi Arabia (KSA), Qatar, Oman, Bahrain, and Kuwait.',
      visaLink: 'View Visa Details',
      visaBtn: 'Inquire Visa via WhatsApp',
      flightTitle: 'Flight Ticket Bookings',
      flightDesc:
        'Book international and domestic flight tickets instantly with AL Tawi Travels. We specialize in discounted one-way and return airfares for GCC work visa holders, expats, and holiday travelers.',
      flightLink: 'Book Ticket Online',
      flightBtn: 'Book Ticket via WhatsApp',
      exploreAll: 'Explore All GCC Visa & Flight Services',
    },
    showcase: {
      eyebrow: 'Verified Track Record',
      title: 'Recent GCC Visa & Departure Successes',
      subtitle:
        'SLBFE-licensed foreign employment documentation (Lic. No: L L NO 2465) and smooth airport departures from Colombo (CMB) to the Gulf.',
      processingLabel: 'Processing',
      routeLabel: 'Departure',
      verifiedTag: 'Verified Approval',
      checklistCta: 'Open GCC Document Checklist & FAQ',
    },
    checklist: {
      eyebrow: 'Applicant Preparation',
      title: 'GCC Work Visa Document Checklist & FAQ',
      subtitle:
        'Check off your documents below before visiting our Kurunagala office or submitting your file via WhatsApp.',
      progressLabel: 'Readiness',
      resetLabel: 'Reset Checklist',
      faqTitle: 'Frequently Asked Questions',
      faqSubtitle: 'Clear answers about SLBFE registration, medical checks, and worker airfares.',
      items: [
        {
          id: 'passport',
          title: 'Original Passport (Minimum 6+ Months Validity)',
          detail: 'Ensure at least 2 blank pages and undamaged biometric data page.',
          requiredFor: 'All GCC Countries',
        },
        {
          id: 'police',
          title: 'Police Clearance Certificate (PCC)',
          detail: 'Recent Sri Lanka Police HQ clearance certificate; Ministry of Foreign Affairs attestation if required.',
          requiredFor: 'KSA, Qatar, Kuwait, Oman',
        },
        {
          id: 'medical',
          title: 'GAMCA / Wafid Medical Fitness Report',
          detail: 'Approved medical test at an accredited Wafid center prior to embassy visa stamping.',
          requiredFor: 'All GCC Employment Visas',
        },
        {
          id: 'contract',
          title: 'Signed Employment Offer / Qiwa or MOHRE Contract',
          detail: 'Employer-issued job offer or electronic contract matching the designated occupation.',
          requiredFor: 'UAE, KSA, Qatar, Bahrain',
        },
        {
          id: 'slbfe',
          title: 'SLBFE Registration & Final Approval',
          detail: 'Mandatory Sri Lanka Bureau of Foreign Employment registration processed via AL Tawi Travels (Lic. L L NO 2465).',
          requiredFor: 'Mandatory SL Departure',
        },
        {
          id: 'photos',
          title: 'Passport-Size Photos (White Background) & Certificates',
          detail: '6 recent white-background photos plus attested trade/educational certificates where applicable.',
          requiredFor: 'Visa Stamping & ID',
        },
      ],
      faqs: [
        {
          q: 'How can I verify AL Tawi Travels is government approved?',
          a: 'AL Tawi Travels operates as a Sri Lanka Bureau of Foreign Employment (SLBFE) approved foreign employment agency under License No: L L NO 2465 at 48/1/1, First Floor, Dambulla Road, Kurunagala.',
        },
        {
          q: 'How long does GCC employment visa stamping usually take?',
          a: 'Once your employer permit, GAMCA/Wafid medical, and police clearance are ready, stamping typically completes within 10 to 21 working days depending on the destination country.',
        },
        {
          q: 'Do GCC work visa holders receive extra baggage allowance on flights?',
          a: 'Yes. We arrange special worker and expat airfares with Emirates, Saudia, Qatar Airways, Etihad, and SriLankan Airlines that frequently include 35kg–40kg baggage allowances.',
        },
        {
          q: 'Can I submit my documents remotely or do I need to visit Kurunagala?',
          a: 'You can send initial scans of your passport and offer letter via WhatsApp (+94 77 414 2153) for free pre-verification, then visit our Dambulla Road, Kurunagala office for final signing and SLBFE clearance.',
        },
      ],
    },
    officeMap: {
      title: 'Visit Our Kurunagala Office',
      subtitle: '48/1/1, First Floor, Dambulla Road, Kurunagala · Govt. Approved Agency (Lic. L L NO 2465)',
      directionsCta: 'Open Directions in Google Maps',
      loading: 'Locating Kurunagala office on Google Maps...',
      fallbackNote: 'Interactive map is ready via Google Maps directions below.',
    },
    footer: {
      tagline:
        'Your trusted partner for GCC employment visas, international flight ticketing, and bespoke Sri Lanka travel experiences.',
      quickLinks: 'Quick Links',
      directContact: 'Direct Contact',
      newsletter: 'Travel Newsletter',
      newsletterDesc:
        'Subscribe for GCC visa updates, worker flight fare alerts, and Sri Lanka travel deals.',
      subscribeBtn: 'Subscribe Now',
      subscribedMsg: 'Thank you! You are subscribed to AL Tawi updates.',
    },
  },
  si: {
    nav: {
      home: 'මුල් පිටුව',
      'ticket-booking': 'වීසා සහ ගුවන් ටිකට්',
      packages: 'සංචාරක පැකේජ',
      destinations: 'ගමනාන්ත',
      services: 'අපගේ සේවා',
      about: 'අප ගැන',
      gallery: 'ගැලරිය',
      contact: 'සම්බන්ධ වන්න',
      admin: 'පරිපාලක',
    },
    hero: {
      badge: 'GCC රැකියා වීසා සහ ගුවන් ටිකට්පත් විශේෂඥයෝ',
      title: 'GCC රැකියා වීසා සහ ගුවන් ටිකට්පත් සඳහා ඔබේ විශ්වාසනීය නියෝජිතායතනය',
      subtitle:
        'UAE, සෞදි අරාබිය, කටාර්, ඕමාන්, බහරේන් සහ කුවේට් රැකියා වීසා කටයුතු, ජාත්‍යන්තර ගුවන් ටිකට්පත් වෙන්කරවා ගැනීම සහ ශ්‍රී ලංකා සංචාරක සේවා.',
      applyCta: 'GCC රැකියා වීසා අයදුම් කරන්න',
      whatsappCta: 'WhatsApp හරහා සම්බන්ධ වන්න',
      trust: [
        { label: 'UAE & KSA', sub: 'රැකියා වීසා මුද්‍රා තැබීම' },
        { label: 'ක්ෂණික', sub: 'ගුවන් ටිකට්පත් වෙන්කිරීම' },
        { label: 'Qatar & Oman', sub: 'රැකියා බලපත්‍ර' },
        { label: '24/7', sub: 'WhatsApp සහාය' },
      ],
    },
    flagship: {
      eyebrow: 'ප්‍රධාන සේවාවන්',
      title: 'GCC රැකියා වීසා සහ ගුවන් ටිකට්පත් වෙන්කිරීම්',
      subtitle:
        'සියලුම මැදපෙරදිග රටවල් සඳහා විශ්වාසනීය වීසා සේවා සහ අඩුම ගාස්තු යටතේ ගුවන් ටිකට්පත්.',
      visaTitle: 'GCC රටවල රැකියා වීසා',
      visaDesc:
        'UAE, සෞදි අරාබිය, කටාර්, ඕමාන්, බහරේන් සහ කුවේට් සඳහා සම්පූර්ණ රැකියා වීසා සහ ලේඛන සහතික කිරීමේ සේවා.',
      visaLink: 'වීසා විස්තර බලන්න',
      visaBtn: 'WhatsApp හරහා විමසන්න',
      flightTitle: 'ගුවන් ටිකට්පත් වෙන්කරවා ගැනීම',
      flightDesc:
        'GCC රැකියා වීසා හිමියන් සඳහා විශේෂ වට්ටම් සහ අමතර ගමන් මලු ප්‍රමාණයක් සහිතව සියලුම ජාත්‍යන්තර ගුවන් ටිකට්පත්.',
      flightLink: 'ඔන්ලයින් ටිකට් වෙන්කරන්න',
      flightBtn: 'WhatsApp හරහා ටිකට් වෙන්කරන්න',
      exploreAll: 'සියලුම වීසා සහ ගුවන් ටිකට් සේවා බලන්න',
    },
    showcase: {
      eyebrow: 'සහතික කළ සේවාව',
      title: 'මෑත කාලීන GCC වීසා සහ පිටත්වීම්',
      subtitle:
        'රජයේ අනුමත විදේශ රැකියා නියෝජිතායතනය (බලපත්‍ර අංක: L L NO 2465) මගින් සාර්ථකව නිම කළ වීසා සහ ගුවන් ගමන්.',
      processingLabel: 'කාලසීමාව',
      routeLabel: 'ගුවන් ගමන',
      verifiedTag: 'අනුමත වීසා',
      checklistCta: 'ලේඛන පිරික්සුම් ලැයිස්තුව සහ ප්‍රශ්න',
    },
    checklist: {
      eyebrow: 'අයදුම්කරු සූදානම',
      title: 'GCC රැකියා වීසා ලේඛන ලැයිස්තුව සහ නිතර අසන ප්‍රශ්න',
      subtitle:
        'අපගේ කුරුණෑගල කාර්යාලයට පැමිණීමට හෝ WhatsApp හරහා යොමු කිරීමට පෙර ඔබේ ලේඛන පරීක්ෂා කරන්න.',
      progressLabel: 'සූදානම',
      resetLabel: 'නැවත සකසන්න',
      faqTitle: 'නිතර අසන ප්‍රශ්න',
      faqSubtitle: 'SLBFE ලියාපදිංචිය, වෛද්‍ය පරීක්ෂණ සහ ගුවන් ටිකට්පත් පිළිබඳ පැහැදිලි තොරතුරු.',
      items: [
        {
          id: 'passport',
          title: 'මුල් විදේශ ගමන් බලපත්‍රය (අවම වශයෙන් මාස 6+ වලංගු)',
          detail: 'හිස් පිටු 2ක්වත් සහිතව හානි නොවූ ගමන් බලපත්‍රයක් තිබිය යුතුය.',
          requiredFor: 'සියලුම GCC රටවල්',
        },
        {
          id: 'police',
          title: 'පොලිස් නිෂ්කාශන වාර්තාව (PCC)',
          detail: 'ශ්‍රී ලංකා පොලිස් මූලස්ථානයෙන් ලබාගත් නව වාර්තාව සහ අවශ්‍ය නම් විදේශ කටයුතු සහතික කිරීම.',
          requiredFor: 'KSA, Qatar, Kuwait, Oman',
        },
        {
          id: 'medical',
          title: 'GAMCA / Wafid වෛද්‍ය යෝග්‍යතා වාර්තාව',
          detail: 'අනුමත Wafid මධ්‍යස්ථානයකින් ලබාගත් වෛද්‍ය පරීක්ෂණ වාර්තාව.',
          requiredFor: 'සියලුම GCC රැකියා වීසා',
        },
        {
          id: 'contract',
          title: 'අත්සන් කළ රැකියා ගිවිසුම / Qiwa හෝ MOHRE',
          detail: 'සේවායෝජකයා විසින් නිකුත් කළ නිල රැකියා ගිවිසුම.',
          requiredFor: 'UAE, KSA, Qatar, Bahrain',
        },
        {
          id: 'slbfe',
          title: 'විදේශ සේවා නියුක්ති කාර්යාංශ (SLBFE) ලියාපදිංචිය',
          detail: 'AL Tawi Travels (L L NO 2465) හරහා සිදු කරන අනිවාර්ය රජයේ අනුමැතිය.',
          requiredFor: 'ශ්‍රී ලංකාවෙන් පිටත්වීම',
        },
        {
          id: 'photos',
          title: 'පාස්පෝට් ප්‍රමාණයේ ඡායාරූප (සුදු පසුබිම) සහ සහතික',
          detail: 'නව ඡායාරූප 6ක් සහ සහතික කළ අධ්‍යාපන/වෘත්තීය සහතික.',
          requiredFor: 'වීසා මුද්‍රා තැබීම',
        },
      ],
      faqs: [
        {
          q: 'AL Tawi Travels රජයේ අනුමත ආයතනයක් බව තහවුරු කරන්නේ කෙසේද?',
          a: 'AL Tawi Travels ශ්‍රී ලංකා විදේශ සේවා නියුක්ති කාර්යාංශයේ (SLBFE) අනුමත බලපත්‍ර අංක L L NO 2465 යටතේ 48/1/1, පළමු මහල, දඹුල්ල පාර, කුරුණෑගල ලිපිනයේ ක්‍රියාත්මක වේ.',
        },
        {
          q: 'GCC රැකියා වීසා ක්‍රියාවලිය සඳහා කොපමණ කාලයක් ගතවේද?',
          a: 'වෛද්‍ය වාර්තා සහ පොලිස් නිෂ්කාශන වාර්තා සූදානම් වූ පසු සාමාන්‍යයෙන් වැඩකරන දින 10 සිට 21 දක්වා කාලයකදී වීසා මුද්‍රා තැබීම අවසන් කෙරේ.',
        },
        {
          q: 'රැකියා වීසා හිමියන්ට ගුවන් ටිකට්පත් සඳහා අමතර බෑග් දීමනා ලැබේද?',
          a: 'ඔව්. Emirates, Saudia, Qatar Airways, Etihad සහ SriLankan ගුවන් සේවා හරහා 35kg–40kg දක්වා අමතර ගමන් මලු සහිත විශේෂ ගාස්තු අපි සලසා දෙන්නෙමු.',
        },
        {
          q: 'ලේඛන පරීක්ෂා කිරීම සඳහා කුරුණෑගල කාර්යාලයට පැමිණීම අනිවාර්යද?',
          a: 'මූලික පරීක්ෂාව සඳහා ඔබගේ ගමන් බලපත්‍රය සහ රැකියා ගිවිසුම WhatsApp (+94 77 414 2153) හරහා එවිය හැක. අවසන් අත්සන් සහ SLBFE කටයුතු සඳහා කුරුණෑගල කාර්යාලයට පැමිණිය හැක.',
        },
      ],
    },
    officeMap: {
      title: 'අපගේ කුරුණෑගල කාර්යාලයට පිවිසෙන්න',
      subtitle: '48/1/1, පළමු මහල, දඹුල්ල පාර, කුරුණෑගල · බලපත්‍ර අංක: L L NO 2465',
      directionsCta: 'Google Maps මගින් මග පෙන්වීම',
      loading: 'Google Maps මත කුරුණෑගල කාර්යාලය සොයමින්...',
      fallbackNote: 'පහත Google Maps සබැඳිය හරහා නිවැරදි ස්ථානය බලන්න.',
    },
    footer: {
      tagline:
        'GCC රැකියා වීසා, ජාත්‍යන්තර ගුවන් ටිකට්පත් සහ ශ්‍රී ලංකා සංචාරක සේවා සඳහා ඔබේ විශ්වාසනීය සහකරු.',
      quickLinks: 'ඉක්මන් සබැඳි',
      directContact: 'සෘජු සම්බන්ධතා',
      newsletter: 'නවතම තොරතුරු',
      newsletterDesc: 'වීසා පුවත් සහ ගුවන් ටිකට්පත් විශේෂ ගාස්තු දැනගැනීමට ලියාපදිංචි වන්න.',
      subscribeBtn: 'ලියාපදිංචි වන්න',
      subscribedMsg: 'ස්තූතියි! ඔබ සාර්ථකව ලියාපදිංචි විය.',
    },
  },
  ta: {
    nav: {
      home: 'முகப்பு',
      'ticket-booking': 'விசா & விமான டிக்கெட்',
      packages: 'சுற்றுலா தொகுப்புகள்',
      destinations: 'இடங்கள்',
      services: 'எங்கள் சேவைகள்',
      about: 'எங்களைப் பற்றி',
      gallery: 'புகைப்படங்கள்',
      contact: 'தொடர்பு கொள்ள',
      admin: 'நிர்வாகம்',
    },
    hero: {
      badge: 'GCC வேலை விசா மற்றும் விமான டிக்கெட் நிபுணர்கள்',
      title: 'GCC வேலை விசா மற்றும் விமான டிக்கெட்டுகளுக்கான உங்கள் நம்பகமான நிறுவனம்',
      subtitle:
        'UAE, சவுதி அரேபியா, கத்தார், ஓமான், பஹ்ரைன் மற்றும் குவைத் வேலை விசா சேவைகள், உடனடி சர்வதேச விமான டிக்கெட் முன்பதிவு மற்றும் இலங்கை சுற்றுலா சேவைகள்.',
      applyCta: 'GCC வேலை விசாவிற்கு விண்ணப்பிக்கவும்',
      whatsappCta: 'WhatsApp மூலம் தொடர்பு கொள்ளவும்',
      trust: [
        { label: 'UAE & KSA', sub: 'வேலை விசா முத்திரை' },
        { label: 'உடனடி', sub: 'விமான டிக்கெட் முன்பதிவு' },
        { label: 'Qatar & Oman', sub: 'வேலை அனுமதிகள்' },
        { label: '24/7', sub: 'WhatsApp உதவி' },
      ],
    },
    flagship: {
      eyebrow: 'முக்கிய சேவைகள்',
      title: 'GCC வேலை விசா & விமான டிக்கெட் முன்பதிவுகள்',
      subtitle:
        'அனைத்து வளைகுடா நாடுகளுக்கும் நம்பகமான வேலை விசா சேவைகள் மற்றும் சிறந்த கட்டணத்தில் விமான டிக்கெட்டுகள்.',
      visaTitle: 'GCC நாடுகள் வேலை விசா',
      visaDesc:
        'UAE, சவுதி அரேபியா, கத்தார், ஓமான், பஹ்ரைன் மற்றும் குவைத் ஆகிய நாடுகளுக்கான முழுமையான வேலை விசா மற்றும் ஆவண சேவைகள்.',
      visaLink: 'விசா விவரங்களைப் பார்க்க',
      visaBtn: 'WhatsApp மூலம் விசாரிக்கவும்',
      flightTitle: 'விமான டிக்கெட் முன்பதிவு',
      flightDesc:
        'GCC வேலை விசா வைத்திருப்பவர்களுக்கு சிறப்பு சலுகை கட்டணங்கள் மற்றும் கூடுதல் லக்கேஜ் வசதியுடன் உடனடி விமான டிக்கெட்டுகள்.',
      flightLink: 'டிக்கெட் முன்பதிவு செய்ய',
      flightBtn: 'WhatsApp மூலம் முன்பதிவு',
      exploreAll: 'அனைத்து விசா & விமான சேவைகளைப் பார்க்க',
    },
    showcase: {
      eyebrow: 'நம்பகமான சாதனை',
      title: 'சமீபத்திய GCC விசா மற்றும் பயண வெற்றிகள்',
      subtitle:
        'அரசாங்க அங்கீகாரம் பெற்ற வெளிநாட்டு வேலைவாய்ப்பு நிறுவனம் (உரிமம் எண்: L L NO 2465) மூலம் வெற்றிகரமான பயணங்கள்.',
      processingLabel: 'செயலாக்க நேரம்',
      routeLabel: 'பயண வழி',
      verifiedTag: 'அங்கீகரிக்கப்பட்ட விசா',
      checklistCta: 'GCC ஆவண பட்டியல் & கேள்விகள்',
    },
    checklist: {
      eyebrow: 'விண்ணப்பதாரர் தயாரிப்பு',
      title: 'GCC வேலை விசா ஆவண சரிபார்ப்பு பட்டியல் & FAQ',
      subtitle:
        'எங்கள் குருநாகல் அலுவலகத்திற்கு வருவதற்கு முன் அல்லது WhatsApp இல் அனுப்புவதற்கு முன் ஆவணங்களை சரிபார்க்கவும்.',
      progressLabel: 'தயார்நிலை',
      resetLabel: 'மீட்டமைக்கவும்',
      faqTitle: 'அடிக்கடி கேட்கப்படும் கேள்விகள்',
      faqSubtitle: 'SLBFE பதிவு, மருத்துவ பரிசோதனை மற்றும் தொழிலாளர் விமான கட்டணங்கள் பற்றிய தகவல்கள்.',
      items: [
        {
          id: 'passport',
          title: 'அசல் கடவுச்சீட்டு (குறைந்தது 6+ மாதங்கள் செல்லுபடியாகும்)',
          detail: 'குறைந்தது 2 வெற்றுப் பக்கங்கள் மற்றும் சேதமில்லாத கடவுச்சீட்டு தேவை.',
          requiredFor: 'அனைத்து GCC நாடுகள்',
        },
        {
          id: 'police',
          title: 'காவல்துறை நற்சான்றிதழ் (PCC)',
          detail: 'இலங்கை காவல்துறை தலைமையக சான்றிதழ் மற்றும் வெளியுறவு அமைச்சு சான்றொப்பம்.',
          requiredFor: 'KSA, Qatar, Kuwait, Oman',
        },
        {
          id: 'medical',
          title: 'GAMCA / Wafid மருத்துவ தகுதி அறிக்கை',
          detail: 'அங்கீகரிக்கப்பட்ட Wafid மருத்துவ மையத்தில் பெறப்பட்ட மருத்துவ அறிக்கை.',
          requiredFor: 'அனைத்து GCC வேலை விசாக்கள்',
        },
        {
          id: 'contract',
          title: 'கையொப்பமிட்ட வேலை ஒப்பந்தம் / Qiwa அல்லது MOHRE',
          detail: 'நிறுவனத்தால் வழங்கப்பட்ட அதிகாரப்பூர்வ வேலை ஒப்பந்தம்.',
          requiredFor: 'UAE, KSA, Qatar, Bahrain',
        },
        {
          id: 'slbfe',
          title: 'SLBFE பதிவு & இறுதி அனுமதி',
          detail: 'AL Tawi Travels (Lic. L L NO 2465) மூலம் செய்யப்படும் கட்டாய வெளிநாட்டு வேலைவாய்ப்பு பதிவு.',
          requiredFor: 'இலங்கை புறப்பாடு',
        },
        {
          id: 'photos',
          title: 'பாஸ்போர்ட் அளவு புகைப்படங்கள் (வெள்ளை பின்னணி) & சான்றிதழ்கள்',
          detail: '6 புதிய புகைப்படங்கள் மற்றும் சான்றளிக்கப்பட்ட கல்வி/தொழில் சான்றிதழ்கள்.',
          requiredFor: 'விசா முத்திரை & ID',
        },
      ],
      faqs: [
        {
          q: 'AL Tawi Travels அரசாங்க அங்கீகாரம் பெற்றதா என்பதை எவ்வாறு உறுதிப்படுத்துவது?',
          a: 'AL Tawi Travels இலங்கை வெளிநாட்டு வேலைவாய்ப்பு பணியகத்தில் (SLBFE) உரிமம் எண் L L NO 2465 கீழ் 48/1/1, முதல் மாடி, தம்புள்ளை வீதி, குருநாகல் முகவரியில் இயங்குகிறது.',
        },
        {
          q: 'GCC வேலை விசா பெற எவ்வளவு நாட்கள் ஆகும்?',
          a: 'மருத்துவ அறிக்கை மற்றும் காவல்துறை சான்றிதழ் தயாரானவுடன் பொதுவாக 10 முதல் 21 வேலை நாட்களுக்குள் விசா முத்திரை முடிவடையும்.',
        },
        {
          q: 'வேலை விசா பயணிகளுக்கு கூடுதல் லக்கேஜ் சலுகை கிடைக்குமா?',
          a: 'ஆம். Emirates, Saudia, Qatar Airways, Etihad மற்றும் SriLankan Airlines மூலம் 35kg–40kg வரை கூடுதல் லக்கேஜ் சலுகையுடன் சிறப்பு கட்டணங்களை வழங்குகிறோம்.',
        },
        {
          q: 'ஆவணங்களை WhatsApp மூலம் முதலில் அனுப்பலாமா?',
          a: 'ஆம். இலவச ஆரம்ப சரிபார்ப்பிற்கு உங்கள் கடவுச்சீட்டு மற்றும் வேலை கடிதத்தை WhatsApp (+94 77 414 2153) வழியாக அனுப்பலாம்.',
        },
      ],
    },
    officeMap: {
      title: 'எங்கள் குருநாகல் அலுவலகத்தை அணுகவும்',
      subtitle: '48/1/1, முதல் மாடி, தம்புள்ளை வீதி, குருநாகல் · உரிமம் எண்: L L NO 2465',
      directionsCta: 'Google Maps வழிகாட்டியைத் திறக்கவும்',
      loading: 'Google Maps இல் குருநாகல் அலுவலகம் கண்டறியப்படுகிறது...',
      fallbackNote: 'கீழே உள்ள Google Maps இணைப்பு வழியாக வழிகாட்டியைப் பார்க்கவும்.',
    },
    footer: {
      tagline:
        'GCC வேலை விசாக்கள், சர்வதேச விமான டிக்கெட்டுகள் மற்றும் இலங்கை சுற்றுலா சேவைகளுக்கான உங்கள் நம்பகமான நிறுவனம்.',
      quickLinks: 'விரைவு இணைப்புகள்',
      directContact: 'நேரடி தொடர்பு',
      newsletter: 'செய்திமடல்',
      newsletterDesc: 'விசா தகவல்கள் மற்றும் விமான டிக்கெட் சலுகைகளைப் பெற பதிவு செய்யுங்கள்.',
      subscribeBtn: 'பதிவு செய்யவும்',
      subscribedMsg: 'நன்றி! நீங்கள் வெற்றிகரமாக பதிவு செய்துள்ளீர்கள்.',
    },
  },
};

interface LanguageContextValue {
  lang: LanguageCode;
  setLang: (lang: LanguageCode) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  setLang: () => {},
  t: TRANSLATIONS.en,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<LanguageCode>(() => {
    try {
      const saved = localStorage.getItem('altawi_lang');
      if (saved === 'en' || saved === 'si' || saved === 'ta') return saved;
    } catch {
      // ignore storage errors
    }
    return 'en';
  });

  const setLang = (next: LanguageCode) => {
    setLangState(next);
    try {
      localStorage.setItem('altawi_lang', next);
    } catch {
      // ignore storage errors
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: TRANSLATIONS[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

export function LanguageSwitcher({ variant = 'dark' }: { variant?: 'dark' | 'light' }) {
  const { lang, setLang } = useLanguage();
  const options: { code: LanguageCode; label: string }[] = [
    { code: 'en', label: 'EN' },
    { code: 'si', label: 'සිං' },
    { code: 'ta', label: 'தமி' },
  ];

  return (
    <div
      className={`inline-flex items-center gap-0.5 rounded-lg p-0.5 border shrink-0 ${
        variant === 'dark'
          ? 'bg-white/10 border-white/15 text-white'
          : 'bg-slate-100 border-slate-200 text-[#10243A]'
      }`}
      role="group"
      aria-label="Language selector"
    >
      <Globe className={`w-3.5 h-3.5 mx-1.5 shrink-0 ${variant === 'dark' ? 'text-[#D6AE62]' : 'text-[#167D65]'}`} />
      {options.map((opt) => (
        <button
          key={opt.code}
          type="button"
          onClick={() => setLang(opt.code)}
          className={`px-2 py-1 rounded-md text-[11px] font-semibold leading-none whitespace-nowrap transition-colors ${
            lang === opt.code
              ? 'bg-[#D6AE62] text-[#10243A]'
              : variant === 'dark'
              ? 'text-slate-200 hover:bg-white/10'
              : 'text-slate-600 hover:bg-white'
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
