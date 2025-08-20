// Mock data for LinguaConnect
export const languages = [
  { id: 'all', name: 'All Languages', count: 674 },
  { id: 'english', name: 'English', count: 394 },
  { id: 'spanish', name: 'Spanish', count: 156 },
  { id: 'french', name: 'French', count: 128 },
  { id: 'german', name: 'German', count: 95 },
  { id: 'japanese', name: 'Japanese', count: 87 },
  { id: 'korean', name: 'Korean', count: 76 },
  { id: 'italian', name: 'Italian', count: 65 },
  { id: 'portuguese', name: 'Portuguese', count: 58 },
  { id: 'chinese', name: 'Chinese', count: 54 },
  { id: 'arabic', name: 'Arabic', count: 47 },
  { id: 'russian', name: 'Russian', count: 43 },
  { id: 'hindi', name: 'Hindi', count: 41 },
  { id: 'dutch', name: 'Dutch', count: 32 },
  { id: 'swedish', name: 'Swedish', count: 28 }
];

export const userGroups = [
  {
    id: 1,
    languages: ['Spanish', 'English'],
    level: 'Intermediate',
    username: 'Maria',
    description: 'Native Spanish speaker looking to practice English conversation. Love discussing travel, culture, and food!',
    avatar: 'https://i.pravatar.cc/150?img=44',
    isOnline: true,
    isFull: false,
    participants: [
      { avatar: 'https://i.pravatar.cc/150?img=32', isOnline: true },
      { avatar: 'https://i.pravatar.cc/150?img=33', isOnline: false }
    ]
  },
  {
    id: 2,
    languages: ['French', 'English'],
    level: 'Advanced',
    username: 'Pierre',
    description: 'Bonjour! French teacher from Paris. Happy to help with pronunciation and grammar while improving my English.',
    avatar: 'https://i.pravatar.cc/150?img=12',
    isOnline: true,
    isFull: false,
    participants: []
  },
  {
    id: 3,
    languages: ['Japanese', 'English'],
    level: 'Any Level',
    username: 'Akiko',
    description: 'こんにちは！Japanese student interested in anime, technology, and cultural exchange.',
    avatar: 'https://i.pravatar.cc/150?img=47',
    isOnline: false,
    isFull: false,
    participants: [
      { avatar: 'https://i.pravatar.cc/150?img=25', isOnline: true }
    ]
  },
  {
    id: 4,
    languages: ['German'],
    level: 'Upper Advanced',
    username: 'Hans',
    description: 'Guten Tag! Engineering student from Munich. Let\'s discuss technology, philosophy, and German culture.',
    avatar: 'https://i.pravatar.cc/150?img=15',
    isOnline: true,
    isFull: false,
    participants: [
      { avatar: 'https://i.pravatar.cc/150?img=18', isOnline: false },
      { avatar: 'https://i.pravatar.cc/150?img=19', isOnline: true }
    ]
  },
  {
    id: 5,
    languages: ['Korean', 'English'],
    level: 'Intermediate',
    username: 'Jisoo',
    description: '안녕하세요! K-pop fan and Korean language enthusiast. Let\'s practice together!',
    avatar: 'https://i.pravatar.cc/150?img=41',
    isOnline: true,
    isFull: false,
    participants: [
      { avatar: 'https://i.pravatar.cc/150?img=29', isOnline: true },
      { avatar: 'https://i.pravatar.cc/150?img=31', isOnline: true },
      { avatar: 'https://i.pravatar.cc/150?img=35', isOnline: false }
    ]
  },
  {
    id: 6,
    languages: ['Italian', 'English'],
    level: 'Any Level',
    username: 'Luca',
    description: 'Ciao! Chef from Rome. Love talking about Italian cuisine, travel, and Mediterranean culture.',
    avatar: 'https://i.pravatar.cc/150?img=14',
    isOnline: false,
    isFull: false,
    participants: []
  },
  {
    id: 7,
    languages: ['Portuguese', 'Spanish'],
    level: 'Advanced',
    username: 'Isabella',
    description: 'Olá! Brazilian Portuguese teacher. Fluent in Spanish too. Let\'s practice together!',
    avatar: 'https://i.pravatar.cc/150?img=43',
    isOnline: true,
    isFull: false,
    participants: [
      { avatar: 'https://i.pravatar.cc/150?img=36', isOnline: false }
    ]
  },
  {
    id: 8,
    languages: ['Chinese', 'English'],
    level: 'Intermediate',
    username: 'Wei',
    description: '你好！Software developer from Shanghai. Interested in technology, business, and cultural exchange.',
    avatar: 'https://i.pravatar.cc/150?img=17',
    isOnline: true,
    isFull: true,
    participants: [
      { avatar: 'https://i.pravatar.cc/150?img=21', isOnline: true },
      { avatar: 'https://i.pravatar.cc/150?img=23', isOnline: false },
      { initials: 'JS', isOnline: true }
    ]
  },
  {
    id: 9,
    languages: ['Arabic', 'French'],
    level: 'Upper Advanced',
    username: 'Amira',
    description: 'مرحبا! Arabic and French literature student from Morocco. Love discussing books and poetry.',
    avatar: 'https://i.pravatar.cc/150?img=45',
    isOnline: false,
    isFull: false,
    participants: []
  },
  {
    id: 10,
    languages: ['Russian', 'English'],
    level: 'Any Level',
    username: 'Dmitri',
    description: 'Привет! Russian history professor from Moscow. Happy to share knowledge about Russian culture.',
    avatar: 'https://i.pravatar.cc/150?img=13',
    isOnline: true,
    isFull: false,
    participants: [
      { avatar: 'https://i.pravatar.cc/150?img=27', isOnline: true }
    ]
  },
  {
    id: 11,
    languages: ['Hindi', 'English'],
    level: 'Intermediate',
    username: 'Priya',
    description: 'नमस्ते! Indian software engineer. Love Bollywood, yoga, and discussing Indian philosophy.',
    avatar: 'https://i.pravatar.cc/150?img=46',
    isOnline: true,
    isFull: false,
    participants: []
  },
  {
    id: 12,
    languages: ['Dutch', 'English'],
    level: 'Advanced',
    username: 'Emma',
    description: 'Hallo! Dutch designer from Amsterdam. Interested in art, design, and sustainable living.',
    avatar: 'https://i.pravatar.cc/150?img=48',
    isOnline: false,
    isFull: false,
    participants: [
      { avatar: 'https://i.pravatar.cc/150?img=38', isOnline: false }
    ]
  }
];

export const speedFilters = [
  { id: 'slow', label: 'Slow', active: false },
  { id: 'normal', label: 'Normal', active: false },
  { id: 'fast', label: 'Fast', active: false }
];