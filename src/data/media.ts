export interface Track {
  id: string;
  title: string;
  subtitle?: string;
  artist: string;
  cover: string;
  releaseNote: string;
  officialChannelUrl: string;
  /** Verified YouTube 11-char video ID from Ashen Senarathna's official YouTube channel */
  youtubeVideoId: string | null;
  /** Verified official YouTube watch URL */
  officialUrl: string;
  /** Optional direct authentic audio file path/URL when supplied by the website owner */
  audioUrl: string | null;
}

export interface VideoItem {
  id: string;
  title: string;
  category: 'Music Video' | 'Podcast & Talk';
  thumbnail: string;
  channelUrl: string;
  /** Optional verified YouTube 11-char video ID when supplied by owner */
  youtubeVideoId?: string;
  description: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: 'Portraits' | 'Podcast & Studio' | 'Music & Artwork';
  src: string;
  alt: string;
  aspect: 'portrait' | 'landscape' | 'square';
}

export interface SocialProfile {
  id: 'tiktok' | 'instagram' | 'facebook' | 'youtube';
  platform: string;
  handle: string;
  url: string;
  description: string;
}

export const OFFICIAL_CHANNEL_URL = 'https://youtube.com/@ashensenarathna';

export const HERO_ASSETS = {
  cutoutPortrait: '/assets/aistudio/hero_de13e22c_de13e22c.png',
  secondaryPortrait: '/assets/aistudio/OIP__6__783c2365.webp',
  studioMicPortrait: '/assets/aistudio/download_c42122de.webp',
  cameraPortrait: '/assets/aistudio/OIP__5__0ffb28b6.webp',
};

export const WORKBOOK_ASSETS = {
  cover: '/assets/aistudio/book-cover_d5016da9.png',
  logo: '/assets/aistudio/logo_22be8226.png',
  topics: [
    {
      id: 'tiktok-reels',
      title: 'TikTok & Reels',
      summary: 'Short-form visual storytelling, hook pacing, and audience growth strategies.',
    },
    {
      id: 'youtube',
      title: 'YouTube',
      summary: 'Long-form video production, channel consistency, and creator monetization pathways.',
    },
    {
      id: 'facebook',
      title: 'Facebook',
      summary: 'Community building, page reach mechanics, and content distribution.',
    },
    {
      id: 'instagram',
      title: 'Instagram',
      summary: 'Visual curation, personal branding, and audience engagement.',
    },
    {
      id: 'niche-identity',
      title: 'Niche & Identity',
      summary: 'Defining an authentic creator voice and recognizable personal presence.',
    },
    {
      id: 'equipment-hacks',
      title: 'Equipment Hacks',
      summary: 'Practical camera, lighting, and audio techniques for creators at every stage.',
    },
    {
      id: 'creative-ideas',
      title: 'Creative Ideas',
      summary: 'Generating original concepts and turning everyday inspiration into content.',
    },
  ],
};

