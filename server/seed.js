// seed.js — Populate database with sample data
// Run with: node seed.js
require('dotenv').config();
const mongoose  = require('mongoose');
const bcrypt    = require('bcryptjs');
const connectDB = require('./config/db');
const User      = require('./models/User');
const Resource  = require('./models/Resource');
const Counselor = require('./models/Counselor');
const CommunityPost = require('./models/CommunityPost');
const MoodEntry = require('./models/MoodEntry');

const seed = async () => {
  await connectDB();

  // Clear existing data
  await User.deleteMany();
  await Resource.deleteMany();
  await Counselor.deleteMany();
  await CommunityPost.deleteMany();
  await MoodEntry.deleteMany();
  console.log('🗑️  Old data cleared');

  // ── Create test user ──────────────────────────────────────
  const user = await User.create({
    name: 'Test User',
    email: 'test@test.com',
    password: 'password123',
  });
  console.log('👤 Test user created: test@test.com / password123');

  // ── Resources ─────────────────────────────────────────────
  await Resource.insertMany([
    {
      title: 'Understanding Anxiety: A Beginner\'s Guide',
      description: 'Learn to recognize anxiety symptoms, causes, and effective coping strategies used in everyday life.',
      url: 'https://www.mind.org.uk/information-support/types-of-mental-health-problems/anxiety-and-panic-attacks/',
      category: 'Article',
      tags: ['anxiety', 'coping', 'mental health'],
    },
    {
      title: 'iCall — Free Telecounseling (India)',
      description: 'iCall is a psychosocial helpline set up by TISS providing professional counseling services.',
      url: 'https://icallhelpline.org/',
      category: 'Hotline',
      tags: ['india', 'helpline', 'free'],
    },
    {
      title: '5-Minute Box Breathing Exercise',
      description: 'A simple breathing technique: inhale 4s, hold 4s, exhale 4s, hold 4s. Reduces stress instantly.',
      url: '',
      category: 'Exercise',
      tags: ['breathing', 'stress', 'relaxation'],
    },
    {
      title: 'Headspace — Meditation App',
      description: 'Guided meditation and mindfulness app. Helps reduce stress, improve focus and sleep.',
      url: 'https://www.headspace.com',
      category: 'App',
      tags: ['meditation', 'sleep', 'mindfulness'],
    },
    {
      title: 'Depression: What You Need to Know',
      description: 'Comprehensive guide to understanding depression — symptoms, treatments, and when to seek help.',
      url: 'https://www.nimh.nih.gov/health/publications/depression',
      category: 'Article',
      tags: ['depression', 'treatment', 'awareness'],
    },
    {
      title: 'Progressive Muscle Relaxation',
      description: 'Tense and release muscle groups to release physical tension and calm your mind.',
      url: '',
      category: 'Exercise',
      tags: ['relaxation', 'body', 'stress'],
    },
    {
      title: 'Vandrevala Foundation Helpline',
      description: '24/7 free mental health helpline available across India. Call 1860-2662-345.',
      url: 'https://www.vandrevalafoundation.com',
      category: 'Hotline',
      tags: ['india', '24/7', 'crisis'],
    },
    {
      title: 'How to Practice Gratitude Daily',
      description: 'Simple techniques to build a daily gratitude habit and boost your mental wellbeing.',
      url: '',
      category: 'Article',
      tags: ['gratitude', 'positivity', 'habit'],
    },
  ]);
  console.log('📚 Resources seeded');

  // ── Counselors ────────────────────────────────────────────
  await Counselor.insertMany([
    {
      name: 'Dr. Priya Nair',
      specialization: 'Anxiety & Depression',
      email: 'priya.nair@example.com',
      phone: '+91-98765-43210',
      available: true,
      bio: '10+ years of experience in Cognitive Behavioral Therapy (CBT). Specializes in treating anxiety, depression, and stress-related disorders.',
      experience: '10 years',
      rating: 5,
    },
    {
      name: 'Mr. Ravi Kumar',
      specialization: 'Stress & Burnout',
      email: 'ravi.kumar@example.com',
      phone: '+91-91234-56789',
      available: true,
      bio: 'Certified mindfulness coach and stress management counselor. Helps professionals dealing with burnout and work-life balance issues.',
      experience: '7 years',
      rating: 4,
    },
    {
      name: 'Dr. Ananya Sharma',
      specialization: 'Trauma & PTSD',
      email: 'ananya.sharma@example.com',
      phone: '+91-99887-76655',
      available: false,
      bio: 'Specializes in trauma-informed therapy and EMDR treatment. Works with survivors of abuse, accidents, and grief.',
      experience: '12 years',
      rating: 5,
    },
    {
      name: 'Ms. Deepa Menon',
      specialization: 'Relationships & Family',
      email: 'deepa.menon@example.com',
      phone: '+91-98001-12345',
      available: true,
      bio: 'Family therapist and couples counselor. Helps navigate relationship conflicts, communication issues, and family dynamics.',
      experience: '8 years',
      rating: 4,
    },
  ]);
  console.log('👩‍⚕️ Counselors seeded');

  // ── Community Posts ───────────────────────────────────────
  const p1 = await CommunityPost.create({
    title: 'Feeling overwhelmed at work — anyone else?',
    content: 'Lately I have been feeling completely drained after work. I can\'t seem to switch off even at home. Does anyone have tips for managing work stress?',
    anonymous: true,
    authorName: 'Anonymous',
    tags: ['work', 'stress', 'burnout'],
    likes: 12,
    comments: [
      { content: 'I feel the same. Setting a strict "no emails after 7pm" rule helped me a lot.', anonymous: true, authorName: 'Anonymous' },
      { content: 'Try a short walk after work before coming home. It helps transition mentally.', anonymous: true, authorName: 'Anonymous' },
    ],
  });

  await CommunityPost.create({
    title: 'Small wins today — sharing some positivity 🌟',
    content: 'I managed to get out of bed on time, drink water, and take a short walk. These sound small but for me they are huge victories. Celebrate small wins everyone!',
    anonymous: false,
    author: user._id,
    authorName: user.name,
    tags: ['positivity', 'recovery', 'motivation'],
    likes: 24,
    comments: [
      { content: 'This is so inspiring! Small steps lead to big changes.', anonymous: true, authorName: 'Anonymous' },
    ],
  });

  await CommunityPost.create({
    title: 'Has anyone tried journaling for anxiety?',
    content: 'My therapist suggested journaling every morning. I have been doing it for 2 weeks now and I feel like it is helping. Curious if others have tried this.',
    anonymous: true,
    authorName: 'Anonymous',
    tags: ['anxiety', 'journaling', 'tips'],
    likes: 18,
    comments: [],
  });
  console.log('💬 Community posts seeded');

  // ── Mood Entries for test user ────────────────────────────
  const moodData = [
    { mood: 2, emoji: '😕', note: 'Tough morning', daysAgo: 6 },
    { mood: 3, emoji: '😐', note: 'Feeling okay', daysAgo: 5 },
    { mood: 3, emoji: '😐', note: '',              daysAgo: 4 },
    { mood: 4, emoji: '😊', note: 'Had a good lunch with friend', daysAgo: 3 },
    { mood: 2, emoji: '😕', note: 'Tired and stressed', daysAgo: 2 },
    { mood: 4, emoji: '😊', note: 'Better today!', daysAgo: 1 },
    { mood: 5, emoji: '😄', note: 'Great day overall', daysAgo: 0 },
  ];

  for (const m of moodData) {
    const date = new Date();
    date.setDate(date.getDate() - m.daysAgo);
    await MoodEntry.create({
      user:  user._id,
      mood:  m.mood,
      emoji: m.emoji,
      note:  m.note,
      date,
    });
  }
  console.log('😊 Mood entries seeded');

  console.log('\n✅ Database seeded successfully!');
  console.log('🔑 Login: test@test.com / password123');
  process.exit(0);
};

seed().catch((err) => {
  console.error('Seed error:', err);
  process.exit(1);
});
