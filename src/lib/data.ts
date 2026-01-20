import type { Writer, Newsletter, Subscriber } from './types';

export const writers: Writer[] = [
  {
    id: 'w1',
    name: 'Elena Vance',
    email: 'elena.vance@example.com',
    avatarUrl: 'writer-avatar-1',
    bio: 'Exploring the intersection of technology, philosophy, and future societies. Join me for a deep dive into what\'s next.',
    subscriptionPrice: 5,
  },
  {
    id: 'w2',
    name: 'Marcus Holloway',
    email: 'marcus.holloway@example.com',
    avatarUrl: 'writer-avatar-2',
    bio: 'A weekly digest on sustainable living, minimalist design, and conscious consumerism. Small changes, big impact.',
    subscriptionPrice: 7,
  },
  {
    id: 'w3',
    name: 'Isabella Rossi',
    email: 'isabella.rossi@example.com',
    avatarUrl: 'writer-avatar-3',
    bio: 'Unpacking the art of storytelling in business. Learn how to build a brand that captivates and connects.',
    subscriptionPrice: 10,
  },
  {
    id: 'w4',
    name: 'Jian Li',
    email: 'jian.li@example.com',
    avatarUrl: 'writer-avatar-4',
    bio: 'Your weekly briefing on global economic trends, market analysis, and investment strategies. Stay ahead of the curve.',
    subscriptionPrice: 15,
  },
];

export const newsletters: Newsletter[] = [
  {
    id: 'n1',
    writerId: 'w1',
    title: 'The Digital Agora',
    content: 'In the heart of our digital age, a new kind of public square is emerging. Unlike the stone-paved agoras of ancient Greece, where citizens gathered to trade goods and ideas, today\'s forums are built from code and pixels. This shift from physical to virtual has profound implications for how we conduct our social, political, and economic lives. This newsletter will explore the architecture of this new space, the rules that govern it, and the behaviors it encourages. We will examine how platforms like Twitter, Facebook, and even niche forums are shaping public discourse, for better and for worse. The promise was a democratization of voice, but have we instead created echo chambers and digital mobs? Let\'s begin by dissecting the very concept of "community" in an online context. What does it mean to belong to a group of people you may never meet in person?',
    publishedAt: '2023-10-26T10:00:00Z',
    preview: 'In the heart of our digital age, a new kind of public square is emerging. Unlike the stone-paved agoras of ancient Greece, where citizens gathered to trade goods and ideas, today\'s forums are built from code and pixels.'
  },
  {
    id: 'n2',
    writerId: 'w1',
    title: 'Echoes of Tomorrow',
    content: 'Last week, we discussed the "Digital Agora." This week, we delve into a consequence of its design: the algorithmic echo chamber. Recommendation engines, designed to keep us engaged, learn our preferences and feed us a steady diet of content that confirms our existing beliefs. While this can create a comfortable, personalized experience, it also insulates us from differing perspectives. This intellectual isolation can lead to polarization and an inability to find common ground. Is it possible to design algorithms that challenge us instead of just comforting us? Some companies are experimenting with "serendipity" features, intentionally injecting novel or opposing viewpoints into user feeds. The results are mixed, but the effort marks a crucial recognition of the problem. We must demand more from our digital environments than just a mirror reflecting our own views.',
    publishedAt: '2023-11-02T10:00:00Z',
    preview: 'Last week, we discussed the "Digital Agora." This week, we delve into a consequence of its design: the algorithmic echo chamber. Recommendation engines, designed to keep us engaged, learn our preferences and feed us a steady diet of content that confirms our existing beliefs.'
  },
  {
    id: 'n3',
    writerId: 'w2',
    title: 'The Intentional Wardrobe',
    content: 'Open your closet. What do you see? A collection of items you love, or a chaotic mix of impulse buys and things you "should" wear? The concept of an intentional wardrobe is not about stark minimalism, but about curating a collection of garments that bring you joy, fit your lifestyle, and are made to last. It starts with understanding your personal style, not a fleeting trend. For one week, track what you actually wear. You might be surprised. This data is the foundation of your intentional wardrobe. From there, we can begin the process of letting go of what doesn\'t serve you and thoughtfully adding pieces that will. The goal is to make getting dressed the easiest, most enjoyable part of your day, not a source of stress and decision fatigue.',
    publishedAt: '2023-11-01T12:00:00Z',
    preview: 'Open your closet. What do you see? A collection of items you love, or a chaotic mix of impulse buys and things you "should" wear? The concept of an intentional wardrobe is not about stark minimalism, but about curating a collection of garments that bring you joy, fit your lifestyle, and are made to last.'
  },
   {
    id: 'n4',
    writerId: 'w3',
    title: 'Your Brand\'s Origin Story',
    content: 'Every great brand has an origin story. Think of Apple in the garage, or Patagonia\'s founding by a group of climbers. These narratives are not just marketing fluff; they are the bedrock of a brand\'s identity. They communicate values, purpose, and a human element that customers can connect with on an emotional level. What is your brand\'s origin story? It doesn\'t have to be dramatic. It can be the simple story of why you started, the problem you wanted to solve, or the passion that drives you. In this issue, we\'ll walk through a framework for unearthing and articulating your origin story. This is the first and most crucial chapter in your brand\'s narrative, the one that will hook your audience and make them want to follow along for the journey.',
    publishedAt: '2023-10-15T09:00:00Z',
    preview: 'Every great brand has an origin story. Think of Apple in the garage, or Patagonia\'s founding by a group of climbers. These narratives are not just marketing fluff; they are the bedrock of a brand\'s identity.'
  },
];

export const subscribers: Subscriber[] = [
  { id: 's1', email: 'subscriber1@example.com', writerId: 'w1', subscribedAt: '2023-01-15T10:00:00Z' },
  { id: 's2', email: 'subscriber2@example.com', writerId: 'w1', subscribedAt: '2023-02-20T11:30:00Z' },
  { id: 's3', email: 'subscriber3@example.com', writerId: 'w2', subscribedAt: '2023-03-01T09:00:00Z' },
  { id: 's4', email: 'subscriber4@example.com', writerId: 'w3', subscribedAt: '2023-04-10T14:00:00Z' },
  { id: 's5', email: 'subscriber5@example.com', writerId: 'w1', subscribedAt: '2023-05-05T18:45:00Z' },
  { id: 's6', email: 'subscriber6@example.com', writerId: 'w4', subscribedAt: '2023-06-12T08:00:00Z' },
  { id: 's7', email: 'subscriber7@example.com', writerId: 'w2', subscribedAt: '2023-07-21T16:20:00Z' },
  { id: 's8', email: 'subscriber8@example.com', writerId: 'w3', subscribedAt: '2023-08-19T13:10:00Z' },
  { id: 's9', email: 'subscriber9@example.com', writerId: 'w4', subscribedAt: '2023-09-22T11:05:00Z' },
  { id: 's10', email: 'subscriber10@example.com', writerId: 'w1', subscribedAt: '2023-10-30T17:00:00Z' },
];