export const MUSIC_TRACKS: Track[] = [
  {
    id: 'juice',
    title: 'JUICE',
    subtitle: 'Official Music Release',
    artist: 'Ashen Senarathna',
    cover: '/assets/aistudio/Vibrant_Blue_and_Gold_Milk_Splash_Background_1e34c3f6.png',
    releaseNote: 'Official YouTube Release · Ashen Senarathna',
    officialChannelUrl: OFFICIAL_CHANNEL_URL,
    youtubeVideoId: 'bTT3qns77_Q',
    officialUrl: 'https://www.youtube.com/watch?v=bTT3qns77_Q',
    audioUrl: null,
  },
  {
    id: 'yawe-dase',
    title: 'YAWE DASE (යාවේ දෑසේ)',
    subtitle: 'Official Music Video Edition',
    artist: 'Ashen Senarathna',
    cover: '/assets/aistudio/images__1__c7264e13.jpg',
    releaseNote: 'Official YouTube Release · Ashen Senarathna',
    officialChannelUrl: OFFICIAL_CHANNEL_URL,
    youtubeVideoId: 'jivxhw5cWT4',
    officialUrl: 'https://www.youtube.com/watch?v=jivxhw5cWT4',
    audioUrl: null,
  },
  {
    id: 'siyatu-goyya',
    title: 'SIYATU GOYYA',
    subtitle: 'Collaboration Single',
    artist: 'Ashen x Dimi3',
    cover: '/assets/aistudio/download_fc49e4c3.jpg',
    releaseNote: 'Official YouTube Release · Ashen Senarathna x Dimi3',
    officialChannelUrl: OFFICIAL_CHANNEL_URL,
    youtubeVideoId: 't6-X9RY54l8',
    officialUrl: 'https://www.youtube.com/watch?v=t6-X9RY54l8',
    audioUrl: null,
  },
  {
    id: 'chukiriya',
    title: 'CHUKIRIYA',
    subtitle: 'Official Music Video Release',
    artist: 'Ashen x Maduwa',
    cover: '/assets/aistudio/images__5__55cdd79c.jpg',
    releaseNote: 'Official YouTube Release · Ashen x Maduwa',
    officialChannelUrl: OFFICIAL_CHANNEL_URL,
    youtubeVideoId: 'FSSLyW_sQKs',
    officialUrl: 'https://www.youtube.com/watch?v=FSSLyW_sQKs',
    audioUrl: null,
  },
  {
    id: 'thawthisa-lowen',
    title: 'THAWTHISA LOWEN (තව්තිසා ලොවෙන්)',
    subtitle: 'Official Single',
    artist: 'Ashen Senarathna',
    cover: '/assets/aistudio/images__3__61ef7a16.jpg',
    releaseNote: 'Official YouTube Release · Ashen Senarathna',
    officialChannelUrl: OFFICIAL_CHANNEL_URL,
    youtubeVideoId: 'kR9MBKMhOrw',
    officialUrl: 'https://www.youtube.com/watch?v=kR9MBKMhOrw',
    audioUrl: null,
  },
  {
    id: 'weyan-weddek',
    title: 'WEYAN WEDDEK (වෙයං වැඩ්ඩෙක්)',
    subtitle: 'Theme Song 2024',
    artist: 'Ashen Senarathna',
    cover: '/assets/aistudio/images__2__a0a71623.jpg',
    releaseNote: 'Official YouTube Release · Ashen Senarathna',
    officialChannelUrl: OFFICIAL_CHANNEL_URL,
    youtubeVideoId: 'Iogac8OF93M',
    officialUrl: 'https://www.youtube.com/watch?v=Iogac8OF93M',
    audioUrl: null,
  },
];

