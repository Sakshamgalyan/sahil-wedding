export interface WeddingEvent {
  id: string;
  title: string;
  hindiTitle?: string;
  category: "haldi-mehndi" | "bhat-chak" | "ghudchadi" | "reception";
  dateDisplay: string;
  dayDisplay: string;
  timeDisplay: string;
  /** ISO-8601 timestamp with explicit IST (+05:30) offset */
  startDateIso: string;
  /** Default end timestamp for calendar export (editable) */
  endDateIso: string;
  venueName: string;
  venueAddress: string;
  city: string;
  landmark?: string;
  /** Only include short description if provided or clearly ceremonial */
  ceremonyNote?: string;
}

export interface GalleryItem {
  id: string;
  label: string;
  caption: string;
  aspect: "portrait" | "landscape" | "square";
  src: string;
  alt: string;
}

export interface ContactPerson {
  name: string;
}

export const weddingConfig = {
  monogram: {
    initials: "S & M",
    groomInitial: "S",
    brideInitial: "M",
  },

  invocations: {
    radhaSoami: "राधा स्वामी",
    ganeshMantra: "!! श्री गणेशाय नमः !!",
    ganeshShlokaLine1: "विघ्न हरण मंगल करण, श्री गणपति जी महाराज ।",
    ganeshShlokaLine2: "प्रथम निमन्त्रण आपको, पूर्ण कीज्यो सब काज ॥",
    divineBlessing: "With The Divine Blessings of Almighty God...",
  },

  couple: {
    groom: {
      name: "Sahil Godwal",
      shortName: "Sahil",
      parents: "S/o Smt. Sunita & Sh. Ashok Kumar",
      grandparents: "Loving Grandson of Smt. Krishna Devi & Sh. Ram Kumar",
    },
    bride: {
      name: "Mudra",
      shortName: "Mudra",
      parents: "D/o Smt. Kamini & Sh. Hitesh",
      residence: "R/o Ahmedabad",
    },
    connector: "Weds",
    formalConnector: "With",
  },

  hosts: {
    grandparents: "Smt. Krishna Devi & Sh. Ram Kumar",
    primaryHost: "Sh. Ashok Kumar",
    familyName: "All Godwal Family",
    complimentsFrom: "All Godwal Family, Relatives & Friends",
    littleStarsLabel: "Little Twinkle Stars of Our Family",
    littleStars: ["Yuvaan", "Vedu"],
    address: "H. No. 210, Sector-6, Bahadurgarh-124507 (HR.)",
    phoneNumbers: [
      "9466476248",
      "7988758519",
      "9873592570",
      "8329353724",
    ],
    rsvpElders: [
      "Sh. Ramkishan",
      "Sh. Rampal",
      "Sh. Ramchander",
      "Sh. Inderpal",
    ],
    rsvpYounger: ["Vikrant", "Vishal", "Utkarsh"],
  },

  mainCelebration: {
    title: "Reception Ceremony",
    subtitle: "Khushiyon Ke Pal",
    dateDisplay: "Sunday, 31st January, 2027",
    dinnerTimeDisplay: "Dinner — 06:00 P.M.",
    /** Main countdown target: Sunday, 31 Jan 2027, 6:00 PM IST */
    targetDateIso: "2027-01-31T18:00:00+05:30",
    celebrationEndIso: "2027-01-31T23:30:00+05:30",
    timezone: "Asia/Kolkata",
    venue: {
      name: "Community Centre",
      addressLine1: "Sector-6, Opp. Shopping Complex,",
      addressLine2: "Near Brigadier Metro Station, Bahadurgarh (HR.)",
      landmark: "In Front of Metro Pillar No. 900-901",
      fullAddress:
        "Sector-6, Opp. Shopping Complex, Near Brigadier Metro Station, Bahadurgarh, Haryana 124507",
      city: "Bahadurgarh (HR.)",
      /**
       * Optional Google Maps embed URL or verified coordinates.
       * Leave null to safely use Google Maps search query without inventing coordinates.
       */
      googleMapsEmbedUrl: null as string | null,
    },
  },

  invitationMessage: {
    heading: "A Celebration of Love",
    leadLine: "Together with their families",
    formalParagraphs: [
      "With The Divine Blessings of Almighty God, Smt. Krishna Devi & Sh. Ram Kumar cordially invite you to grace the auspicious occasion of the Reception Ceremony of their loving grandson Sahil Godwal (S/o Smt. Sunita & Sh. Ashok Kumar) with Mudra (D/o Smt. Kamini & Sh. Hitesh, R/o Ahmedabad).",
      "Please join us to celebrate the moments as per the programme and bless the couple as they begin their life together.",
    ],
    closingMessage:
      "We would be delighted to have you join us as we celebrate the beginning of our forever.",
    awaitingText: "Awaiting Your Presence — All Godwal Family",
  },

  events: [
    {
      id: "haldi-mehndi",
      title: "Haldi and Mehndi",
      category: "haldi-mehndi",
      dateDisplay: "24 Jan 2027",
      dayDisplay: "Sunday",
      timeDisplay: "10:00 AM",
      startDateIso: "2027-01-24T10:00:00+05:30",
      endDateIso: "2027-01-24T15:00:00+05:30",
      venueName: "Godwal Residence",
      venueAddress: "H. No. 210, Sector-6, Bahadurgarh-124507 (HR.)",
      city: "Bahadurgarh (HR.)",
      ceremonyNote:
        "Auspicious morning turmeric blessings and traditional henna ceremony celebrating joy and prosperity with family and close friends.",
    },
    {
      id: "bhat-chak",
      title: "Bhat and Chak",
      hindiTitle: "भात और चाक",
      category: "bhat-chak",
      dateDisplay: "27 Jan 2027",
      dayDisplay: "Wednesday",
      timeDisplay: "09:00 AM",
      startDateIso: "2027-01-27T09:00:00+05:30",
      endDateIso: "2027-01-27T13:00:00+05:30",
      venueName: "Godwal Residence",
      venueAddress: "H. No. 210, Sector-6, Bahadurgarh-124507 (HR.)",
      city: "Bahadurgarh (HR.)",
      ceremonyNote:
        "Sacred maternal family welcome (Bhat) and traditional potter's wheel ritual (Chak Puja) seeking divine blessings before the wedding procession.",
    },
    {
      id: "ghudchadi",
      title: "Ghudchadi",
      hindiTitle: "घुड़चढ़ी",
      category: "ghudchadi",
      dateDisplay: "27 Jan 2027",
      dayDisplay: "Wednesday",
      timeDisplay: "02:00 PM",
      startDateIso: "2027-01-27T14:00:00+05:30",
      endDateIso: "2027-01-27T17:00:00+05:30",
      venueName: "Godwal Residence",
      venueAddress: "H. No. 210, Sector-6, Bahadurgarh-124507 (HR.)",
      city: "Bahadurgarh (HR.)",
      ceremonyNote:
        "Traditional ceremonial mounting of the groom accompanied by joyful folk songs, family rituals, and auspicious blessings.",
    },
    {
      id: "reception",
      title: "Reception Ceremony",
      hindiTitle: "खुशियों के पल",
      category: "reception",
      dateDisplay: "31 Jan 2027",
      dayDisplay: "Sunday",
      timeDisplay: "Dinner — 06:00 PM",
      startDateIso: "2027-01-31T18:00:00+05:30",
      endDateIso: "2027-01-31T23:00:00+05:30",
      venueName: "Community Centre",
      venueAddress:
        "Sector-6, Opp. Shopping Complex, Near Brigadier Metro Station, Bahadurgarh (HR.)",
      city: "Bahadurgarh (HR.)",
      landmark: "In Front of Metro Pillar No. 900-901",
      ceremonyNote:
        "Khushiyon Ke Pal — Grand evening celebration and dinner reception welcoming Mudra into the Godwal family.",
    },
  ] satisfies WeddingEvent[],

  /**
   * Couple Gallery Photographs:
   * Add real photos placed in `/public/images/gallery/...` here.
   * Left empty by default so no mock placeholder cards are shown to guests.
   */
  gallery: [] as GalleryItem[],

  /**
   * Optional travel / hotel / parking notes.
   * Only displayed if populated by the wedding host.
   */
  optionalTravelNotes: {
    nearbyHotels: null as string | null,
    parkingInfo: null as string | null,
    travelInstructions: null as string | null,
  },

  music: {
    /**
     * Place a licensed/owner-provided MP3 at `/public/music/wedding-theme.mp3`
     * and set `customAudioPath: "/music/wedding-theme.mp3"`.
     * When `null`, the player plays a synthesized classical Raag Yaman &
     * tanpura harmonic soundscape automatically on start / first interaction.
     */
    customAudioPath: null as string | null,
    trackTitle: "Auspicious Raag & Tanpura",
    subtitle: "Royal Wedding Ambience",
  },

  seo: {
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
    title: "Sahil Godwal Weds Mudra | Wedding & Reception Invitation",
    description:
      "With the divine blessings of Almighty God, Smt. Krishna Devi & Sh. Ram Kumar cordially invite you to the Reception Ceremony of Sahil Godwal & Mudra on Sunday, 31st January 2027 at Community Centre, Sector-6, Bahadurgarh.",
  },
} as const;
