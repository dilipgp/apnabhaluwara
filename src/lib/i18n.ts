import type { Locale } from './storage'

const dict = {
  en: {
    nav: {
      home: 'Home',
      about: 'About Village',
      development: 'Development',
      gallery: 'Photo Gallery',
      updates: 'News / Updates',
      contact: 'Contact',
      admin: 'Admin',
    },
    common: {
      viewAll: 'View all',
      back: 'Back',
      search: 'Search',
      filter: 'Filter',
      save: 'Save',
      cancel: 'Cancel',
      delete: 'Delete',
      upload: 'Upload',
      required: 'Required',
      optional: 'Optional',
      language: 'Language',
      english: 'English',
      hindi: 'Hindi',
      readMore: 'Read more',
      close: 'Close',
    },
    home: {
      heroTitle: 'Gram Panchayat Bhaluwara',
      heroTagline: 'Bhaluwara — Growing Together',
      introTitle: 'Welcome',
      introBody:
        'This official website shares verified information, development work progress, announcements, and public participation opportunities for residents of Bhaluwara (Siwan, Bihar).',
      quickLinks: 'Quick links',
      latestUpdates: 'Latest updates',
      developmentSnapshot: 'Development snapshot',
      transparencyNote:
        'Transparency: project status, budgets (if shared), and timelines are published here to keep everyone informed.',
    },
    about: {
      title: 'About Bhaluwara',
      historyTitle: 'History',
      historyBody:
        'Bhaluwara is a village in Siwan district, Bihar. Like many villages in the region, it has grown through agriculture, community cooperation, and local self-governance under the Panchayati Raj system.',
      locationTitle: 'Location & Demographics',
      locationBody:
        'Bhaluwara lies in Siwan district of Bihar. The panchayat supports multiple wards and hamlets. Population figures and voter lists are updated through official records; this website can publish summaries for easy access.',
      cultureTitle: 'Culture & Traditions',
      cultureBody:
        'The village culture reflects the wider Bhojpuri–Bihari heritage—festivals, folk music, community gatherings, and shared agricultural life. Panchayat-led events promote cleanliness, education, and community harmony.',
    },
    development: {
      title: 'Development',
      tabs: {
        completed: 'Completed works',
        ongoing: 'Ongoing projects',
        upcoming: 'Planned projects',
      },
      note:
        'Statuses are maintained by the Panchayat office. Photos and updates can be attached from the Admin panel.',
      progress: 'Progress',
      lastUpdated: 'Last updated',
      budget: 'Budget',
      department: 'Department',
      location: 'Location',
    },
    gallery: {
      title: 'Photo Gallery',
      albums: 'Albums',
      createAlbum: 'Create album',
      uploadPhotos: 'Upload photos',
      manage: 'Manage',
      empty:
        'No photos yet. Use Admin → Gallery to create albums and upload photos from your phone.',
    },
    updates: {
      title: 'News / Updates',
      categories: {
        all: 'All',
        Announcement: 'Announcements',
        Scheme: 'Govt. schemes',
        Meeting: 'Meeting notes',
      },
    },
    contact: {
      title: 'Contact',
      office: 'Panchayat Office',
      feedbackTitle: 'Send feedback',
      name: 'Name',
      phone: 'Phone (optional)',
      ward: 'Ward (optional)',
      message: 'Message',
      submit: 'Submit',
      thanks: 'Thank you. Your feedback has been recorded.',
    },
    admin: {
      title: 'Admin Panel',
      subtitle: 'Manage updates, projects, and gallery content (stored on this device).',
      warning:
        'Note: This demo admin stores data in this browser (local storage). For official multi-user publishing, connect a backend in the future.',
      sections: {
        updates: 'Posts / Updates',
        projects: 'Projects',
        gallery: 'Gallery',
        settings: 'Site settings',
        export: 'Export / Backup',
      },
      exportBtn: 'Export data (JSON)',
      importBtn: 'Import data (JSON)',
      resetBtn: 'Reset demo data',
    },
    seo: {
      appName: 'Bhaluwara Gram Panchayat',
    },
  },
  hi: {
    nav: {
      home: 'होम',
      about: 'गाँव परिचय',
      development: 'विकास कार्य',
      gallery: 'फोटो गैलरी',
      updates: 'समाचार / अपडेट',
      contact: 'संपर्क',
      admin: 'एडमिन',
    },
    common: {
      viewAll: 'सभी देखें',
      back: 'वापस',
      search: 'खोजें',
      filter: 'फ़िल्टर',
      save: 'सेव करें',
      cancel: 'रद्द करें',
      delete: 'हटाएँ',
      upload: 'अपलोड',
      required: 'आवश्यक',
      optional: 'वैकल्पिक',
      language: 'भाषा',
      english: 'English',
      hindi: 'हिन्दी',
      readMore: 'और पढ़ें',
      close: 'बंद करें',
    },
    home: {
      heroTitle: 'ग्राम पंचायत भालूवारा',
      heroTagline: 'भालूवारा — साथ मिलकर विकास',
      introTitle: 'स्वागत है',
      introBody:
        'यह आधिकारिक वेबसाइट भालूवारा (सिवान, बिहार) के निवासियों के लिए सत्यापित जानकारी, विकास कार्यों की प्रगति, घोषणाएँ और जन भागीदारी के अवसर साझा करती है।',
      quickLinks: 'त्वरित लिंक',
      latestUpdates: 'ताज़ा अपडेट',
      developmentSnapshot: 'विकास झलक',
      transparencyNote:
        'पारदर्शिता: परियोजनाओं की स्थिति, बजट (यदि साझा हो) और समय-सीमा यहाँ प्रकाशित की जाती है ताकि सभी को जानकारी रहे।',
    },
    about: {
      title: 'भालूवारा के बारे में',
      historyTitle: 'इतिहास',
      historyBody:
        'भालूवारा, बिहार के सिवान ज़िले का एक गाँव है। यह गाँव कृषि, सामुदायिक सहयोग और पंचायती राज व्यवस्था के माध्यम से निरंतर विकसित हुआ है।',
      locationTitle: 'स्थान व जनसांख्यिकी',
      locationBody:
        'भालूवारा बिहार के सिवान ज़िले में स्थित है। पंचायत कई वार्ड/टोला को सेवा देती है। जनसंख्या व मतदाता सूची जैसी जानकारी आधिकारिक अभिलेखों के अनुसार अद्यतन होती रहती है।',
      cultureTitle: 'संस्कृति व परंपराएँ',
      cultureBody:
        'गाँव की संस्कृति भोजपुरी–बिहारी परंपरा से जुड़ी है—त्योहार, लोकगीत, सामुदायिक कार्यक्रम और कृषि आधारित जीवन। पंचायत स्वच्छता, शिक्षा व सौहार्द के कार्यक्रम भी चलाती है।',
    },
    development: {
      title: 'विकास कार्य',
      tabs: {
        completed: 'पूर्ण कार्य',
        ongoing: 'चालू परियोजनाएँ',
        upcoming: 'प्रस्तावित कार्य',
      },
      note:
        'स्थिति पंचायत कार्यालय द्वारा अपडेट की जाती है। फोटो व अपडेट एडमिन पैनल से जोड़े जा सकते हैं।',
      progress: 'प्रगति',
      lastUpdated: 'अंतिम अपडेट',
      budget: 'बजट',
      department: 'विभाग',
      location: 'स्थान',
    },
    gallery: {
      title: 'फोटो गैलरी',
      albums: 'एल्बम',
      createAlbum: 'नया एल्बम',
      uploadPhotos: 'फोटो अपलोड',
      manage: 'प्रबंधन',
      empty:
        'अभी कोई फोटो नहीं है। एडमिन → गैलरी में एल्बम बनाकर मोबाइल से फोटो अपलोड करें।',
    },
    updates: {
      title: 'समाचार / अपडेट',
      categories: {
        all: 'सभी',
        Announcement: 'घोषणाएँ',
        Scheme: 'सरकारी योजनाएँ',
        Meeting: 'बैठक नोट्स',
      },
    },
    contact: {
      title: 'संपर्क',
      office: 'पंचायत कार्यालय',
      feedbackTitle: 'सुझाव भेजें',
      name: 'नाम',
      phone: 'मोबाइल (वैकल्पिक)',
      ward: 'वार्ड (वैकल्पिक)',
      message: 'संदेश',
      submit: 'भेजें',
      thanks: 'धन्यवाद। आपका संदेश दर्ज कर लिया गया है।',
    },
    admin: {
      title: 'एडमिन पैनल',
      subtitle: 'अपडेट, परियोजनाएँ और गैलरी सामग्री प्रबंधित करें (इसी डिवाइस पर सेव)।',
      warning:
        'नोट: यह डेमो एडमिन डेटा इसी ब्राउज़र में सेव करता है। भविष्य में आधिकारिक बहु-उपयोगकर्ता प्रकाशन के लिए बैकएंड जोड़ें।',
      sections: {
        updates: 'पोस्ट / अपडेट',
        projects: 'परियोजनाएँ',
        gallery: 'गैलरी',
        settings: 'साइट सेटिंग',
        export: 'एक्सपोर्ट / बैकअप',
      },
      exportBtn: 'डेटा एक्सपोर्ट (JSON)',
      importBtn: 'डेटा इम्पोर्ट (JSON)',
      resetBtn: 'डेमो डेटा रीसेट',
    },
    seo: {
      appName: 'भालूवारा ग्राम पंचायत',
    },
  },
} as const

export function t(locale: Locale, path: string): string {
  const parts = path.split('.')
  let cur: any = dict[locale]
  for (const p of parts) {
    cur = cur?.[p]
  }
  return typeof cur === 'string' ? cur : path
}

export function getDict(locale: Locale) {
  return dict[locale]
}
