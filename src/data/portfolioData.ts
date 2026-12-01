export interface Project {
  id: number;
  title: string;
  category:
    | 'Reels'
    | 'Brand & Commercials'
    | 'Fashion Reels'
    | 'Wedding Films'
    | 'Election & Political';
  reelSubCategory?: 'Client' | 'AI' | 'Wedding';
  tag: string;
  year: string;
  image: string;
  videoUrl?: string;
  embedUrl?: string;
  aspectRatio: '9:16' | '16:9';
  description: string;
  client: string;
  tools: string[];
  featured?: boolean;
}

export interface ProfileInfo {
  name: string;
  title: string;
  tagline: string;
  bio: string;
  email: string;
  location: string;
  socials: {
    linkedin: string;
    youtube: string;
    instagram: string;
    github?: string;
  };
  skills: {
    category: string;
    items: string[];
  }[];
  stats: {
    label: string;
    value: string;
  }[];
}

export const profileInfo: ProfileInfo = {
  name: 'DIVYANSHU',
  title: 'Senior Video Editor & Creative Director',
  tagline: 'Crafting High-Impact Visual Stories, AI Reels & Cinematic Wedding Films',
  bio: 'A passionate Video Editor and Visual Storyteller specializing in cinematic post-production, AI-driven reels, client reels, brand commercials, fashion edits, and emotional 16:9 wedding highlight films. I combine technical mastery in Premiere Pro, After Effects, and DaVinci Resolve with cutting-edge AI video synthesis to turn ideas into unmissable visual experiences.',
  email: 'divyanshu.editor@gmail.com',
  location: 'India',
  socials: {
    linkedin: 'https://linkedin.com/in/divyanshukumar7/',
    youtube: 'https://youtube.com/@divyanshu-edits',
    instagram: 'https://instagram.com/divyanshu_edits',
  },
  stats: [
    { label: 'Curated Video Projects', value: '19+ Published Edits' },
    { label: 'Editing Software Suite', value: 'Premiere Pro | After Effects | DaVinci' },
    { label: 'Format Mastery', value: '9:16 Vertical Reels & 16:9 Wedding Films' },
    { label: 'Specialized Categories', value: 'Reels (Client, AI, Wedding), Brands & Films' }
  ],
  skills: [
    {
      category: 'Video Post-Production',
      items: ['Adobe Premiere Pro', 'DaVinci Resolve', 'CapCut Pro', 'Multi-Cam Wedding Sync', 'Speed Ramping']
    },
    {
      category: 'Motion & Visual Effects',
      items: ['Adobe After Effects', 'Keyframing & Lower Thirds', 'Match Moving', 'VFX Compositing', 'Title Animations']
    },
    {
      category: 'AI Video & Next-Gen Tools',
      items: ['Runway Gen-2/Gen-3', 'Midjourney Prompting', 'Pika Labs', 'Topaz Video AI Upscaling', 'AI Voice Synthesis']
    },
    {
      category: 'Color & Audio Design',
      items: ['DaVinci Color Grading', 'Filmic Wedding LUTs', 'Audio Noise Reduction', 'Sound Effects & SFX Sync', 'BGM Scoring']
    },
    {
      category: 'Content & Campaign Strategy',
      items: ['Wedding Storytelling Pacing', 'Political Campaign Framing', 'Instagram Reels Retention', 'Visual Storyboarding']
    }
  ]
};

export const projectCategories = [
  'All Projects',
  'Reels',
  'Brand & Commercials',
  'Fashion Reels',
  'Wedding Films',
  'Election & Political'
] as const;

export const reelSubCategories = ['All Reels', 'Client', 'AI', 'Wedding'] as const;