export const OFFICIAL_VIDEOS: VideoItem[] = [
  {
    id: 'vid-juice',
    title: 'JUICE – Official Music Video',
    category: 'Music Video',
    thumbnail: '/assets/aistudio/Vibrant_Blue_and_Gold_Milk_Splash_Background_1e34c3f6.png',
    channelUrl: 'https://www.youtube.com/watch?v=bTT3qns77_Q',
    youtubeVideoId: 'bTT3qns77_Q',
    description: 'Official Music Video artwork and release featured on Ashen Senarathna’s official YouTube channel.',
  },
  {
    id: 'vid-yawe-dase',
    title: 'යාවේ දෑසේ (YAWE DASE) – Official Music Video',
    category: 'Music Video',
    thumbnail: '/assets/aistudio/images__4__c39d4095.jpg',
    channelUrl: 'https://www.youtube.com/watch?v=jivxhw5cWT4',
    youtubeVideoId: 'jivxhw5cWT4',
    description: 'Official Music Video release by Ashen Senarathna.',
  },
  {
    id: 'vid-chukiriya',
    title: 'CHUKIRIYA – Ashen x Maduwa (Official Music Video)',
    category: 'Music Video',
    thumbnail: '/assets/aistudio/images__5__55cdd79c.jpg',
    channelUrl: 'https://www.youtube.com/watch?v=FSSLyW_sQKs',
    youtubeVideoId: 'FSSLyW_sQKs',
    description: 'Collaborative Official Music Video release featuring Ashen & Maduwa.',
  },
  {
    id: 'vid-siyatu-goyya',
    title: 'SIYATU GOYYA – Ashen x Dimi3',
    category: 'Music Video',
    thumbnail: '/assets/aistudio/download_fc49e4c3.jpg',
    channelUrl: 'https://www.youtube.com/watch?v=t6-X9RY54l8',
    youtubeVideoId: 't6-X9RY54l8',
    description: 'Music video production by Ashen x Dimi3.',
  },
  {
    id: 'vid-podcast-ashen',
    title: 'Studio Conversations with Ashen Senarathna',
    category: 'Podcast & Talk',
    thumbnail: '/assets/aistudio/download_c42122de.webp',
    channelUrl: OFFICIAL_CHANNEL_URL,
    description: 'Studio microphone sessions and candid conversations featured on the official channel.',
  },
  {
    id: 'vid-podcast-guests',
    title: 'Podcast Sessions – Featured Studio Guests',
    category: 'Podcast & Talk',
    thumbnail: '/assets/aistudio/OIP__2__47dbdac6.webp',
    channelUrl: OFFICIAL_CHANNEL_URL,
    description: 'In-depth studio interviews and guest conversations hosted on YouTube.',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-hero',
    title: 'Ashen Senarathna — Official Portrait',
    category: 'Portraits',
    src: '/assets/aistudio/hero_de13e22c_de13e22c.png',
    alt: 'Ashen Senarathna smiling in a white athletic tee',
    aspect: 'portrait',
  },
  {
    id: 'gal-overshirt',
    title: 'Casual Editorial Portrait',
    category: 'Portraits',
    src: '/assets/aistudio/OIP__6__783c2365.webp',
    alt: 'Ashen Senarathna in a light beige overshirt and white tee',
    aspect: 'landscape',
  },
  {
    id: 'gal-camera',
    title: 'Behind the Lens — Creator Rig',
    category: 'Portraits',
    src: '/assets/aistudio/OIP__5__0ffb28b6.webp',
    alt: 'Ashen Senarathna holding a cinema camera with microphone',
    aspect: 'landscape',
  },
  {
    id: 'gal-podcast-ashen',
    title: 'On the Mic — Podcast Studio',
    category: 'Podcast & Studio',
    src: '/assets/aistudio/download_c42122de.webp',
    alt: 'Ashen Senarathna speaking into a studio broadcast microphone',
    aspect: 'portrait',
  },
  {
    id: 'gal-portrait-side',
    title: 'Profile Study',
    category: 'Portraits',
    src: '/assets/aistudio/download__1__e5b7bc4e.webp',
    alt: 'Close portrait of Ashen Senarathna looking to the side',
    aspect: 'square',
  },
  {
    id: 'gal-white-collar',
    title: 'Bright Daylight Portrait',
    category: 'Portraits',
    src: '/assets/aistudio/OIP__1__c7944ce5.webp',
    alt: 'Ashen Senarathna smiling outdoors in a white shirt',
    aspect: 'square',
  },
  {
    id: 'gal-studio-smile',
    title: 'Studio Headshot',
    category: 'Portraits',
    src: '/assets/aistudio/OIP__3__2d4f352e.webp',
    alt: 'Clean white-background portrait of Ashen Senarathna',
    aspect: 'square',
  },
  {
    id: 'gal-podcast-guest-1',
    title: 'Studio Conversation Session I',
    category: 'Podcast & Studio',
    src: '/assets/aistudio/download__2__9d6dcab0.webp',
    alt: 'Podcast studio guest speaking at microphone',
    aspect: 'portrait',
  },
  {
    id: 'gal-podcast-guest-2',
    title: 'Studio Conversation Session II',
    category: 'Podcast & Studio',
    src: '/assets/aistudio/download__3__bfdb4541.webp',
    alt: 'Podcast studio guest smiling at microphone',
    aspect: 'portrait',
  },
  {
    id: 'gal-podcast-guest-3',
    title: 'Studio Conversation Session III',
    category: 'Podcast & Studio',
    src: '/assets/aistudio/download__4__ca9ac182.webp',
    alt: 'Podcast studio session guest with fan and microphone',
    aspect: 'portrait',
  },
  {
    id: 'gal-podcast-guest-4',
    title: 'Studio Conversation Session IV',
    category: 'Podcast & Studio',
    src: '/assets/aistudio/OIP__2__47dbdac6.webp',
    alt: 'Podcast guest speaking into RODE studio microphone',
    aspect: 'portrait',
  },
  {
    id: 'gal-illustration',
    title: 'Sri Lankan Flag Tribute Illustration',
    category: 'Music & Artwork',
    src: '/assets/aistudio/OIP_0bd9f0a5.webp',
    alt: 'Illustrated portrait of Ashen Senarathna with Sri Lankan flag',
    aspect: 'square',
  },
  {
    id: 'gal-juice-art',
    title: 'JUICE Official Cover Art',
    category: 'Music & Artwork',
    src: '/assets/aistudio/Vibrant_Blue_and_Gold_Milk_Splash_Background_1e34c3f6.png',
    alt: 'Juice Official Music Video cover artwork',
    aspect: 'landscape',
  },
  {
    id: 'gal-yawe-dase-art',
    title: 'YAWE DASE Cover Photography',
    category: 'Music & Artwork',
    src: '/assets/aistudio/images__4__c39d4095.jpg',
    alt: 'Yawe Dase Official Music Video promotional photography',
    aspect: 'landscape',
  },
];

