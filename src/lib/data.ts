import { Instagram, Linkedin, Twitter } from 'lucide-react';

export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/projects', label: 'Projects' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export const socialLinks = [
  { name: 'Instagram', href: '#', icon: Instagram },
  { name: 'Twitter', href: '#', icon: Twitter },
  { name: 'LinkedIn', href: '#', icon: Linkedin },
];

export const projects = [
  {
    title: 'Urban Exploration',
    slug: 'urban-exploration',
    description: 'A deep dive into the concrete jungles, capturing the life and architecture of cities.',
    coverImageId: 'project-urban-cover',
    imageIds: ['urban-1', 'urban-2', 'urban-3', 'gallery-1', 'gallery-6'],
  },
  {
    title: 'Nature\'s Whispers',
    slug: 'natures-whispers',
    description: 'Discover the serene beauty of the natural world, from vast landscapes to minute details.',
    coverImageId: 'project-nature-cover',
    imageIds: ['nature-1', 'nature-2', 'nature-3', 'gallery-7', 'gallery-8'],
  },
  {
    title: 'Human Canvas',
    slug: 'human-canvas',
    description: 'A collection of portraits that tell the stories of the people behind the faces.',
    coverImageId: 'project-portraits-cover',
    imageIds: ['portrait-1', 'portrait-2', 'portrait-3', 'author-portrait'],
  },
];