export const projects: Project[] = [
  {
    id: 1,
    title: 'Signature Client Brand & App Promo Reel',
    category: 'Reels',
    reelSubCategory: 'Client',
    tag: 'CLIENT REEL / 9:16',
    year: '2026',
    aspectRatio: '9:16',
    image: 'https://i.ytimg.com/vi/sZdf3ywDn5U/maxresdefault.jpg',
    embedUrl: 'https://www.youtube.com/embed/sZdf3ywDn5U?autoplay=1',
    description:
      'Flagship vertical client showcase edited with high-retention hooks, crisp visual pacing, dynamic text callouts, and polished sound design.',
    client: 'Featured Client',
    tools: ['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'CapCut Pro'],
    featured: true
  },
  {
    id: 2,
    title: 'AI Visual Storytelling — Concept Reel 01',
    category: 'Reels',
    reelSubCategory: 'AI',
    tag: 'AI REEL / 9:16',
    year: '2026',
    aspectRatio: '9:16',
    image: 'https://i.ytimg.com/vi/Zf5fYbL4cQ0/maxresdefault.jpg',
    embedUrl: 'https://www.youtube.com/embed/Zf5fYbL4cQ0?autoplay=1',
    description:
      'High-retention generative AI vertical reel engineered with seamless scene transitions, custom sound design, and dynamic pacing for maximum social reach.',
    client: 'AI Reels Showcase',
    tools: ['Premiere Pro', 'After Effects', 'Runway Gen-3', 'Topaz Video AI'],
    featured: true
  },
  {
    id: 3,
    title: 'Generative AI Motion & VFX Edit',
    category: 'Reels',
    reelSubCategory: 'AI',
    tag: 'AI REEL / 9:16',
    year: '2026',
    aspectRatio: '9:16',
    image: 'https://i.ytimg.com/vi/gHNzN_gvK0Y/maxresdefault.jpg',
    embedUrl: 'https://www.youtube.com/embed/gHNzN_gvK0Y?autoplay=1',
    description:
      'Next-generation AI video synthesis combined with kinetic typography, beat-synced cuts, and cinematic color grading.',
    client: 'AI Content Studio',
    tools: ['After Effects', 'Premiere Pro', 'AI Video Synthesis', 'DaVinci Resolve'],
    featured: false
  },
  {
    id: 4,
    title: 'Cinematic AI Narrative Reel',
    category: 'Reels',
    reelSubCategory: 'AI',
    tag: 'AI REEL / 9:16',
    year: '2026',
    aspectRatio: '9:16',
    image: 'https://i.ytimg.com/vi/Wu-VsNSFap4/maxresdefault.jpg',
    embedUrl: 'https://www.youtube.com/embed/Wu-VsNSFap4?autoplay=1',
    description:
      'Story-driven AI reel blending hyper-realistic generated visuals with immersive SFX layering and crisp vertical framing.',
    client: 'Digital Brand Campaign',
    tools: ['Premiere Pro', 'Midjourney', 'After Effects', 'Sound Design'],
    featured: false
  },
  {
    id: 5,
    title: 'High-Impact Creator Promo Reel',
    category: 'Reels',
    reelSubCategory: 'Client',
    tag: 'CLIENT REEL / 9:16',
    year: '2026',
    aspectRatio: '9:16',
    image: 'https://i.ytimg.com/vi/_lHisEBFess/maxresdefault.jpg',
    embedUrl: 'https://www.youtube.com/embed/_lHisEBFess?autoplay=1',
    description:
      'Fast-paced creator reel built around an immediate 3-second visual hook, punchy captions, and smooth speed-ramped transitions.',
    client: 'Creator & Personal Brand',
    tools: ['Premiere Pro', 'After Effects', 'CapCut Pro'],
    featured: false
  },
  {
    id: 6,
    title: 'Dynamic Social Commercial — Vertical Cut',
    category: 'Brand & Commercials',
    tag: 'COMMERCIAL / 9:16',
    year: '2026',
    aspectRatio: '9:16',
    image: 'https://i.ytimg.com/vi/leRxMckhCV8/maxresdefault.jpg',
    embedUrl: 'https://www.youtube.com/embed/leRxMckhCV8?autoplay=1',
    description:
      'Commercial brand spotlight featuring crisp product framing, rhythmic audio sync, and conversion-focused visual storytelling.',
    client: 'Commercial Brand Client',
    tools: ['Premiere Pro', 'DaVinci Resolve', 'After Effects'],
    featured: false
  },
  {
    id: 7,
    title: 'Viral Hook & Retention Short Edit',
    category: 'Reels',
    reelSubCategory: 'Client',
    tag: 'CLIENT REEL / 9:16',
    year: '2026',
    aspectRatio: '9:16',
    image: 'https://i.ytimg.com/vi/yIHMwANnUNM/maxresdefault.jpg',
    embedUrl: 'https://www.youtube.com/embed/yIHMwANnUNM?autoplay=1',
    description:
      'Audience-retention-engineered short-form edit with custom motion graphics, layered B-roll, and clean vocal mastering.',
    client: 'Social Media Client',
    tools: ['Premiere Pro', 'After Effects', 'Audio Mastering'],
    featured: false
  },
  {
    id: 8,
    title: 'Royal Cinematic Wedding Highlight Film',
    category: 'Wedding Films',
    reelSubCategory: 'Wedding',
    tag: 'WEDDING FILM / 16:9',
    year: '2026',
    aspectRatio: '16:9',
    image: 'https://i.ytimg.com/vi/CTIjmVm3FZ8/maxresdefault.jpg',
    embedUrl: 'https://www.youtube.com/embed/CTIjmVm3FZ8?autoplay=1',
    description:
      'Emotional 16:9 wedding highlight film weaving candid ceremony moments, multi-cam vow audio, warm filmic color grading, and orchestral BGM.',
    client: 'Wedding Film Production',
    tools: ['Premiere Pro', 'DaVinci Resolve', 'After Effects'],
    featured: false
  },
  {
    id: 9,
    title: 'Pre-Wedding & Love Story — Widescreen Cut',
    category: 'Wedding Films',
    reelSubCategory: 'Wedding',
    tag: 'PRE-WEDDING / 16:9',
    year: '2026',
    aspectRatio: '16:9',
    image: 'https://i.ytimg.com/vi/O0U1Mf1Ifa8/maxresdefault.jpg',
    embedUrl: 'https://www.youtube.com/embed/O0U1Mf1Ifa8?autoplay=1',
    description:
      'Romantic widescreen pre-wedding film crafted with slow-motion speed ramps, golden-hour LUT grading, and seamless lyrical transitions.',
    client: 'Luxury Wedding Studio',
    tools: ['DaVinci Resolve', 'Premiere Pro', 'Motion Titles'],
    featured: false
  },
  {
    id: 10,
    title: 'Grand Celebration & Ceremony Teaser Film',
    category: 'Wedding Films',
    reelSubCategory: 'Wedding',
    tag: 'WEDDING TEASER / 16:9',
    year: '2026',
    aspectRatio: '16:9',
    image: 'https://i.ytimg.com/vi/XGSO3ZdkO0M/maxresdefault.jpg',
    embedUrl: 'https://www.youtube.com/embed/XGSO3ZdkO0M?autoplay=1',
    description:
      'High-energy widescreen wedding teaser capturing vibrant rituals, family emotions, multi-track sound design, and rich skin-tone color correction.',
    client: 'Destination Wedding Client',
    tools: ['DaVinci Resolve', 'Premiere Pro', 'After Effects'],
    featured: false
  },
  {
    id: 11,
    title: 'Brand Launch & Lifestyle Showcase Reel',
    category: 'Brand & Commercials',
    tag: 'BRAND REEL / 9:16',
    year: '2026',
    aspectRatio: '9:16',
    image: 'https://i.ytimg.com/vi/cHQq797wIdc/maxresdefault.jpg',
    embedUrl: 'https://www.youtube.com/embed/cHQq797wIdc?autoplay=1',
    description:
      'Energetic lifestyle and hospitality launch reel with speed-ramped camera movements, warm color tones, and upbeat percussive cuts.',
    client: 'Lifestyle & Retail Brand',
    tools: ['Premiere Pro', 'DaVinci Resolve', 'CapCut Pro'],
    featured: false
  },
  {
    id: 12,
    title: 'Editorial Fashion & Lookbook Reel',
    category: 'Fashion Reels',
    tag: 'FASHION / 9:16',
    year: '2026',
    aspectRatio: '9:16',
    image: 'https://i.ytimg.com/vi/4vm9XMPDPMo/maxresdefault.jpg',
    embedUrl: 'https://www.youtube.com/embed/4vm9XMPDPMo?autoplay=1',
    description:
      'Stylized 9:16 fashion showcase highlighting outfit transitions, rhythmic velocity curves, and rich skin-tone color grading.',
    client: 'Fashion & Apparel Label',
    tools: ['Premiere Pro', 'DaVinci Resolve', 'After Effects'],
    featured: false
  },
  {
    id: 13,
    title: 'Timeless Wedding Story & Reception Film',
    category: 'Wedding Films',
    reelSubCategory: 'Wedding',
    tag: 'WEDDING FILM / 16:9',
    year: '2026',
    aspectRatio: '16:9',
    image: 'https://i.ytimg.com/vi/vecwFjjGzlQ/maxresdefault.jpg',
    embedUrl: 'https://www.youtube.com/embed/vecwFjjGzlQ?autoplay=1',
    description:
      'Complete 16:9 wedding documentary edit blending heartfelt family speeches, atmospheric SFX, and timeless cinematic color grading.',
    client: 'Wedding Film Partner',
    tools: ['Premiere Pro', 'DaVinci Resolve', 'Audition'],
    featured: false
  },
  {
    id: 14,
    title: 'AI Concept & Visual Effects Short 04',
    category: 'Reels',
    reelSubCategory: 'AI',
    tag: 'AI REEL / 9:16',
    year: '2026',
    aspectRatio: '9:16',
    image: 'https://i.ytimg.com/vi/1Efx6Tkbl1c/maxresdefault.jpg',
    embedUrl: 'https://www.youtube.com/embed/1Efx6Tkbl1c?autoplay=1',
    description:
      'Creative AI-generated vertical reel combining stylized visual prompts, rhythmic cuts, and layered sound effects for high engagement.',
    client: 'AI Reels Showcase',
    tools: ['Premiere Pro', 'After Effects', 'AI Video Synthesis'],
    featured: false
  },
  {
    id: 15,
    title: 'AI Motion & Cinematic Montage Reel 05',
    category: 'Reels',
    reelSubCategory: 'AI',
    tag: 'AI REEL / 9:16',
    year: '2026',
    aspectRatio: '9:16',
    image: 'https://i.ytimg.com/vi/Rt7qnW8gZCc/maxresdefault.jpg',
    embedUrl: 'https://www.youtube.com/embed/Rt7qnW8gZCc?autoplay=1',
    description:
      'Fast-cut AI montage driven by bass-synced transitions, dynamic zoom keyframes, and vibrant color grading.',
    client: 'AI Creative Lab',
    tools: ['Premiere Pro', 'After Effects', 'DaVinci Resolve'],
    featured: false
  },
  {
    id: 16,
    title: 'Modern Commercial & Product Teaser',
    category: 'Brand & Commercials',
    tag: 'COMMERCIAL / 9:16',
    year: '2026',
    aspectRatio: '9:16',
    image: 'https://i.ytimg.com/vi/pi-3-xqj_-Q/maxresdefault.jpg',
    embedUrl: 'https://www.youtube.com/embed/pi-3-xqj_-Q?autoplay=1',
    description:
      'Sleek vertical teaser crafted to spotlight product aesthetics with smooth velocity ramps and crisp whoosh/riser SFX.',
    client: 'Commercial Client',
    tools: ['After Effects', 'Premiere Pro', 'Sound Design'],
    featured: false
  },
  {
    id: 17,
    title: 'Aesthetic Fashion & Streetwear Cut',
    category: 'Fashion Reels',
    tag: 'FASHION / 9:16',
    year: '2026',
    aspectRatio: '9:16',
    image: 'https://i.ytimg.com/vi/5ullDmwISHI/maxresdefault.jpg',
    embedUrl: 'https://www.youtube.com/embed/5ullDmwISHI?autoplay=1',
    description:
      'Urban fashion reel blending editorial framing, film grain texture, and seamless match-cut transitions.',
    client: 'Fashion Brand',
    tools: ['DaVinci Resolve', 'Premiere Pro', 'After Effects'],
    featured: false
  },
  {
    id: 18,
    title: 'Public Campaign & Impact Message Reel',
    category: 'Election & Political',
    tag: 'CAMPAIGN / 9:16',
    year: '2026',
    aspectRatio: '9:16',
    image: 'https://i.ytimg.com/vi/Cpp2cA3fy6I/maxresdefault.jpg',
    embedUrl: 'https://www.youtube.com/embed/Cpp2cA3fy6I?autoplay=1',
    description:
      'High-impact public outreach and political campaign reel edited for emotional resonance, bold subtitle readability, and strong narrative authority.',
    client: 'Campaign Media',
    tools: ['Premiere Pro', 'After Effects', 'DaVinci Resolve'],
    featured: false
  },
  {
    id: 19,
    title: 'Signature Post-Production Highlight Reel',
    category: 'Reels',
    reelSubCategory: 'Client',
    tag: 'CLIENT REEL / 9:16',
    year: '2026',
    aspectRatio: '9:16',
    image: 'https://i.ytimg.com/vi/xbQW2cDrOXY/maxresdefault.jpg',
    embedUrl: 'https://www.youtube.com/embed/xbQW2cDrOXY?autoplay=1',
    description:
      'Polished vertical showcase bringing together precision cutting, custom graphic overlays, and balanced audio mastering.',
    client: 'Client Showcase',
    tools: ['Premiere Pro', 'After Effects', 'DaVinci Resolve'],
    featured: false
  }
];