export const SOCIAL_PROFILES: SocialProfile[] = [
  {
    id: 'youtube',
    platform: 'YouTube',
    handle: '@ashensenarathna',
    url: 'https://youtube.com/@ashensenarathna',
    description: 'Official music videos, podcasts, vlogs, and creator stories.',
  },
  {
    id: 'tiktok',
    platform: 'TikTok',
    handle: '@ashensrilanka',
    url: 'https://www.tiktok.com/@ashensrilanka',
    description: 'Short-form music clips, creative moments, and daily highlights.',
  },
  {
    id: 'instagram',
    platform: 'Instagram',
    handle: '@ashensrilanka',
    url: 'https://www.instagram.com/ashensrilanka',
    description: 'Behind-the-scenes photography, reels, and personal updates.',
  },
  {
    id: 'facebook',
    platform: 'Facebook',
    handle: 'ashensenarathnalk',
    url: 'https://www.facebook.com/ashensenarathnalk',
    description: 'Official announcements, community posts, and video releases.',
  },
];

export const ABOUT_CONTENT = {
  intro:
    'Ashen Senarathna is a Sri Lankan artist, musician, and digital creator known for original music releases, expressive visual storytelling, studio conversations, and practical creator education.',
  journeyNote:
    '[Editable Artist Biography Slot] — Add Ashen Senarathna’s full personal milestones, musical roots, and verified career highlights here directly from the website owner’s official press kit.',
  pillars: [
    {
      title: 'Music & Vocal Releases',
      detail:
        'Original singles and collaborative music videos including Juice, Yawe Dase, Siyatu Goyya, Chukiriya, Thawthisa Lowen, and Weyan Weddek.',
    },
    {
      title: 'Digital Creation & Storytelling',
      detail:
        'Connecting audiences across YouTube, TikTok, Instagram, and Facebook through music, visuals, and candid studio conversations.',
    },
    {
      title: 'Creator Education',
      detail:
        'Author of ක්‍රියේටර් වැඩපොත – Creator Workbook (Social Media රහස් 100), sharing practical insights on digital platforms and creative identity.',
    },
  ],
};
