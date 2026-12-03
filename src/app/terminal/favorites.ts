export interface FavoriteGroup {
  category: string;
  description: string;
}

export const FAVORITES: FavoriteGroup[] = [
  {
    category: 'Watching',
    description: 'Anime, K-dramas, and movies.',
  },
  {
    category: 'Listening',
    description: 'A mix of Korean, English, and Russian music.',
  },
  {
    category: 'Music-making',
    description: 'Singing and playing the ukulele.',
  },
  {
    category: 'Staying active',
    description: 'Sports, especially badminton.',
  },
  {
    category: 'Creating',
    description: 'DIY crafts and small electronics projects.',
  },
];
