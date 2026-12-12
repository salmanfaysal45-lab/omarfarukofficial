import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  ArrowRight, ArrowUpRight, Award, BookOpen, Calendar, CheckCircle2,
  ChevronDown, Clock, Compass, Copy, ExternalLink, FileText, Globe,
  HeartHandshake, Layers, LayoutDashboard, Lock, LogOut, Mail, MapPin,
  Menu, MessageCircle, MessageSquare, Package, Phone, Plus, Printer,
  Search, Send, Share2, Shield, ShieldCheck, Target, Trash2, TrendingUp,
  Upload, User, UserCheck, UserPlus, Users, X, AlertCircle, Sparkles,
  Briefcase, Mic, Network, Lightbulb, CheckSquare, Sliders
} from 'lucide-react';
import { initializeApp, getApps } from 'firebase/app';
import {
  getAuth, signInAnonymously, signInWithCustomToken, signInWithEmailAndPassword,
  sendPasswordResetEmail, onAuthStateChanged
} from 'firebase/auth';
import {
  getFirestore, collection, doc, setDoc, addDoc, updateDoc, deleteDoc,
  onSnapshot, getDocs
} from 'firebase/firestore';

// ============================================================================
// 1. FIREBASE INITIALIZATION (STRICT SINGLE-INSTANCE & SAFE FALLBACK)
// ============================================================================
const appId = typeof __app_id !== 'undefined' ? __app_id : 'omar-faruk-dxn-brand';
let firebaseApp = null;
let auth = null;
let db = null;

try {
  const rawConfig = typeof __firebase_config !== 'undefined' ? __firebase_config : null;
  if (rawConfig) {
    const firebaseConfig = typeof rawConfig === 'string' ? JSON.parse(rawConfig) : rawConfig;
    firebaseApp = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
    auth = getAuth(firebaseApp);
    db = getFirestore(firebaseApp);
  }
} catch (err) {
  console.error('Firebase initialization notice:', err);
}

const getPublicCol = (colName) => (db ? collection(db, 'artifacts', appId, 'public', 'data', colName) : null);
const getPublicDoc = (colName, docId) => (db ? doc(db, 'artifacts', appId, 'public', 'data', colName, docId) : null);

// ============================================================================
// 2. OFFICIAL CONSTANTS & VERIFIED DEFAULT DATA (ZERO FABRICATED CLAIMS)
// ============================================================================
const OFFICIAL_REG_URL = 'https://eworld.dxn2u.com/auth/register/distributor/?sponsor_code=829004420';
const SPONSOR_CODE = '829004420';


const BrandIcon = ({ path, className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true"><path d={path} /></svg>
);
const BRAND_PATHS = {
  whatsapp: 'M17.5 14.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.5 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.2 5.1 4.49.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35M12.04 2C6.56 2 2.1 6.45 2.1 11.93c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22c5.48 0 9.93-4.45 9.93-9.93C21.97 6.45 17.52 2 12.04 2m0 18.13a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 1 1 6.97 3.86',
  facebook: 'M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.09 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.49h-2.8V24C19.62 23.1 24 18.1 24 12.07',
  messenger: 'M12 0C5.24 0 .29 4.95.29 11.03c0 3.47 1.43 6.57 3.72 8.72.19.18.31.43.31.7l.05 2.18c.02.57.61.94 1.13.71l2.43-1.07c.18-.08.38-.09.57-.03.98.3 2.01.46 3.08.46 6.76 0 11.71-4.95 11.71-11.03C23.29 4.95 18.76 0 12 0m6.52 8.37l-3.22 5.11c-.42.66-1.29.84-1.94.4l-2.56-1.92a.6.6 0 0 0-.72 0l-3.46 2.63c-.46.35-1.06-.2-.78-.72l3.22-5.11c.42-.66 1.29-.84 1.94-.4l2.56 1.92c.21.16.5.16.72 0l3.46-2.63c.46-.35 1.06.2.78.72',
  instagram: 'M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16M12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95C23.73 2.7 21.31.27 16.95.07 15.67.01 15.26 0 12 0m0 5.84A6.16 6.16 0 1 0 18.16 12 6.16 6.16 0 0 0 12 5.84M12 16a4 4 0 1 1 4-4 4 4 0 0 1-4 4m7.85-10.4a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0',
  tiktok: 'M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 1 1-2.31-2.84v-3.5a6.37 6.37 0 1 0 5.76 6.33V8.75a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.18'
};

const DEFAULT_PROFILE = {
  fullName: 'Omar Faruk Bhuiyan',
  primaryTitle: 'DXN BRAND AMBASSADOR & DISTRIBUTOR PARTNER',
  location: 'Bangladesh',
  phone: '+8801622-635997',
  phoneHref: 'tel:+8801622635997',
  whatsappUrl: 'https://wa.me/8801622635997',
  facebookUrl: 'https://www.facebook.com/omar.faruk.bhuiyan.2',
  instagramUrl: 'https://www.instagram.com/omar_faruk_bhuiyan_07/',
  tiktokUrl: 'https://www.tiktok.com/@omar_faruk_bhuiyan_22',
  messengerUrl: 'https://m.me/omar.faruk.bhuiyan.2',
  registrationUrl: OFFICIAL_REG_URL,
  sponsorCode: SPONSOR_CODE,
  portraitUrl: '/photo-hero.jpg',
  heroHeadlineBn: 'নেতৃত্ব, জ্ঞান ও সহযোগিতার মাধ্যমে নতুন সম্ভাবনার পথে।',
  heroSubheadingBn: '২ বছরের অভিজ্ঞতা ও ১০,০০০+ সদস্যের টিম নিয়ে DXN সম্পর্কে জানুন, পণ্য সম্পর্কে সচেতন হোন এবং একটি সহযোগিতামূলক টিমের সঙ্গে আপনার শেখা ও এগিয়ে যাওয়ার যাত্রা শুরু করুন।',
  introHeadlineBn: 'পরিচয়ের চেয়েও গুরুত্বপূর্ণ হলো কাজের ধরন, দৃষ্টিভঙ্গি ও মানুষের পাশে থাকার মানসিকতা।',
  bioBn: 'আমি ওমর ফারুক ভূঁইয়ান—বাংলাদেশ থেকে কাজ করা একজন DXN Brand Ambassador & Distributor Partner, ডিস্ট্রিবিউটর এবং টিম লিডার। ২ বছরের অভিজ্ঞতায় আমার টিমে ১০,০০০+ সদস্য যুক্ত হয়েছেন। আমার লক্ষ্য হলো নতুন ও আগ্রহী ব্যক্তিদের কাছে DXN-এর পণ্য, ডাইরেক্ট সেলিং কাঠামো এবং সঠিক রেজিস্ট্রেশন প্রক্রিয়া সহজ ও স্বচ্ছভাবে তুলে ধরা। আমি বিশ্বাস করি, সঠিক তথ্য, নিয়মিত শেখা এবং পারস্পরিক সহযোগিতার মাধ্যমেই একটি সুস্থ ও পেশাদার টিম কালচার গড়ে ওঠে।',
  seoTitle: 'Omar Faruk Bhuiyan | DXN Brand Ambassador & Distributor Partner & Team Leader in Bangladesh',
  seoDescription: 'Official personal brand headquarters of Omar Faruk Bhuiyan, DXN Brand Ambassador & Distributor Partner and Team Leader in Bangladesh. Learn about DXN, products, registration, and book a personal meeting.',
  canonicalUrl: 'https://omarfarukbhuiya.com',
  email: 'official.omarfaruk.dxn@gmail.com',
  address: 'Bangladesh',
  portraitSubtitle: 'Entrepreneur • DXN Distributor • Team Leader • Business Mentor',
  monogram: 'OFB'
};

const PROFESSIONAL_IDENTITIES = [
  {
    id: 'ambassador',
    en: 'DXN Brand Ambassador & Distributor Partner',
    bn: 'DXN ব্র্যান্ড অ্যাম্বাসেডর ও ডিস্ট্রিবিউটর পার্টনার',
    icon: Award,
    desc: 'DXN-এর পণ্য সচেতনতা, নৈতিক ডাইরেক্ট সেলিং এবং পেশাদার ব্র্যান্ড প্রতিনিধিত্বের মাধ্যমে সঠিক তথ্য সবার কাছে পৌঁছে দেওয়া।'
  },
  {
    id: 'leader',
    en: 'Team Leader',
    bn: 'টিম লিডার',
    icon: Users,
    desc: 'সদস্যদের সমন্বয়, পারস্পরিক শ্রদ্ধা এবং যৌথ শেখার পরিবেশ তৈরির মাধ্যমে একটি সুশৃঙ্খল টিম পরিচালনা করা।'
  },
  {
    id: 'mentor',
    en: 'Business Mentor',
    bn: 'বিজনেস মেন্টর',
    icon: Compass,
    desc: 'নতুন ডিস্ট্রিবিউটরদের জন্য ধাপে ধাপে ব্যবসায়িক ধারণা, যোগাযোগ দক্ষতা এবং বাস্তবসম্মত পরিকল্পনা তৈরিতে সহায়তা করা।'
  },
  {
    id: 'product-guide',
    en: 'Product Knowledge Guide',
    bn: 'পণ্য জ্ঞান গাইড',
    icon: BookOpen,
    desc: 'DXN-এর বিভিন্ন ক্যাটাগরির পণ্য সম্পর্কে অফিশিয়াল ও যাচাইকৃত তথ্য সহজ বাংলায় উপস্থাপন করা।'
  },
  {
    id: 'team-dev',
    en: 'Team Development',
    bn: 'টিম ডেভেলপমেন্ট গাইড',
    icon: Layers,
    desc: 'নিয়মিত আলোচনা, ফলো-আপ এবং দক্ষতা উন্নয়নের মাধ্যমে টিমের প্রতিটি সদস্যের ব্যক্তিগত অগ্রগতিতে পাশে থাকা।'
  },
  {
    id: 'relationship',
    en: 'Relationship Building',
    bn: 'সম্পর্ক উন্নয়ন কৌশলবিদ',
    icon: HeartHandshake,
    desc: 'স্বল্পমেয়াদি লেনদেনের বদলে দীর্ঘমেয়াদি আস্থা, স্বচ্ছ যোগাযোগ এবং মানবিক সম্পর্ক গড়ে তোলায় গুরুত্ব দেওয়া।'
  }
];

const CAPABILITY_ICONS = [
  Award, Users, Compass, Briefcase, Target, TrendingUp, MessageCircle, Mic,
  HeartHandshake, Network, Sparkles, UserCheck, Lightbulb, Shield, Users, BookOpen,
  Package, UserPlus, Globe, Layers, Clock, TrendingUp, CheckSquare, Sliders
];

const DEFAULT_CAPABILITIES = [
  { id: 'c1', num: '01', en: 'Leadership & Team Management', bn: 'নেতৃত্ব ও টিম ব্যবস্থাপনা', category: 'Leadership', desc: 'টিমের লক্ষ্য নির্ধারণ, সমন্বয় এবং দায়িত্বশীল নেতৃত্বের মাধ্যমে সবার অংশগ্রহণ নিশ্চিত করা।' },
  { id: 'c2', num: '02', en: 'Team Building', bn: 'টিম বিল্ডিং', category: 'Team Management', desc: 'সমান মানসিকতা ও শেখার আগ্রহী মানুষদের নিয়ে একটি সহযোগিতামূলক দল গঠন করা।' },
  { id: 'c3', num: '03', en: 'Mentorship', bn: 'মেন্টরশিপ ও দিকনির্দেশনা', category: 'Mentorship', desc: 'নতুন সদস্যদের প্রাথমিক সংশয় দূর করে সঠিক পথে এগোতে ব্যক্তিগত গাইডলাইন প্রদান।' },
  { id: 'c4', num: '04', en: 'Business Development', bn: 'ব্যবসায়িক উন্নয়ন', category: 'Business Development', desc: 'ডাইরেক্ট সেলিং কাঠামো বুঝে ধাপে ধাপে টেকসই ব্যবসায়িক কার্যক্রম সম্প্রসারণে সহায়তা।' },
  { id: 'c5', num: '05', en: 'Strategic Planning', bn: 'কৌশলগত পরিকল্পনা', category: 'Business Development', desc: 'বাস্তবসম্মত সময়সূচি ও ধাপ নির্ধারণের মাধ্যমে কাজের ধারাবাহিকতা বজায় রাখা।' },
  { id: 'c6', num: '06', en: 'Goal Setting', bn: 'লক্ষ্য নির্ধারণ', category: 'Personal Development', desc: 'ব্যক্তিগত সক্ষমতা অনুযায়ী স্পষ্ট, পরিমাপযোগ্য ও অর্জনযোগ্য লক্ষ্য ঠিক করতে সাহায্য করা।' },
  { id: 'c7', num: '07', en: 'Communication', bn: 'কার্যকর যোগাযোগ', category: 'Communication', desc: 'স্পষ্ট, মার্জিত ও তথ্যনির্ভর আলোচনার মাধ্যমে যেকোনো বিষয় সহজে বোঝানো।' },
  { id: 'c8', num: '08', en: 'Public Speaking', bn: 'পাবলিক স্পিকিং ও উপস্থাপনা', category: 'Communication', desc: 'সেশন, মিটিং ও টিম আলোচনায় আত্মবিশ্বাসের সঙ্গে তথ্য ও ধারণা উপস্থাপন করা।' },
  { id: 'c9', num: '09', en: 'Relationship Management', bn: 'সম্পর্ক ব্যবস্থাপনা', category: 'Customer Relations', desc: 'টিম সদস্য ও আগ্রহী ব্যক্তিদের সঙ্গে দীর্ঘমেয়াদি আস্থা ও পেশাদার সম্পর্ক বজায় রাখা।' },
  { id: 'c10', num: '10', en: 'Networking', bn: 'পেশাদার নেটওয়ার্কিং', category: 'Business Development', desc: 'সঠিক মানুষের সঙ্গে পরিচিত হওয়া এবং পারস্পরিক উপকারী যোগাযোগের সেতু তৈরি করা।' },
  { id: 'c11', num: '11', en: 'Personal Branding', bn: 'পার্সোনাল ব্র্যান্ডিং', category: 'Personal Development', desc: 'সততা, জ্ঞান ও পেশাদারিত্বের মাধ্যমে নিজের একটি স্বতন্ত্র ও বিশ্বাসযোগ্য পরিচয় গড়ে তোলা।' },
  { id: 'c12', num: '12', en: 'Customer Relationship Management', bn: 'কাস্টমার রিলেশনশিপ ম্যানেজমেন্ট', category: 'Customer Relations', desc: 'পণ্য ব্যবহারকারীদের অভিজ্ঞতা শোনা, সঠিক তথ্য দেওয়া এবং নিয়মিত খোঁজখবর রাখা।' },
  { id: 'c13', num: '13', en: 'Problem Solving', bn: 'সমস্যা সমাধান', category: 'Leadership', desc: 'কাজের পথে আসা বাস্তব বাধাগুলো শান্তভাবে বিশ্লেষণ করে কার্যকর সমাধান খুঁজে বের করা।' },
  { id: 'c14', num: '14', en: 'Conflict Resolution', bn: 'মতপার্থক্য নিরসন', category: 'Team Management', desc: 'টিমের ভেতরে যেকোনো ভুল বোঝাবুঝি নিরপেক্ষ ও শ্রদ্ধাশীল আলোচনার মাধ্যমে সমাধান করা।' },
  { id: 'c15', num: '15', en: 'Team Motivation', bn: 'টিম অনুপ্রেরণা', category: 'Team Management', desc: 'ইতিবাচক মানসিকতা ও বাস্তব উদাহরণের মাধ্যমে সদস্যদের শেখা ও কাজে উৎসাহিত রাখা।' },
  { id: 'c16', num: '16', en: 'Training & Knowledge Sharing', bn: 'প্রশিক্ষণ ও জ্ঞান বিনিময়', category: 'Mentorship', desc: 'নিয়মিত সেশন ও আলোচনার মাধ্যমে টিমের সবার সঙ্গে প্রয়োজনীয় জ্ঞান ভাগ করে নেওয়া।' },
  { id: 'c17', num: '17', en: 'Product Knowledge Sharing', bn: 'পণ্য জ্ঞান প্রচার', category: 'Product Education', desc: 'DXN-এর পণ্যগুলোর ধরন, উপাদান ও অফিশিয়াল ব্যবহারবিধি নির্ভুলভাবে তুলে ধরা।' },
  { id: 'c18', num: '18', en: 'New Member Onboarding', bn: 'নতুন সদস্য অনবোর্ডিং', category: 'Mentorship', desc: 'রেজিস্ট্রেশনের পর নতুন ডিস্ট্রিবিউটরকে প্রাথমিক ধাপ ও নিয়মাবলি সহজে বুঝিয়ে দেওয়া।' },
  { id: 'c19', num: '19', en: 'Business Awareness', bn: 'ব্যবসায়িক সচেতনতা', category: 'Product Education', desc: 'নৈতিক ডাইরেক্ট সেলিং এবং ভ্রান্ত ধারণার মধ্যে পার্থক্য স্পষ্টভাবে তুলে ধরা।' },
  { id: 'c20', num: '20', en: 'Community Building', bn: 'কমিউনিটি বিল্ডিং', category: 'Leadership', desc: 'শেখা, সহযোগিতা ও ইতিবাচক আলোচনার একটি স্বাস্থ্যকর কমিউনিটি গড়ে তোলা।' },
  { id: 'c21', num: '21', en: 'Follow-up Management', bn: 'ফলো-আপ ব্যবস্থাপনা', category: 'Customer Relations', desc: 'আগ্রহী ব্যক্তি ও টিম সদস্যদের প্রশ্নের সময়মতো উত্তর ও ধারাবাহিক সহায়তা নিশ্চিত করা।' },
  { id: 'c22', num: '22', en: 'Growth Mindset Development', bn: 'গ্রোথ মাইন্ডসেট উন্নয়ন', category: 'Personal Development', desc: 'ভুল থেকে শেখা এবং নিজেকে প্রতিদিন একটু একটু করে উন্নত করার মানসিকতা চর্চা করা।' },
  { id: 'c23', num: '23', en: 'Collaboration & Coordination', bn: 'সহযোগিতা ও সমন্বয়', category: 'Team Management', desc: 'টিমের বিভিন্ন সদস্যের কাজের মধ্যে সুন্দর সমন্বয় ও পারস্পরিক সহায়তা নিশ্চিত করা।' },
  { id: 'c24', num: '24', en: 'Professional Development Guidance', bn: 'পেশাদার দক্ষতা উন্নয়ন গাইডলাইন', category: 'Personal Development', desc: 'যোগাযোগ, সময় ব্যবস্থাপনা ও নেতৃত্বের গুণাবলি বিকাশে ধারাবাহিক নির্দেশনা প্রদান।' }
];

const WHY_CONNECT_CARDS = [
  { icon: UserCheck, title: 'ব্যক্তিগত গাইডলাইন', en: 'Personal Guidance', desc: 'আপনার প্রশ্ন ও প্রয়োজন অনুযায়ী সরাসরি আলোচনা এবং ধাপে ধাপে সহজ দিকনির্দেশনা।' },
  { icon: BookOpen, title: 'নতুনদের জন্য সহজ শেখা', en: 'Beginner-Friendly Learning', desc: 'কোনো পূর্ব অভিজ্ঞতা না থাকলেও একদম শুরু থেকে DXN ও ডাইরেক্ট সেলিং বোঝার সুযোগ।' },
  { icon: Package, title: 'সঠিক পণ্য তথ্য', en: 'Product Information', desc: 'অতিরঞ্জিত দাবি নয়, বরং অফিশিয়াল তথ্যের ভিত্তিতে DXN পণ্য সম্পর্কে স্বচ্ছ ধারণা।' },
  { icon: ShieldCheck, title: 'রেজিস্ট্রেশন সহায়তা', en: 'Registration Assistance', desc: 'সঠিক স্পন্সর কোড ও অফিশিয়াল DXN পোর্টালের মাধ্যমে নিরাপদে ডিস্ট্রিবিউটর রেজিস্ট্রেশনে সাহায্য।' },
  { icon: Users, title: 'টিম সহযোগিতা', en: 'Team Collaboration', desc: 'একা নয়, বরং একটি সহায়ক ও শৃঙ্খলাবদ্ধ টিমের সঙ্গে মিলেমিশে শেখার পরিবেশ।' },
  { icon: TrendingUp, title: 'ধারাবাহিক শেখা', en: 'Continuous Learning', desc: 'যোগাযোগ দক্ষতা, পণ্য জ্ঞান ও ব্যক্তিগত উন্নয়নের জন্য নিয়মিত আলোচনা ও ফলো-আপ।' }
];

const CONVERSION_STEPS = [
  { num: '01', label: 'DXN বুঝুন' },
  { num: '02', label: 'পণ্য জানুন' },
  { num: '03', label: 'কাঠামো দেখুন' },
  { num: '04', label: 'প্রশ্ন করুন' },
  { num: '05', label: 'মিটিং বুক করুন' },
  { num: '06', label: 'অফিশিয়াল রেজিস্ট্রেশন' }
];

const LEADERSHIP_PHILOSOPHY = [
  { num: '01', en: 'Responsible Leader', bn: 'দায়িত্বশীল নেতৃত্ব', desc: 'নেতৃত্ব মানে পদবি নয়, বরং প্রতিটি তথ্যের সত্যতা ও মানুষের সময়ের প্রতি দায়িত্ববোধ বজায় রাখা।' },
  { num: '02', en: 'Learning Before Leading', bn: 'নেতৃত্বের আগে শেখা', desc: 'অন্যকে পথ দেখানোর আগে নিজেকে পণ্য, নীতিমালা এবং ব্যবসায়িক কাঠামো গভীরভাবে জানতে হয়।' },
  { num: '03', en: 'Collaboration Over Competition', bn: 'প্রতিযোগিতার বদলে সহযোগিতা', desc: 'একটি শক্তিশালী টিম গড়ে ওঠে পারস্পরিক সহযোগিতায়, অস্বাস্থ্যকর প্রতিযোগিতায় নয়।' },
  { num: '04', en: 'Building Trust', bn: 'আস্থা অর্জন', desc: 'অবাস্তব প্রতিশ্রুতি এড়িয়ে স্বচ্ছ ও সত্য কথা বলার মাধ্যমেই দীর্ঘস্থায়ী বিশ্বাস তৈরি হয়।' },
  { num: '05', en: 'Consistent Communication', bn: 'ধারাবাহিক যোগাযোগ', desc: 'নতুন সদস্যদের প্রশ্ন শোনা এবং নিয়মিত যোগাযোগ রাখাই একটি কার্যকর টিমের প্রাণ।' },
  { num: '06', en: 'Long-Term Relationships', bn: 'দীর্ঘমেয়াদি সম্পর্ক', desc: 'আমরা তাৎক্ষণিক ফলাফলের চেয়ে সম্মানজনক ও দীর্ঘমেয়াদি মানবিক সম্পর্ককে বেশি মূল্য দিই।' },
  { num: '07', en: 'Ethical Business Practices', bn: 'নৈতিক ব্যবসায়িক চর্চা', desc: 'কোম্পানির নিয়মকানুন, সঠিক পণ্য উপস্থাপনা এবং নৈতিক ডাইরেক্ট সেলিং অনুসরণ করা অপরিহার্য।' },
  { num: '08', en: 'Personal Development', bn: 'ব্যক্তিগত উন্নয়ন', desc: 'ব্যবসায়িক কার্যক্রমের পাশাপাশি যোগাযোগ, শৃঙ্খলা এবং আত্মবিশ্বাস বাড়ানোই প্রকৃত অগ্রগতি।' }
];

const TEAM_METHODOLOGY = [
  { step: '01', en: 'DXN Introduction', bn: 'DXN পরিচিতি', desc: 'কোম্পানির পটভূমি, নীতিমালা এবং ডাইরেক্ট সেলিং কাঠামো সম্পর্কে প্রাথমিক ধারণা নেওয়া।' },
  { step: '02', en: 'Product Familiarization', bn: 'পণ্য পরিচিতি ও সচেতনতা', desc: 'DXN-এর বিভিন্ন পণ্য ক্যাটাগরি এবং অফিশিয়াল তথ্য সম্পর্কে পরিষ্কারভাবে জানা।' },
  { step: '03', en: 'Registration Guidance', bn: 'রেজিস্ট্রেশন গাইডলাইন', desc: 'অফিশিয়াল DXN পোর্টালে সঠিক স্পন্সর তথ্য দিয়ে ডিস্ট্রিবিউটর অ্যাকাউন্ট তৈরি করা।' },
  { step: '04', en: 'Basic Business Understanding', bn: 'মৌলিক ব্যবসায়িক ধারণা', desc: 'পণ্য বিক্রয়, কাস্টমার সেবা এবং ডিস্ট্রিবিউটর দায়িত্বগুলো বাস্তবসম্মতভাবে বোঝা।' },
  { step: '05', en: 'Communication Development', bn: 'যোগাযোগ দক্ষতা উন্নয়ন', desc: 'মানুষের সঙ্গে মার্জিত, তথ্যনির্ভর ও বিশ্বাসযোগ্যভাবে কথা বলার চর্চা করা।' },
  { step: '06', en: 'Relationship Building', bn: 'সম্পর্ক গঠন', desc: 'ক্রেতা ও আগ্রহী ব্যক্তিদের সঙ্গে আন্তরিক ও পেশাদার সম্পর্ক বজায় রাখা।' },
  { step: '07', en: 'Team Learning', bn: 'টিম লার্নিং', desc: 'অন্যান্য সদস্যদের সঙ্গে নিয়মিত আলোচনা ও অভিজ্ঞতা বিনিময়ের মাধ্যমে শেখা।' },
  { step: '08', en: 'Continuous Development', bn: 'ধারাবাহিক উন্নয়ন', desc: 'নিজের দক্ষতা, শৃঙ্খলা এবং নেতৃত্বের গুণাবলি নিয়মিত উন্নত করে চলা।' }
];

const DEFAULT_PRODUCTS = [
  {
    id: 'p1',
    name: 'DXN Lingzhi Black Coffee',
    category: 'Coffee Products',
    description: 'DXN-এর অন্যতম পরিচিত কফি পণ্য, যা নির্বাচিত কফি বিন এবং গ্যানোডার্মা (Ganoderma) নির্যাসের সমন্বয়ে তৈরি। এতে কোনো বাড়তি চিনি যোগ করা হয় না।',
    ingredients: 'Instant Coffee Powder, Ganoderma Extract (অফিশিয়াল প্যাকেজিং অনুযায়ী)।',
    usage: 'প্যাকেটের নির্দেশনা অনুযায়ী গরম পানিতে মিশিয়ে পান করা হয়।',
    sourceUrl: 'https://www.dxn2u.com/product/',
    published: true
  },
  {
    id: 'p2',
    name: 'DXN Reishi Gano (RG) & Ganocelium (GL)',
    category: 'Health & Wellness',
    description: 'Ganoderma lucidum মাশরুম থেকে প্রস্তুতকৃত DXN-এর সুপরিচিত ফুড সাপ্লিমেন্ট সিরিজ। RG পরিপক্ব মাশরুমের ফলদ অংশ এবং GL এর মাইসেলিয়াম থেকে প্রস্তুত করা হয়।',
    ingredients: '100% Ganoderma lucidum (অফিশিয়াল পণ্য তথ্য অনুযায়ী)।',
    usage: 'অফিশিয়াল বোতলের নির্দেশনা অনুযায়ী গ্রহণযোগ্য; কোনো চিকিৎসা বা ওষুধের বিকল্প নয়।',
    sourceUrl: 'https://www.dxn2u.com/product/',
    published: true
  },
  {
    id: 'p3',
    name: 'DXN Spirulina',
    category: 'Supplement Categories',
    description: 'স্পিরুলিনা একটি প্রাকৃতিক নীল-সবুজ শৈবাল (blue-green algae), যা দৈনন্দিন পুষ্টি সাপ্লিমেন্ট হিসেবে বিশ্বজুড়ে পরিচিত। DXN এটি ট্যাবলেট ও পাউডার আকারে বাজারজাত করে।',
    ingredients: 'Spirulina platensis (অফিশিয়াল প্যাকেজিং অনুযায়ী)।',
    usage: 'দৈনন্দিন খাদ্যতালিকার পরিপূরক হিসেবে প্যাকেটের নির্দেশনা অনুযায়ী।',
    sourceUrl: 'https://www.dxn2u.com/product/',
    published: true
  },
  {
    id: 'p4',
    name: 'DXN Cocozhi',
    category: 'Food & Beverages',
    description: 'উন্নত মানের কোকোয়া এবং গ্যানোডার্মা নির্যাসের সমন্বয়ে তৈরি একটি সুস্বাদু চকলেট পানীয়, যা সব বয়সের মানুষের জন্য জনপ্রিয়।',
    ingredients: 'Non-Dairy Creamer, Sugar, Skimmed Milk Powder, Malt Extract, Cocoa, Ganoderma Extract।',
    usage: 'একটি স্যাশে গরম পানিতে মিশিয়ে উপভোগ করুন।',
    sourceUrl: 'https://www.dxn2u.com/product/',
    published: true
  },
  {
    id: 'p5',
    name: 'DXN Ganozhi Toothpaste',
    category: 'Personal Care',
    description: 'গ্যানোডার্মা নির্যাস, ফুড জেল ও মেনথল সমৃদ্ধ টুথপেস্ট, যা দৈনন্দিন ওরাল কেয়ার ও সতেজতার জন্য ব্যবহৃত হয়।',
    ingredients: 'Ganoderma Extract, Food Gel, Menthol, Food Flavouring (কোনো স্যাকারিন বা কৃত্রিম রঙ ছাড়া)।',
    usage: 'সাধারণ টুথপেস্টের মতো প্রতিদিন দাঁত ব্রাশ করার জন্য ব্যবহৃত হয়।',
    sourceUrl: 'https://www.dxn2u.com/product/',
    published: true
  },
  {
    id: 'p6',
    name: 'DXN Ganozhi Soap',
    category: 'Skin Care',
    description: 'গ্যানোডার্মা নির্যাস এবং পাম অয়েল সমৃদ্ধ একটি মৃদু সাবান, যা দৈনন্দিন ত্বকের পরিচ্ছন্নতার জন্য তৈরি।',
    ingredients: 'Sodium Palmate, Ganoderma lucidum Extract, Palm Oil।',
    usage: 'দৈনন্দিন গোসল ও ত্বক পরিষ্কারের জন্য ব্যবহারযোগ্য।',
    sourceUrl: 'https://www.dxn2u.com/product/',
    published: true
  }
];

const DEFAULT_DXN_CHAPTERS = [
  {
    id: 'ch1',
    number: '০১',
    title: 'DXN কী?',
    enTitle: 'What Is DXN?',
    published: true,
    content: `DXN হলো একটি আন্তর্জাতিক ডাইরেক্ট সেলিং (Direct Selling) কোম্পানি, যা মূলত গ্যানোডার্মা (Ganoderma lucidum) ভিত্তিক স্বাস্থ্য ও দৈনন্দিন ব্যবহার্য পণ্যের জন্য বিশ্বব্যাপী পরিচিত। "DXN" নামটি মালয়েশিয়ান-চীনা শব্দ "Daxen" থেকে এসেছে, যার অর্থ বিশ্বাসযোগ্যতা, সততা এবং গুণগত মান।

কোম্পানিটি তার পণ্য উৎপাদন থেকে শুরু করে বিপণন পর্যন্ত একটি সমন্বিত ব্যবস্থার মাধ্যমে কাজ করে। সাধারণ খুচরা দোকানের পরিবর্তে DXN তাদের নিবন্ধিত ডিস্ট্রিবিউটরদের মাধ্যমে সরাসরি ভোক্তাদের কাছে পণ্য পৌঁছে দেয়। এই কাঠামোতে একজন ডিস্ট্রিবিউটর যেমন নিজে পণ্য ব্যবহার করতে পারেন, তেমনি অন্যদের কাছে পণ্যের সঠিক তথ্য তুলে ধরে ক্রেতা তৈরি করতে এবং একটি ডিস্ট্রিবিউশন নেটওয়ার্ক গড়ে তুলতে পারেন।

বিশ্বের বহু দেশে DXN-এর শাখা ও সার্ভিস সেন্টার রয়েছে এবং বাংলাদেশেও অনেক মানুষ DXN-এর পণ্য ব্যবহার ও ডিস্ট্রিবিউটরশিপ সম্পর্কে জানতে আগ্রহী।`
  },
  {
    id: 'ch2',
    number: '০২',
    title: 'DXN কোম্পানির পটভূমি ও ইতিহাস',
    enTitle: 'DXN Company Background',
    published: true,
    content: `DXN প্রতিষ্ঠিত হয় ১৯৯৩ সালে মালয়েশিয়ায়। এর প্রতিষ্ঠাতা হলেন দাতুক লিম সিও জিন (Datuk Lim Siow Jin), যিনি মাশরুম এবং বিশেষ করে Ganoderma lucidum নিয়ে দীর্ঘ গবেষণার পর এই উদ্যোগ শুরু করেন।

কোম্পানির মূল কর্পোরেট সত্তা হলো DXN Holdings Bhd। DXN-এর অন্যতম উল্লেখযোগ্য বৈশিষ্ট্য হলো তাদের "One Dragon" ধারণা—অর্থাৎ গ্যানোডার্মা চাষাবাদ, প্রক্রিয়াজাতকরণ, উৎপাদন, প্যাকেজিং এবং আন্তর্জাতিক বিপণন—সবকিছুই কোম্পানি নিজস্ব তত্ত্বাবধানে পরিচালনা করে। এর ফলে পণ্যের মান নিয়ন্ত্রণ করা সহজ হয়।

১৯৯৩ সালে মালয়েশিয়ায় যাত্রা শুরু করার পর ধাপে ধাপে এশিয়া, মধ্যপ্রাচ্য, ইউরোপ, আফ্রিকা এবং আমেরিকা মহাদেশের বিভিন্ন দেশে DXN-এর কার্যক্রম বিস্তৃত হয়েছে। কোম্পানি সম্পর্কে যেকোনো হালনাগাদ কর্পোরেট তথ্যের জন্য সবসময় DXN-এর অফিশিয়াল ওয়েবসাইট (dxn2u.com) অনুসরণ করা উচিত।`
  },
  {
    id: 'ch3',
    number: '০৩',
    title: 'গ্যানোডার্মা (Ganoderma lucidum) কী?',
    enTitle: 'What Is Ganoderma?',
    published: true,
    content: `গ্যানোডার্মা লুসিডাম (Ganoderma lucidum) হলো এক ধরনের বিশেষ মাশরুম, যা পূর্ব এশিয়ার ঐতিহ্যে "লিঙ্গঝি" (Lingzhi) বা "রেইশি" (Reishi) নামে পরিচিত। শতাব্দীর পর শতাব্দী ধরে চীন, জাপান ও কোরিয়ার ঐতিহ্যবাহী সংস্কৃতিতে এটি একটি মূল্যবান ভেষজ উপাদান হিসেবে আলোচিত হয়ে আসছে।

আধুনিক সময়েও বিভিন্ন গবেষণায় গ্যানোডার্মার জৈব-উপাদান (যেমন পলিস্যাকারাইড ও ট্রাইটারপিনয়েড) নিয়ে বৈজ্ঞানিক আগ্রহ রয়েছে। এই কারণেই DXN-সহ বিশ্বের বিভিন্ন ওয়েলনেস কোম্পানি কফি, পানীয়, সাপ্লিমেন্ট এবং পার্সোনাল কেয়ার পণ্যে গ্যানোডার্মা নির্যাস ব্যবহার করে।

গুরুত্বপূর্ণ সচেতনতা ও মেডিকেল ডিসক্লেইমার: ঐতিহ্যবাহী ব্যবহার এবং আধুনিক চিকিৎসা বিজ্ঞানের প্রমাণিত চিকিৎসার মধ্যে স্পষ্ট পার্থক্য রয়েছে। গ্যানোডার্মা বা DXN-এর কোনো পণ্যই কোনো রোগ নিরাময়, চিকিৎসা বা প্রতিরোধের ওষুধ (Medicine) নয়। কোনো শারীরিক অসুস্থতা বা স্বাস্থ্য সমস্যার জন্য সর্বদা নিবন্ধিত চিকিৎসকের পরামর্শ গ্রহণ করা আবশ্যক।`
  },
  {
    id: 'ch4',
    number: '০৪',
    title: 'DXN পণ্যের ক্যাটাগরি সমূহ',
    enTitle: 'DXN Product Categories',
    published: true,
    content: `DXN শুধুমাত্র একটি পণ্যের ওপর নির্ভরশীল নয়; বরং দৈনন্দিন জীবনের ব্যবহার উপযোগী বেশ কয়েকটি প্রধান ক্যাটাগরিতে তাদের পণ্য রয়েছে:

১. হেলথ অ্যান্ড ওয়েলনেস (Health & Wellness): গ্যানোডার্মা-ভিত্তিক ফুড সাপ্লিমেন্ট যেমন Reishi Gano (RG) এবং Ganocelium (GL)।
২. ফুড অ্যান্ড বেভারেজেস (Food & Beverages): কোকোয়া পানীয় (Cocozhi), ফলের রস, চা এবং অন্যান্য দৈনন্দিন পানীয়।
৩. কফি প্রোডাক্টস (Coffee Products): Lingzhi Black Coffee, 3-in-1 Coffee, White Coffee Zhino ইত্যাদি, যা DXN-এর সবচেয়ে জনপ্রিয় ক্যাটাগরিগুলোর একটি।
৪. পার্সোনাল কেয়ার (Personal Care): টুথপেস্ট (Ganozhi Toothpaste), শ্যাম্পু, বডি ফোম এবং ম্যাসাজ অয়েল।
৫. স্কিন কেয়ার (Skin Care): সাবান, লোশন এবং দৈনন্দিন ত্বকের যত্নের প্রসাধনী।
৬. হাউসহোল্ড প্রোডাক্টস (Household Products): গৃহস্থালির প্রয়োজনীয় নির্বাচিত পণ্য (দেশভেদে প্রাপ্যতা ভিন্ন হতে পারে)।
৭. সাপ্লিমেন্ট ক্যাটাগরি (Supplement Categories): স্পিরুলিনা, কর্ডিসেপস এবং লায়ন্স মেইন ভিত্তিক খাদ্য পরিপূরক।

উল্লেখ্য, প্রতিটি দেশের স্থানীয় অনুমোদন ও বাজার চাহিদা অনুযায়ী পণ্যের তালিকা কিছুটা ভিন্ন হতে পারে।`
  },
  {
    id: 'ch5',
    number: '০৫',
    title: 'DXN পণ্য ও পণ্য সচেতনতা',
    enTitle: 'DXN Products & Awareness',
    published: true,
    content: `একজন সচেতন ভোক্তা বা ডিস্ট্রিবিউটর হিসেবে যেকোনো পণ্য ব্যবহার বা সুপারিশ করার আগে তার সঠিক উপাদান, ব্যবহারবিধি এবং অফিশিয়াল তথ্য জেনে নেওয়া জরুরি। নিচে DXN-এর কয়েকটি বহুল পরিচিত পণ্যের যাচাইকৃত সাধারণ পরিচিতি দেওয়া হলো। (পণ্যের হালনাগাদ মূল্য ও প্রাপ্যতার জন্য অফিশিয়াল DXN স্টকিস্ট বা dxn2u.com দেখুন।)`
  },
  {
    id: 'ch6',
    number: '০৬',
    title: 'ডাইরেক্ট সেলিং (Direct Selling) কী?',
    enTitle: 'What Is Direct Selling?',
    published: true,
    content: `ডাইরেক্ট সেলিং হলো এমন একটি বিপণন পদ্ধতি, যেখানে কোম্পানি প্রথাগত পাইকারি ও খুচরা বিক্রেতার স্তর কমিয়ে সরাসরি স্বাধীন ডিস্ট্রিবিউটরদের মাধ্যমে ভোক্তাদের কাছে পণ্য পৌঁছে দেয়।

একজন পেশাদার ডাইরেক্ট সেলার বা ডিস্ট্রিবিউটরের প্রধান দায়িত্বগুলো হলো:
• পণ্য সম্পর্কে নির্ভুল ও সৎ তথ্য উপস্থাপন করা।
• ক্রেতার প্রয়োজন বুঝে সঠিক পণ্য সম্পর্কে ধারণা দেওয়া।
• কোনো অতিরঞ্জিত স্বাস্থ্য দাবি বা মিথ্যা আয়ের প্রলোভন না দেখানো।
• ক্রেতাদের সঙ্গে দীর্ঘমেয়াদি ও সম্মানজনক সম্পর্ক বজায় রাখা।
• কোম্পানির নৈতিক নীতিমালা এবং দেশের প্রচলিত আইন মেনে চলা।

সঠিক ডাইরেক্ট সেলিং কখনোই কেবল সদস্য সংগ্রহের খেলা নয়; এর মূল ভিত্তি হলো প্রকৃত পণ্য ব্যবহার, পণ্য বিক্রয় এবং মানসম্মত কাস্টমার সেবা।`
  },
  {
    id: 'ch7',
    number: '০৭',
    title: 'DXN ডিস্ট্রিবিউটর রেজিস্ট্রেশন প্রক্রিয়া',
    enTitle: 'DXN Distributor Registration',
    published: true,
    content: `আপনি যদি DXN-এর অফিশিয়াল ডিস্ট্রিবিউটর হিসেবে যুক্ত হতে চান, তবে পুরো প্রক্রিয়াটি সরাসরি DXN-এর অফিশিয়াল eWorld পোর্টালের মাধ্যমেই সম্পন্ন করতে হয়। ধাপগুলো নিচে সহজভাবে দেওয়া হলো:

ধাপ ১: অফিশিয়াল রেজিস্ট্রেশন পেজে যান—এই ওয়েবসাইটে দেওয়া অফিশিয়াল লিংকে ক্লিক করলে সরাসরি DXN eWorld পোর্টাল ওপেন হবে।
ধাপ ২: স্পন্সর তথ্য যাচাই করুন—সরবরাহকৃত লিংকে স্পন্সর কোড (829004420) আগে থেকেই সংযুক্ত থাকে। স্পন্সর হলেন সেই ব্যক্তি, যিনি আপনাকে শুরুতে গাইডলাইন ও তথ্য দিয়ে সহায়তা করবেন।
ধাপ ৩: প্রয়োজনীয় ব্যক্তিগত তথ্য (নাম, দেশ, জন্মতারিখ, ইমেইল, মোবাইল নম্বর ইত্যাদি) নির্ভুলভাবে পূরণ করুন।
ধাপ ৪: DXN-এর শর্তাবলি ও নীতিমালা ভালোভাবে পড়ে সম্মতি দিন এবং ফর্মটি সাবমিট করুন।
ধাপ ৫: আপনার ইমেইলে আসা অফিশিয়াল কনফার্মেশন ও ডিস্ট্রিবিউটর কোড সংরক্ষণ করুন এবং প্রথমবার লগইন করে অ্যাকাউন্ট সক্রিয় করুন।

নিরাপত্তা নোট: আমরা কখনোই আপনার DXN পাসওয়ার্ড বা গোপন লগইন তথ্য সংগ্রহ করি না। রেজিস্ট্রেশন সবসময় DXN-এর অফিশিয়াল ওয়েবসাইটেই সম্পন্ন করুন।`
  },
  {
    id: 'ch8',
    number: '০৮',
    title: 'DXN ব্যবসায়িক কাঠামো কীভাবে কাজ করে?',
    enTitle: 'How Does the DXN Business Model Work?',
    published: true,
    content: `DXN-এর ব্যবসায়িক কাঠামো মূলত পণ্য বিক্রয় এবং ডিস্ট্রিবিউটর নেটওয়ার্কের সমন্বয়ে পরিচালিত হয়। একজন নিবন্ধিত ডিস্ট্রিবিউটর নির্ধারিত ডিস্ট্রিবিউটর মূল্যে পণ্য সংগ্রহ করতে পারেন এবং খুচরা মূল্যে ক্রেতাদের কাছে বিক্রয় করতে পারেন। এছাড়া, কোনো ডিস্ট্রিবিউটর যখন অন্য আগ্রহী ব্যক্তিদের স্পন্সর করেন এবং তাদের পণ্য জ্ঞান ও বিক্রয়ে সহায়তা করেন, তখন কোম্পানির অফিশিয়াল মার্কেটিং প্ল্যান ও নিয়ম অনুযায়ী পয়েন্ট ভ্যালু (PV) ও বোনাস কাঠামো প্রযোজ্য হয়।

ব্যবসায়িক বাস্তবতা ও স্বচ্ছতা:
• এটি কোনো "রাতারাতি ধনী হওয়ার" পদ্ধতি নয়।
• এখানে কোনো নিশ্চিত আয় (Guaranteed Income), নিশ্চিত পদোন্নতি বা নিশ্চিত আর্থিক স্বাধীনতার প্রতিশ্রুতি দেওয়া হয় না।
• যেকোনো ফলাফল নির্ভর করে ব্যক্তির নিজস্ব সময়, পরিশ্রম, পণ্য বিক্রয়, যোগাযোগ দক্ষতা, বাজার পরিস্থিতি এবং স্থানীয় নীতিমালা অনুসরণের ওপর।
• প্রকৃত ডাইরেক্ট সেলিংয়ে পণ্যের চাহিদা ও বিক্রয়ই মূল চালিকাশক্তি—শুধুমাত্র লোক যুক্ত করা নয়।`
  },
  {
    id: 'ch9',
    number: '০৯',
    title: 'কাদের জন্য DXN সম্পর্কে জানা উপযোগী হতে পারে?',
    enTitle: 'Who May Be Interested?',
    published: true,
    content: `সব ব্যবসা বা মডেল সবার জন্য সমানভাবে উপযুক্ত নয়। তবে নিচের বিষয়গুলোতে যাদের প্রকৃত আগ্রহ রয়েছে, তারা DXN সম্পর্কে জেনে নিজস্ব বিবেচনায় সিদ্ধান্ত নিতে পারেন:

• যারা গ্যানোডার্মা ও দৈনন্দিন ওয়েলনেস পণ্য সম্পর্কে জানতে আগ্রহী।
• যারা ডাইরেক্ট সেলিং কীভাবে কাজ করে তা স্বচ্ছভাবে বুঝতে চান।
• যারা যোগাযোগ দক্ষতা, কাস্টমার সার্ভিস এবং নেটওয়ার্কিং শিখতে আগ্রহী।
• যারা একটি সহযোগিতামূলক টিমের সঙ্গে সময় ও ধৈর্য নিয়ে কাজ শিখতে চান।

সিদ্ধান্ত নেওয়ার আগে পর্যাপ্ত প্রশ্ন করুন, অফিশিয়াল নীতিমালা পড়ুন এবং নিজের লক্ষ্য ও সময়ের সঙ্গে সামঞ্জস্য আছে কি না তা যাচাই করুন।`
  },
  {
    id: 'ch10',
    number: '১০',
    title: 'সাধারণ প্রশ্নোত্তর (২০টি গুরুত্বপূর্ণ প্রশ্ন)',
    enTitle: 'Frequently Asked Questions',
    published: true,
    content: `DXN কোম্পানি, পণ্য, রেজিস্ট্রেশন, স্পন্সর কোড এবং ব্যবসায়িক কাঠামো সম্পর্কে সাধারণত যে প্রশ্নগুলো সবচেয়ে বেশি করা হয়, নিচে তার ২০টি নির্ভরযোগ্য উত্তর সাজানো হয়েছে।`
  },
  {
    id: 'ch11',
    number: '১১',
    title: 'আপনার DXN গাইডের সঙ্গে পরিচিত হোন',
    enTitle: 'Meet Your DXN Guide',
    published: true,
    content: `এই গাইডটি পড়ার পর আপনার মনে যদি কোনো প্রশ্ন থাকে—হোক তা কোনো পণ্য সম্পর্কে, অফিশিয়াল রেজিস্ট্রেশন প্রক্রিয়া নিয়ে, কিংবা টিম গাইডলাইন সম্পর্কে—আপনি সরাসরি ওমর ফারুক ভূঁইয়ানের সঙ্গে যোগাযোগ করতে পারেন। কোনো চাপ ছাড়াই তথ্য জানুন, ব্যক্তিগত মিটিং বুক করুন এবং সবকিছু বুঝে আপনার নিজের সিদ্ধান্ত নিন।`
  }
];

const GUIDE_FAQS = [
  { q: 'DXN কী?', a: 'DXN হলো ১৯৯৩ সালে মালয়েশিয়ায় প্রতিষ্ঠিত একটি আন্তর্জাতিক ডাইরেক্ট সেলিং কোম্পানি, যা মূলত গ্যানোডার্মা-ভিত্তিক ওয়েলনেস, কফি, পানীয় এবং পার্সোনাল কেয়ার পণ্যের জন্য পরিচিত।' },
  { q: 'DXN Brand Ambassador & Distributor Partner বলতে কী বোঝায়?', a: 'এখানে DXN Brand Ambassador & Distributor Partner হিসেবে ওমর ফারুক ভূঁইয়ানের ব্যক্তিগত পেশাদার পরিচয়কে বোঝানো হয়েছে, যার মাধ্যমে তিনি DXN পণ্য সচেতনতা, নৈতিক ডাইরেক্ট সেলিং এবং নতুন সদস্যদের গাইডলাইন প্রদান করেন।' },
  { q: 'DXN-এর প্রতিষ্ঠাতা কে?', a: 'DXN-এর প্রতিষ্ঠাতা হলেন দাতুক লিম সিও জিন (Datuk Lim Siow Jin), যিনি ১৯৯৩ সালে মালয়েশিয়ায় এটি প্রতিষ্ঠা করেন।' },
  { q: 'DXN পণ্য কি কোনো রোগের ওষুধ?', a: 'না। DXN-এর কোনো পণ্যই কোনো রোগ নিরাময়, চিকিৎসা বা প্রতিরোধের ওষুধ নয়। এগুলো দৈনন্দিন ব্যবহার্য পণ্য ও ফুড সাপ্লিমেন্ট। যেকোনো রোগের জন্য চিকিৎসকের পরামর্শ নেওয়া জরুরি।' },
  { q: 'গ্যানোডার্মা কী?', a: 'Ganoderma lucidum হলো এক ধরনের মাশরুম, যা ঐতিহ্যগতভাবে লিঙ্গঝি বা রেইশি নামে পরিচিত এবং বিভিন্ন ওয়েলনেস ও পানীয় পণ্যে উপাদান হিসেবে ব্যবহৃত হয়।' },
  { q: 'DXN Distributor কীভাবে হওয়া যায়?', a: 'DXN-এর অফিশিয়াল eWorld পোর্টালে সঠিক ব্যক্তিগত তথ্য এবং একটি বৈধ স্পন্সর কোড ব্যবহার করে অনলাইনে ডিস্ট্রিবিউটর হিসেবে রেজিস্ট্রেশন করা যায়।' },
  { q: 'স্পন্সর কোড (Sponsor Code) কী?', a: 'ডাইরেক্ট সেলিংয়ে স্পন্সর কোড হলো সেই নিবন্ধিত ডিস্ট্রিবিউটরের পরিচিতি নম্বর, যার মাধ্যমে আপনি যুক্ত হচ্ছেন এবং যিনি আপনাকে প্রাথমিক গাইডলাইন ও তথ্য দিয়ে সহায়তা করবেন। ওমর ফারুক ভূঁইয়ানের স্পন্সর কোড: 829004420।' },
  { q: 'রেজিস্ট্রেশন করতে কি এই ওয়েবসাইটে পাসওয়ার্ড দিতে হবে?', a: 'একদমই না। এই ওয়েবসাইট কখনোই আপনার DXN পাসওয়ার্ড বা গোপন তথ্য সংগ্রহ করে না। রেজিস্ট্রেশন সরাসরি DXN-এর অফিশিয়াল পোর্টাল (eworld.dxn2u.com)-এ সম্পন্ন হয়।' },
  { q: 'ব্যবসায়িক আয়ের কোনো নিশ্চয়তা আছে কি?', a: 'না। DXN বা কোনো বৈধ ডাইরেক্ট সেলিংয়ে নিশ্চিত আয়ের কোনো প্রতিশ্রুতি দেওয়া হয় না। ফলাফল সম্পূর্ণভাবে ব্যক্তির পরিশ্রম, দক্ষতা, পণ্য বিক্রয় এবং ধারাবাহিকতার ওপর নির্ভর করে।' },
  { q: 'নতুন সদস্যরা ওমর ফারুক ভূঁইয়ানের কাছ থেকে কী ধরনের গাইডলাইন পেতে পারেন?', a: 'নতুন সদস্যরা DXN পরিচিতি, পণ্য সম্পর্কে সঠিক তথ্য, রেজিস্ট্রেশন সহায়তা, যোগাযোগ দক্ষতা এবং টিম লার্নিং সেশনে অংশ নেওয়ার গাইডলাইন পেতে পারেন।' },
  { q: 'DXN পণ্য বাংলাদেশে কোথায় পাওয়া যায়?', a: 'বাংলাদেশে DXN-এর অনুমোদিত সার্ভিস সেন্টার ও স্টকিস্টদের মাধ্যমে অফিশিয়াল পণ্য সংগ্রহ করা যায়। রেজিস্ট্রেশনের পর এ বিষয়ে বিস্তারিত গাইডলাইন পাওয়া যায়।' },
  { q: 'আমি কি শুধু পণ্য ব্যবহারের জন্য রেজিস্ট্রেশন করতে পারি?', a: 'হ্যাঁ, অনেক মানুষ শুধুমাত্র ডিস্ট্রিবিউটর মূল্যে নিজের ব্যবহারের জন্য পণ্য সংগ্রহ করতেও রেজিস্ট্রেশন করেন। ব্যবসা করা বাধ্যতামূলক নয়।' },
  { q: 'ডাইরেক্ট সেলিং এবং অবৈধ পিরামিড স্কিমের মধ্যে পার্থক্য কী?', a: 'বৈধ ডাইরেক্ট সেলিংয়ে প্রকৃত ও চাহিদাসম্পন্ন পণ্য বিক্রয়ের মাধ্যমে কার্যক্রম চলে। অন্যদিকে অবৈধ স্কিমে পণ্যের বদলে কেবল নতুন লোক যুক্ত করে টাকা নেওয়ার ওপর জোর দেওয়া হয়।' },
  { q: 'DXN-এ যুক্ত হতে কি পূর্ব অভিজ্ঞতা থাকা বাধ্যতামূলক?', a: 'না, পূর্ব অভিজ্ঞতা বাধ্যতামূলক নয়। শেখার আগ্রহ এবং সময় দেওয়ার মানসিকতা থাকলে শুরু থেকেই ধাপে ধাপে শেখা সম্ভব।' },
  { q: 'মিটিং কীভাবে বুক করব?', a: 'এই ওয়েবসাইটের "মিটিং" পেজে গিয়ে আপনার সুবিধামতো তারিখ, সময় ও মাধ্যম (WhatsApp, Phone বা Online) নির্বাচন করে সহজেই মিটিং রিকোয়েস্ট পাঠাতে পারবেন।' },
  { q: 'মিটিং বুক করলে কি সাথে সাথে কনফার্ম হয়ে যায়?', a: 'সাধারণত আপনার রিকোয়েস্টটি Pending হিসেবে জমা হয় এবং অ্যাডমিন সময়সূচি যাচাই করে তা কনফার্ম করেন।' },
  { q: 'WhatsApp-এ কীভাবে সরাসরি যোগাযোগ করব?', a: 'ওয়েবসাইটের যেকোনো WhatsApp বাটনে ক্লিক করে অথবা +8801622-635997 নম্বরে সরাসরি মেসেজ পাঠিয়ে যোগাযোগ করতে পারবেন।' },
  { q: 'DXN-এর অফিশিয়াল তথ্য কোথায় যাচাই করব?', a: 'DXN-এর অফিশিয়াল আন্তর্জাতিক ওয়েবসাইট https://www.dxn2u.com এবং অফিশিয়াল eWorld পোর্টালে সমস্ত কর্পোরেট ও পণ্য তথ্য যাচাই করা যায়।' },
  { q: 'একজন ছাত্র বা চাকরিজীবী কি এটি সম্পর্কে জানতে পারেন?', a: 'যেকোনো প্রাপ্তবয়স্ক ব্যক্তি, যিনি পণ্য বা ডাইরেক্ট সেলিং সম্পর্কে জানতে আগ্রহী, তিনি নিজের অবসর সময় ও স্থানীয় নিয়মকানুন বিবেচনা করে এটি সম্পর্কে জানতে পারেন।' },
  { q: 'রেজিস্ট্রেশনের পর কোনো সমস্যায় পড়লে কীভাবে সাহায্য পাব?', a: 'আপনি WhatsApp, Messenger অথবা এই ওয়েবসাইটের Contact/Meeting ফর্মের মাধ্যমে যোগাযোগ করে প্রয়োজনীয় তথ্য ও গাইডলাইন নিতে পারবেন।' }
];

const DEFAULT_MEETING_SETTINGS = {
  availableDays: [0, 1, 2, 3, 4, 6], // Sun-Thu & Sat
  timeSlots: ['10:00 AM', '11:30 AM', '03:00 PM', '04:30 PM', '07:00 PM', '08:30 PM'],
  blockedDates: [],
  durationMinutes: 30,
  modes: ['WhatsApp Call', 'Phone Call', 'Online Meeting', 'In-person Meeting (Subject to Location Confirmation)']
};

const MEETING_TYPES = [
  { id: 'intro', en: 'DXN Introduction Meeting', bn: 'DXN পরিচিতি মিটিং' },
  { id: 'product', en: 'Product Information Discussion', bn: 'পণ্য তথ্য আলোচনা' },
  { id: 'registration', en: 'Distributor Registration Assistance', bn: 'ডিস্ট্রিবিউটর রেজিস্ট্রেশন সহায়তা' },
  { id: 'business', en: 'Business Opportunity Discussion', bn: 'ব্যবসায়িক কাঠামো আলোচনা' },
  { id: 'team', en: 'Team Guidance Session', bn: 'টিম গাইডলাইন সেশন' },
  { id: 'general', en: 'General Consultation', bn: 'সাধারণ পরামর্শ ও প্রশ্নোত্তর' }
];


// ============================================================================
// 2B. EDITABLE SITE CONTENT (WordPress-like CMS data; defaults = live content)
// ============================================================================
const ICON_MAP = {
  Award, Users, Compass, Briefcase, Target, TrendingUp, MessageCircle, Mic,
  HeartHandshake, Network, Sparkles, UserCheck, Lightbulb, Shield, ShieldCheck,
  BookOpen, Package, UserPlus, Globe, Layers, Clock, CheckSquare, Sliders, Calendar, Phone, Mail, MapPin
};
const iconByName = (name) => ICON_MAP[name] || Sparkles;

const DEFAULT_SITE = {
  accentColor: '#7c56e8',
  heroBadges: [{ id: 'hb0', value: '', label: 'Entrepreneur' }, { id: 'hb1', value: '2 Years', label: 'Experience' }, { id: 'hb2', value: '10,000+', label: 'Members Joined' }, { id: 'hb3', value: '', label: 'Team Leader' }],
  identities: PROFESSIONAL_IDENTITIES.map(({ icon, ...rest }) => ({ ...rest, iconName: Object.keys(ICON_MAP).find((k) => ICON_MAP[k] === icon) || 'Award' })),
  whyConnect: WHY_CONNECT_CARDS.map(({ icon, ...rest }, i) => ({ id: 'wc' + (i + 1), ...rest, iconName: Object.keys(ICON_MAP).find((k) => ICON_MAP[k] === icon) || 'Sparkles' })),
  conversionSteps: CONVERSION_STEPS,
  philosophy: LEADERSHIP_PHILOSOPHY.map((x, i) => ({ id: 'ph' + (i + 1), ...x })),
  methodology: TEAM_METHODOLOGY.map((x, i) => ({ id: 'tm' + (i + 1), ...x })),
  faqs: GUIDE_FAQS.map((x, i) => ({ id: 'faq' + (i + 1), ...x })),
  meetingTypes: MEETING_TYPES,
  contactTopics: ['DXN পরিচিতি', 'পণ্য সম্পর্কে তথ্য', 'রেজিস্ট্রেশন সহায়তা', 'টিম গাইডলাইন', 'সাধারণ জিজ্ঞাসা'],
  texts: {
    navHome: 'হোম', navAbout: 'পরিচিতি ও নেতৃত্ব', navGuide: 'DXN গাইড', navMeeting: 'মিটিং', navContact: 'যোগাযোগ',
    navBookMeeting: 'Book a Meeting', navWhatsapp: 'WhatsApp', navRegistration: 'DXN Registration',
    heroCtaRegister: 'DXN-এ রেজিস্ট্রেশন করুন', heroCtaMeeting: 'একটি মিটিং বুক করুন', heroCtaWhatsapp: 'WhatsApp-এ কথা বলুন', heroCtaAbout: 'আমার সম্পর্কে জানুন',
    introEyebrow: 'PERSONAL BRAND',
    introBody2: '{t.introBody2}',
    introCta1: 'Leadership Philosophy দেখুন', introCta2: 'DXN সম্পর্কে জানুন',
    rolesEyebrow: 'PROFESSIONAL ROLES', rolesHeading: 'পেশাদার পরিচয় ও কাজের ক্ষেত্র',
    capsEyebrow: 'LEADERSHIP EXPERTISE • 24 CAPABILITIES', capsHeading: 'নেতৃত্ব, মেন্টরশিপ ও ব্যবসায়িক দক্ষতা',
    whyEyebrow: 'TRUST & MENTORSHIP', whyHeading: 'কেন ওমর ফারুক ভূঁইয়ানের সঙ্গে যুক্ত হবেন?',
    whySub: '{t.whySub}',
    guideEyebrow: 'DXN KNOWLEDGE RESOURCE',
    guideHeading: 'DXN কী? কোম্পানির পরিচিতি, পণ্য, ডিস্ট্রিবিউটরশিপ এবং ব্যবসায়িক কাঠামো সম্পর্কে বিস্তারিত গাইড',
    guideBody: '{t.guideBody}',
    guideCta: 'DXN সম্পর্কে বিস্তারিত জানুন',
    consultEyebrow: 'ONE-ON-ONE CONSULTATION',
    consultHeading: '{t.consultHeading}',
    consultBody: '{t.consultBody}',
    consultCta1: 'Book a Personal Meeting', consultCta2: 'WhatsApp Consultation', consultCta3: 'Messenger',
    regEyebrow: 'OFFICIAL DXN REGISTRATION', regHeading: 'আপনার DXN যাত্রার প্রথম ধাপ শুরু করুন।',
    regBody: '{t.regBody}',
    regCta1: 'DXN Distributor Registration শুরু করুন', regCta2: '{t.regCta2}',
    sponsorLabel: 'Official DXN Sponsor Code', sponsorCopy: 'কপি করুন',
    sponsorNote: 'অফিশিয়াল রেজিস্ট্রেশন লিংকে এই স্পন্সর কোডটি স্বয়ংক্রিয়ভাবে সংযুক্ত রয়েছে।', sponsorCta: 'DXN Registration',
    contactEyebrow: 'DIRECT COMMUNICATION', contactHeading: 'সরাসরি যোগাযোগ করুন',
    contactBody: '{t.contactBody}',
    contactSubmit: 'বার্তা পাঠান',
    aboutEyebrow: 'ABOUT & LEADERSHIP', aboutHeading: 'একটি পরিচয় নয়, একটি দৃষ্টিভঙ্গি।',
    aboutBody2: '{t.aboutBody2}',
    philosophyEyebrow: 'LEADERSHIP PHILOSOPHY',
    philosophyHeading: '{t.philosophyHeading}',
    aboutCapsEyebrow: '24 CORE CAPABILITIES', aboutCapsHeading: 'ক্যাটাগরি অনুযায়ী নেতৃত্ব ও দক্ষতা',
    methodEyebrow: '8-STEP GUIDANCE FRAMEWORK', methodHeading: 'টিম ডেভেলপমেন্ট ও শেখার ধাপসমূহ',
    methodNote: '{t.methodNote}',
    faqEyebrow: 'FREQUENTLY ASKED QUESTIONS', faqHeading: 'সাধারণ প্রশ্নোত্তর',
    aboutCtaHeading: '“পরিচিত হোন, প্রশ্ন করুন এবং নিজের সিদ্ধান্ত নিজে বুঝে নিন।”',
    guidePageEyebrow: 'DXN KNOWLEDGE & BUSINESS GUIDE', guideReadTime: '{t.guideReadTime}',
    guidePageHeading: 'DXN কী? কোম্পানির পরিচিতি, পণ্য, ডিস্ট্রিবিউটরশিপ এবং ব্যবসায়িক কাঠামো সম্পর্কে বিস্তারিত গাইড',
    tocTitle: '{t.tocTitle}',
    meetingEyebrow: 'TIMEZONE: ASIA/DHAKA (BST, UTC+6)', meetingHeading: 'চলুন সরাসরি কথা বলি',
    footerQuote: '“নেতৃত্বের পরিচয় কথায় নয়, মানুষের সঙ্গে কাজের মাধ্যমে। জ্ঞান, সহযোগিতা এবং দায়িত্বশীলতার সঙ্গে এগিয়ে চলার একটি যাত্রা।”',
    footerNavHeading: 'Navigation', footerContactHeading: 'Direct Contact',
    footerCopyright: 'Independent DXN Brand Ambassador & Distributor Partner Platform.',
    privacyTitle: 'Privacy Policy (গোপনীয়তা নীতিমালা)',
    privacyBody: 'এই ওয়েবসাইটটি ওমর ফারুক ভূঁইয়ানের ব্যক্তিগত ব্র্যান্ডিং ও তথ্যভিত্তিক প্ল্যাটফর্ম। মিটিং বুকিং বা যোগাযোগ ফর্মের মাধ্যমে আপনি যে নাম, ফোন নম্বর, ইমেইল বা বার্তা প্রদান করেন, তা শুধুমাত্র আপনার অনুরোধের উত্তর দেওয়া এবং মিটিং সমন্বয়ের জন্য ব্যবহৃত হয়।\n\nআমরা কখনোই আপনার DXN অ্যাকাউন্টের পাসওয়ার্ড, ব্যাংক তথ্য বা অপ্রয়োজনীয় সংবেদনশীল তথ্য সংগ্রহ করি না। আপনার তথ্য কোনো তৃতীয় পক্ষের কাছে বিক্রয় করা হয় না।\n\nঅফিশিয়াল DXN ডিস্ট্রিবিউটর রেজিস্ট্রেশন সরাসরি DXN-এর অফিশিয়াল পোর্টাল (eworld.dxn2u.com)-এ সম্পন্ন হয় এবং সেখানে DXN-এর নিজস্ব গোপনীয়তা নীতিমালা প্রযোজ্য।',
    termsTitle: 'Terms of Use & Ethical Disclaimer',
    termsBody: 'Independent Distributor Notice: এটি ওমর ফারুক ভূঁইয়ানের ব্যক্তিগত ও স্বাধীন ডিস্ট্রিবিউটর প্ল্যাটফর্ম; এটি DXN Holdings Bhd-এর কর্পোরেট ওয়েবসাইট নয়।\n\nNo Income Guarantee: এই ওয়েবসাইটে কোনো নিশ্চিত আয়, নির্দিষ্ট পদোন্নতি বা আর্থিক স্বাধীনতার প্রতিশ্রুতি দেওয়া হয় না। যেকোনো ব্যবসায়িক ফলাফল ব্যক্তির নিজস্ব প্রচেষ্টা, দক্ষতা এবং সময় দেওয়ার ওপর নির্ভরশীল।\n\nMedical Disclaimer: গ্যানোডার্মা বা DXN-এর কোনো পণ্য কোনো রোগ নিরাময়, চিকিৎসা বা প্রতিরোধের ওষুধ নয়। স্বাস্থ্যগত যেকোনো বিষয়ে নিবন্ধিত চিকিৎসকের পরামর্শ নিন।'
  }
};
const mergeSite = (saved) => {
  if (!saved) return DEFAULT_SITE;
  const out = { ...DEFAULT_SITE, ...saved, texts: { ...DEFAULT_SITE.texts, ...(saved.texts || {}) } };
  return out;
};

// Compress an uploaded image to a JPEG data URL under ~700KB (Firestore doc limit guard)
const compressImageFile = (file, maxBytes = 700 * 1024) => new Promise((resolve, reject) => {
  const reader = new FileReader();
  reader.onerror = reject;
  reader.onload = () => {
    const img = new Image();
    img.onerror = reject;
    img.onload = () => {
      let { width, height } = img;
      const maxDim = 1400;
      if (Math.max(width, height) > maxDim) {
        const r = maxDim / Math.max(width, height);
        width = Math.round(width * r); height = Math.round(height * r);
      }
      const canvas = document.createElement('canvas');
      const render = (w, h, q) => {
        canvas.width = w; canvas.height = h;
        canvas.getContext('2d').drawImage(img, 0, 0, w, h);
        return canvas.toDataURL('image/jpeg', q);
      };
      let q = 0.85;
      let url = render(width, height, q);
      while (url.length * 0.75 > maxBytes && q > 0.35) { q -= 0.1; url = render(width, height, q); }
      while (url.length * 0.75 > maxBytes && width > 400) {
        width = Math.round(width * 0.8); height = Math.round(height * 0.8);
        url = render(width, height, q);
      }
      if (url.length * 0.75 > maxBytes) { reject(new Error('Image too large even after compression')); return; }
      resolve(url);
    };
    img.src = reader.result as string;
  };
  reader.readAsDataURL(file);
});

// ============================================================================
// 3. REUSABLE LUXURY DESIGN PRIMITIVES (EXACT MATCH TO SCREENSHOT_20.PNG)
// ============================================================================
function EyebrowPill({ children }) {
  return (
    <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#161822]/70 border border-[#D7BD91]/35 backdrop-blur-md">
      <span className="w-1.5 h-1.5 rounded-full bg-[#D7BD91]" />
      <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D7BD91]">
        {children}
      </span>
    </div>
  );
}

// Signature Double-Framed Dark Luxury Card (outer champagne hairline + inner dark graphite card)
function LuxuryFrame({ children, className = '', innerClassName = '', tilt = false }) {
  const cardRef = useRef(null);
  const handleMove = (e) => {
    if (!tilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    cardRef.current.style.transform = `perspective(1000px) rotateX(${(-y * 4.5).toFixed(2)}deg) rotateY(${(x * 4.5).toFixed(2)}deg) translateY(-2px)`;
  };
  const handleLeave = () => {
    if (tilt && cardRef.current) {
      cardRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`relative p-2 rounded-[26px] border border-[#D7BD91]/22 bg-[#0e0f15]/40 transition-all duration-300 ease-out will-change-transform ${
        tilt ? 'hover:border-[#D7BD91]/45' : ''
      } ${className}`}
    >
      <div className={`rounded-[18px] bg-[#161822]/92 border border-white/[0.08] h-full ${innerClassName}`}>
        {children}
      </div>
    </div>
  );
}

// ============================================================================
// 4. REAL 3D WEBGL ENGINE (THREE.JS)
// ============================================================================
function useThreeJS() {
  const [ready, setReady] = useState(typeof window !== 'undefined' && !!window.THREE);
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.THREE) { setReady(true); return; }
    const existing = document.getElementById('threejs-cdn');
    if (existing) {
      existing.addEventListener('load', () => setReady(true));
      return;
    }
    const script = document.createElement('script');
    script.id = 'threejs-cdn';
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
    script.async = true;
    script.onload = () => setReady(true);
    document.head.appendChild(script);
  }, []);
  return ready;
}

function Hero3DCanvas() {
  const mountRef = useRef(null);
  const threeReady = useThreeJS();
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      setReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    }
  }, []);

  useEffect(() => {
    if (!threeReady || reducedMotion || !mountRef.current || !window.THREE) return;
    const THREE = window.THREE;
    const container = mountRef.current;
    let animId;
    let renderer;

    try {
      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || 720;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
      camera.position.z = 7.4;

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const ambientLight = new THREE.AmbientLight(0xf0f0f2, 0.35);
      scene.add(ambientLight);

      const violetLight = new THREE.PointLight(0x7654d8, 3.0, 26);
      violetLight.position.set(-3.5, 3, 4);
      scene.add(violetLight);

      const champagneLight = new THREE.PointLight(0xd7bd91, 2.0, 22);
      champagneLight.position.set(4.5, -2, 5);
      scene.add(champagneLight);

      // Center-right faceted dark icosahedron matching Screenshot_20.png
      const group = new THREE.Group();
      group.position.set(1.15, -0.15, -0.8);
      scene.add(group);

      const icoGeo = new THREE.IcosahedronGeometry(1.95, 0);
      const icoMat = new THREE.MeshStandardMaterial({
        color: 0x12131c,
        metalness: 0.88,
        roughness: 0.28,
        flatShading: true
      });
      const icoMesh = new THREE.Mesh(icoGeo, icoMat);
      group.add(icoMesh);

      const wireGeo = new THREE.IcosahedronGeometry(2.22, 1);
      const wireMat = new THREE.MeshBasicMaterial({
        color: 0x7654d8,
        wireframe: true,
        transparent: true,
        opacity: 0.24
      });
      const wireMesh = new THREE.Mesh(wireGeo, wireMat);
      group.add(wireMesh);

      // Tilted Champagne orbital ring
      const ringGeo1 = new THREE.TorusGeometry(2.85, 0.014, 16, 120);
      const ringMat1 = new THREE.MeshStandardMaterial({
        color: 0xd7bd91,
        metalness: 0.9,
        roughness: 0.2,
        transparent: true,
        opacity: 0.65
      });
      const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
      ring1.rotation.x = Math.PI / 3.1;
      ring1.rotation.y = Math.PI / 5.5;
      group.add(ring1);

      // Tilted Royal Violet orbital ring
      const ringGeo2 = new THREE.TorusGeometry(3.35, 0.011, 16, 120);
      const ringMat2 = new THREE.MeshBasicMaterial({
        color: 0x7654d8,
        transparent: true,
        opacity: 0.34
      });
      const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
      ring2.rotation.x = -Math.PI / 4.2;
      ring2.rotation.y = -Math.PI / 6;
      group.add(ring2);

      // Ambient Champagne & Violet dust particles across viewport
      const pCount = 140;
      const pGeo = new THREE.BufferGeometry();
      const positions = new Float32Array(pCount * 3);
      for (let i = 0; i < pCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 18;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 11;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 7;
      }
      pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const pMat = new THREE.PointsMaterial({
        color: 0xd7bd91,
        size: 0.048,
        transparent: true,
        opacity: 0.5
      });
      const particles = new THREE.Points(pGeo, pMat);
      scene.add(particles);

      let mouseX = 0;
      let mouseY = 0;
      const onMouseMove = (e) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
      };
      window.addEventListener('mousemove', onMouseMove, { passive: true });

      const onResize = () => {
        if (!container) return;
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || 720;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener('resize', onResize);

      const clock = new THREE.Clock();
      const animate = () => {
        animId = requestAnimationFrame(animate);
        const t = clock.getElapsedTime();
        icoMesh.rotation.y = t * 0.16;
        icoMesh.rotation.x = t * 0.08;
        wireMesh.rotation.y = -t * 0.11;
        ring1.rotation.z = t * 0.14;
        ring2.rotation.z = -t * 0.09;
        particles.rotation.y = t * 0.022;

        camera.position.x += (mouseX * 0.55 - camera.position.x) * 0.03;
        camera.position.y += (-mouseY * 0.35 - camera.position.y) * 0.03;
        camera.lookAt(0, 0, 0);
        renderer.render(scene, camera);
      };
      animate();

      return () => {
        cancelAnimationFrame(animId);
        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('resize', onResize);
        if (renderer) renderer.dispose();
      };
    } catch (e) {}
  }, [threeReady, reducedMotion]);

  return <div ref={mountRef} aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden" />;
}

function Network3DCanvas({ className = '' }) {
  const mountRef = useRef(null);
  const threeReady = useThreeJS();

  useEffect(() => {
    if (!threeReady || !mountRef.current || !window.THREE) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const THREE = window.THREE;
    const container = mountRef.current;
    let animId;
    let renderer;

    try {
      const w = container.clientWidth || 600;
      const h = container.clientHeight || 340;
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(48, w / h, 0.1, 100);
      camera.position.z = 8.8;

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setSize(w, h);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const group = new THREE.Group();
      scene.add(group);

      const nodeCount = 30;
      const nodes = [];
      const sphereGeo = new THREE.SphereGeometry(0.085, 12, 12);
      const violetMat = new THREE.MeshBasicMaterial({ color: 0x9278f0 });
      const champMat = new THREE.MeshBasicMaterial({ color: 0xd7bd91 });

      for (let i = 0; i < nodeCount; i++) {
        const mesh = new THREE.Mesh(sphereGeo, i % 3 === 0 ? champMat : violetMat);
        mesh.position.set(
          (Math.random() - 0.5) * 9.5,
          (Math.random() - 0.5) * 4.8,
          (Math.random() - 0.5) * 4.2
        );
        group.add(mesh);
        nodes.push(mesh.position);
      }

      const linePositions = [];
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          if (nodes[i].distanceTo(nodes[j]) < 3.2) {
            linePositions.push(nodes[i].x, nodes[i].y, nodes[i].z, nodes[j].x, nodes[j].y, nodes[j].z);
          }
        }
      }
      const lineGeo = new THREE.BufferGeometry();
      lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
      const lineMat = new THREE.LineBasicMaterial({ color: 0x7654d8, transparent: true, opacity: 0.28 });
      group.add(new THREE.LineSegments(lineGeo, lineMat));

      const animate = () => {
        animId = requestAnimationFrame(animate);
        group.rotation.y += 0.0024;
        group.rotation.x = Math.sin(Date.now() * 0.0004) * 0.08;
        renderer.render(scene, camera);
      };
      animate();

      const onResize = () => {
        if (!container) return;
        const nw = container.clientWidth || 600;
        const nh = container.clientHeight || 340;
        camera.aspect = nw / nh;
        camera.updateProjectionMatrix();
        renderer.setSize(nw, nh);
      };
      window.addEventListener('resize', onResize);

      return () => {
        cancelAnimationFrame(animId);
        window.removeEventListener('resize', onResize);
        if (renderer) renderer.dispose();
      };
    } catch (e) {}
  }, [threeReady]);

  return <div ref={mountRef} aria-hidden="true" className={`pointer-events-none ${className}`} />;
}

// ============================================================================
// 5. SHARED COMPONENTS (PORTRAIT CARD, SPONSOR PANEL, NAVBAR, DOCK, FOOTER)
// ============================================================================
function PortraitCard({ profile, heightClass = 'h-[440px] sm:h-[470px]' }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => { setFailed(false); }, [profile.portraitUrl]);

  const showImage = profile.portraitUrl && !failed;

  return (
    <LuxuryFrame tilt className="w-full max-w-[390px]">
      <div className={`relative rounded-[18px] overflow-hidden bg-gradient-to-b from-[#1b1d28] to-[#11131c] ${heightClass} flex flex-col justify-between`}>
        {showImage ? (
          <img
            src={profile.portraitUrl}
            alt={profile.fullName}
            onError={() => setFailed(true)}
            className="absolute inset-0 w-full h-full object-cover object-top"
          />
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center pt-6 pb-20 px-6">
            <div className="w-24 h-24 rounded-full border border-[#D7BD91]/40 flex items-center justify-center bg-[#161822]/60 shadow-inner">
              <span className="text-2xl font-semibold tracking-[0.14em] text-[#D7BD91]">{profile.monogram || 'OFB'}</span>
            </div>
            <div className="mt-4 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#A7A9B4]">
              {profile.fullName}
            </div>
          </div>
        )}

        {/* Bottom-left executive identity plate matching Screenshot_20.png */}
        <div className="relative z-10 mt-auto bg-gradient-to-t from-[#0e0f15] via-[#0e0f15]/90 to-transparent px-6 pt-14 pb-6">
          <div className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#D7BD91]">
            {profile.primaryTitle}
          </div>
          <div className="text-xl font-bold text-white mt-1 tracking-tight">{profile.fullName}</div>
          <div className="text-xs text-[#A7A9B4] mt-1">{profile.portraitSubtitle}</div>
        </div>
      </div>
    </LuxuryFrame>
  );
}

function SponsorCodePanel({ code = SPONSOR_CODE, registrationUrl = OFFICIAL_REG_URL, onCopy, texts = DEFAULT_SITE.texts }) {
  return (
    <LuxuryFrame innerClassName="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D7BD91]">
          {texts.sponsorLabel}
        </div>
        <div className="mt-1.5 flex items-center gap-3">
          <span className="font-mono text-2xl font-bold tracking-wider text-white">{code}</span>
          <button
            type="button"
            onClick={() => onCopy(code)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#7654D8]/20 text-[#9278F0] hover:bg-[#7654D8]/35 border border-[#7654D8]/30 transition"
          >
            <Copy className="w-3.5 h-3.5" /> {texts.sponsorCopy}
          </button>
        </div>
        <p className="text-xs mt-2 text-[#A7A9B4]">
          {texts.sponsorNote}
        </p>
      </div>
      <a
        href={registrationUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#7c56e8] hover:bg-[#8d6bf0] text-white font-semibold text-sm transition shrink-0"
        style={{ boxShadow: '0 8px 28px rgba(124, 86, 232, 0.42)' }}
      >
        {texts.sponsorCta} <ArrowUpRight className="w-4 h-4" />
      </a>
    </LuxuryFrame>
  );
}

function Navbar({ route, navigate, profile, scrollToContact, texts = DEFAULT_SITE.texts }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { id: '/', label: texts.navHome, en: 'Home' },
    { id: '/about', label: texts.navAbout, en: 'About' },
    { id: '/dxn-guide', label: texts.navGuide, en: 'DXN Guide' },
    { id: '/meeting', label: texts.navMeeting, en: 'Meeting' }
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0e0f15]/90 backdrop-blur-xl border-b border-white/[0.08] py-3 shadow-2xl'
          : 'bg-[#0e0f15]/75 backdrop-blur-lg border-b border-white/[0.05] py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <button type="button" onClick={() => navigate('/')} className="text-left group focus:outline-none">
          <div className="text-sm sm:text-base font-bold tracking-[0.14em] text-white group-hover:text-[#D7BD91] transition uppercase">
            {profile.fullName}
          </div>
          <div className="text-[10px] font-semibold tracking-[0.26em] text-[#D7BD91] uppercase">
            {profile.primaryTitle}
          </div>
        </button>

        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => {
            const active = route === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition border ${
                  active
                    ? 'text-white border-[#7c56e8] bg-gradient-to-r from-[#7c56e8] to-[#5b3df0]'
                    : 'text-[#D7BD91] border-[#D7BD91]/25 bg-[#161822] hover:text-white hover:border-[#7c56e8]/60 hover:bg-[#1e1a33]'
                }`}
                style={active ? { boxShadow: '0 4px 16px rgba(124, 86, 232, 0.35)' } : undefined}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={scrollToContact}
            className="px-4 py-2 rounded-xl text-sm font-semibold text-[#D7BD91] border border-[#D7BD91]/25 bg-[#161822] hover:text-white hover:border-[#7c56e8]/60 hover:bg-[#1e1a33] transition"
          >
            {texts.navContact}
          </button>
          <button
            type="button"
            onClick={() => document.getElementById('certificates')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-4 py-2 rounded-xl text-sm font-semibold text-[#D7BD91] border border-[#D7BD91]/25 bg-[#161822] hover:text-white hover:border-[#7c56e8]/60 hover:bg-[#1e1a33] transition"
          >
            সার্টিফিকেট
          </button>
        </nav>

        <div className="hidden md:flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => navigate('/meeting')}
            className="px-3.5 py-2 rounded-xl text-xs font-semibold text-[#101117] bg-white hover:bg-[#F0F0F2] transition"
          >
            {texts.navBookMeeting}
          </button>
          <a
            href={profile.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 rounded-xl text-xs font-semibold text-[#D7BD91] border border-[#D7BD91]/35 hover:bg-[#D7BD91]/10 transition"
          >
            {texts.navWhatsapp}
          </a>
          <a
            href={profile.registrationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-[#7c56e8] hover:bg-[#8d6bf0] transition"
            style={{ boxShadow: '0 4px 18px rgba(124, 86, 232, 0.38)' }}
          >
            {texts.navRegistration}
          </a>
          <button
            type="button"
            title="Admin Dashboard"
            onClick={() => navigate('/admin/login')}
            className="p-2 rounded-xl text-[#A7A9B4] hover:text-[#D7BD91] bg-[#161822] border border-white/[0.08] transition"
          >
            <Lock className="w-3.5 h-3.5" />
          </button>
        </div>

        <button
          type="button"
          aria-label="Toggle Menu"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 rounded-xl text-white bg-[#161822] border border-white/10"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[#0e0f15] border-t border-white/10 px-4 pt-4 pb-6 space-y-2 shadow-2xl">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => { navigate(item.id); setMobileOpen(false); }}
              className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium flex items-center justify-between ${
                route === item.id ? 'text-white border border-[#7c56e8] bg-gradient-to-r from-[#7c56e8] to-[#5b3df0]' : 'text-[#D7BD91] border border-[#D7BD91]/25 bg-[#161822]'
              }`}
            >
              <span>{item.label}</span>
              <span className="text-[11px] uppercase tracking-wider opacity-60">{item.en}</span>
            </button>
          ))}
          <button
            type="button"
            onClick={() => { scrollToContact(); setMobileOpen(false); }}
            className="w-full text-left px-4 py-3 rounded-xl text-sm font-semibold text-[#D7BD91] border border-[#D7BD91]/25 bg-[#161822]"
          >
            {texts.navContact} (Contact)
          </button>
          <button
            type="button"
            onClick={() => { setMobileOpen(false); setTimeout(() => document.getElementById('certificates')?.scrollIntoView({ behavior: 'smooth' }), 50); }}
            className="w-full text-left px-4 py-3 rounded-xl text-sm font-semibold text-[#D7BD91] border border-[#D7BD91]/25 bg-[#161822]"
          >
            সার্টিফিকেট (Certificates)
          </button>
          <div className="pt-3 grid grid-cols-1 gap-2 border-t border-white/10">
            <a
              href={profile.registrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 rounded-xl bg-[#7c56e8] text-white text-center text-sm font-semibold"
            >
              {texts.heroCtaRegister} ↗
            </a>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => { navigate('/meeting'); setMobileOpen(false); }}
                className="py-2.5 rounded-xl bg-white text-[#101117] text-xs font-semibold"
              >
                {texts.heroCtaMeeting}
              </button>
              <a
                href={profile.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 rounded-xl border border-[#D7BD91]/40 text-[#D7BD91] text-center text-xs font-semibold"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function FloatingActionDock({ profile, navigate }) {
  return (
    <>
      <div className="hidden md:flex fixed right-5 bottom-6 z-40 flex-col gap-2 p-2 rounded-2xl bg-[#161822]/90 backdrop-blur-xl border border-[#D7BD91]/25 shadow-2xl">
        <a href={profile.whatsappUrl} target="_blank" rel="noopener noreferrer" title="WhatsApp" className="p-2.5 rounded-xl text-[#D7BD91] hover:bg-white/10 transition">
          <MessageCircle className="w-5 h-5" />
        </a>
        <a href={profile.phoneHref} title="Call Now" className="p-2.5 rounded-xl text-white hover:bg-white/10 transition">
          <Phone className="w-5 h-5" />
        </a>
        <a href={profile.messengerUrl} target="_blank" rel="noopener noreferrer" title="Messenger" className="p-2.5 rounded-xl text-[#9278F0] hover:bg-white/10 transition">
          <MessageSquare className="w-5 h-5" />
        </a>
        <button type="button" onClick={() => navigate('/meeting')} title="Book a Meeting" className="p-2.5 rounded-xl text-white hover:bg-white/10 transition">
          <Calendar className="w-5 h-5" />
        </button>
        <a href={profile.registrationUrl} target="_blank" rel="noopener noreferrer" title="Official DXN Registration" className="p-2.5 rounded-xl bg-[#7c56e8] text-white hover:bg-[#8d6bf0] transition">
          <UserPlus className="w-5 h-5" />
        </a>
      </div>

      <div className="md:hidden fixed bottom-3 inset-x-3 z-40 bg-[#161822]/95 backdrop-blur-xl border border-[#D7BD91]/25 rounded-2xl px-2 py-2 shadow-2xl grid grid-cols-5 gap-1">
        <a href={profile.whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center py-1 text-[#D7BD91]">
          <MessageCircle className="w-4 h-4" />
          <span className="text-[10px] mt-0.5">WhatsApp</span>
        </a>
        <a href={profile.phoneHref} className="flex flex-col items-center py-1 text-white">
          <Phone className="w-4 h-4" />
          <span className="text-[10px] mt-0.5">Call</span>
        </a>
        <a href={profile.messengerUrl} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center py-1 text-[#9278F0]">
          <MessageSquare className="w-4 h-4" />
          <span className="text-[10px] mt-0.5">Messenger</span>
        </a>
        <button type="button" onClick={() => navigate('/meeting')} className="flex flex-col items-center py-1 text-white">
          <Calendar className="w-4 h-4" />
          <span className="text-[10px] mt-0.5">Meeting</span>
        </button>
        <a href={profile.registrationUrl} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center py-1 bg-[#7c56e8] rounded-xl text-white">
          <UserPlus className="w-4 h-4" />
          <span className="text-[10px] mt-0.5 font-semibold">Register</span>
        </a>
      </div>
    </>
  );
}

const CERTIFICATES = [
  { src: '/certs/cert-6.jpg', title: 'Halal Certificate — Bangladesh Islamic Foundation', sub: 'DXN Bangladesh Industries Pvt. Ltd.' },
  { src: '/certs/cert-5.jpg', title: 'কারখানা লাইসেন্স — বাংলাদেশ সরকার', sub: 'কলকারখানা ও প্রতিষ্ঠান পরিদর্শন অধিদপ্তর, গাজীপুর' },
  { src: '/certs/cert-7.jpg', title: 'ISO 14001:2015 Certificate', sub: 'DXN Bangladesh Industries Pvt. Ltd., Gazipur' },
  { src: '/certs/cert-1.jpg', title: 'DSAM Certificate of Membership', sub: 'Direct Selling Association of Malaysia — DXN Marketing Sdn Bhd' },
  { src: '/certs/cert-4.jpg', title: 'Lloyd\'s Register — ISO 14001:2015 Approval', sub: 'DXN Pharmaceutical Sdn. Bhd., Malaysia' },
  { src: '/certs/cert-3.jpg', title: 'Best Direct Selling Company (Global)', sub: 'Domestic Trade Award APDN 2020, Malaysia' },
  { src: '/certs/cert-2.jpg', title: 'International Award for Technology & Quality', sub: 'Trade Leaders\' Club, Geneva — DXN Pharmaceutical Sdn. Bhd.' }
];

function CertificatesSection() {
  return (
    <section id="certificates" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 scroll-mt-24">
      <div className="text-center mb-10">
        <div className="text-xs font-semibold tracking-[0.24em] text-[#D7BD91] uppercase">Trust & Verification</div>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3">Certificates & Licences</h2>
        <p className="text-sm text-[#A7A9B4] mt-3 max-w-2xl mx-auto leading-relaxed">DXN-এর অফিশিয়াল সার্টিফিকেট, লাইসেন্স ও আন্তর্জাতিক স্বীকৃতি — যাচাই করে দেখুন, তারপর সিদ্ধান্ত নিন। ছবিতে click করলে বড় করে দেখা যাবে।</p>
      </div>
      <a href="/certs/id-card.jpg" target="_blank" rel="noopener noreferrer" className="group block max-w-3xl mx-auto mb-8 rounded-3xl bg-[#161822] border border-[#D7BD91]/40 hover:border-[#D7BD91] transition overflow-hidden shadow-2xl">
        <div className="bg-[#0e0f15] p-3 sm:p-4">
          <img src="/certs/id-card.jpg" alt="DXN Member ID Card — Mohammad Omar Farooq" className="w-full rounded-2xl group-hover:scale-[1.01] transition duration-300" />
        </div>
        <div className="p-5 text-center">
          <div className="flex items-center justify-center gap-2 text-[#D7BD91]"><ShieldCheck className="w-5 h-5" /><span className="text-xs font-bold tracking-widest uppercase">Verified DXN Member</span></div>
          <div className="font-bold text-lg text-white mt-2">DXN Member ID Card</div>
          <div className="text-sm text-[#A7A9B4] mt-1">Mohammad Omar Farooq · DXN ID: 829004420 · Daehsan (Bangladesh) Pvt. Ltd.</div>
        </div>
      </a>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {CERTIFICATES.map((c) => (
          <a key={c.src} href={c.src} target="_blank" rel="noopener noreferrer" className="group rounded-2xl bg-[#161822] border border-white/[0.08] hover:border-[#D7BD91]/50 transition overflow-hidden">
            <div className="h-56 bg-[#0e0f15] p-3 flex items-center justify-center overflow-hidden">
              <img src={c.src} alt={c.title} loading="lazy" className="max-h-full max-w-full object-contain rounded-lg shadow-lg group-hover:scale-[1.03] transition duration-300" />
            </div>
            <div className="p-4">
              <div className="flex items-center gap-2 text-[#D7BD91]"><ShieldCheck className="w-4 h-4" /><span className="text-[11px] font-semibold tracking-wider uppercase">Verified</span></div>
              <div className="font-semibold text-sm text-white mt-1.5">{c.title}</div>
              <div className="text-xs text-[#A7A9B4] mt-1">{c.sub}</div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

function Footer({ profile, navigate, openPolicy, texts = DEFAULT_SITE.texts }) {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-[#0e0f15] text-[#F0F0F2] border-t border-white/[0.08] pt-16 pb-24 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/[0.08]">
          <div className="lg:col-span-2 space-y-4">
            <div>
              <div className="text-xl font-bold tracking-[0.14em] uppercase text-white">{profile.fullName}</div>
              <div className="text-xs font-semibold tracking-[0.24em] text-[#D7BD91] uppercase mt-1">{profile.primaryTitle} • {profile.location}</div>
            </div>
            <p className="text-sm text-[#A7A9B4] leading-[1.8] max-w-xl">
              {texts.footerQuote}
            </p>
            <div className="flex flex-wrap gap-2.5 pt-2">
              <a href={profile.whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#161822] hover:border-[#25D366]/60 border border-white/[0.08] text-xs font-medium text-[#25D366] transition"><BrandIcon path={BRAND_PATHS.whatsapp} />WhatsApp</a>
              <a href={profile.facebookUrl} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#161822] hover:border-[#1877F2]/60 border border-white/[0.08] text-xs font-medium text-[#4da3ff] transition"><BrandIcon path={BRAND_PATHS.facebook} />Facebook</a>
              <a href={profile.messengerUrl} target="_blank" rel="noopener noreferrer" aria-label="Messenger" className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#161822] hover:border-[#a033ff]/60 border border-white/[0.08] text-xs font-medium text-[#c77dff] transition"><BrandIcon path={BRAND_PATHS.messenger} />Messenger</a>
              <a href={profile.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#161822] hover:border-[#E1306C]/60 border border-white/[0.08] text-xs font-medium text-[#ff5c8a] transition"><BrandIcon path={BRAND_PATHS.instagram} />Instagram</a>
              <a href={profile.tiktokUrl} target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#161822] hover:border-white/50 border border-white/[0.08] text-xs font-medium text-white transition"><BrandIcon path={BRAND_PATHS.tiktok} />TikTok</a>
              <a href={`mailto:${profile.email}`} aria-label="Email" className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#161822] hover:border-[#D7BD91]/60 border border-white/[0.08] text-xs font-medium text-[#D7BD91] transition"><Mail className="w-4 h-4" />Email</a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D7BD91] mb-4">{texts.footerNavHeading}</h4>
            <ul className="space-y-2.5 text-sm text-[#A7A9B4]">
              <li><button type="button" onClick={() => navigate('/')} className="hover:text-white transition">হোম (Home)</button></li>
              <li><button type="button" onClick={() => navigate('/about')} className="hover:text-white transition">পরিচিতি ও নেতৃত্ব (About)</button></li>
              <li><button type="button" onClick={() => navigate('/dxn-guide')} className="hover:text-white transition">DXN গাইড (DXN Guide)</button></li>
              <li><button type="button" onClick={() => navigate('/meeting')} className="hover:text-white transition">মিটিং বুকিং (Meeting)</button></li>
              <li>
                <a href={profile.registrationUrl} target="_blank" rel="noopener noreferrer" className="text-[#9278F0] hover:text-white transition inline-flex items-center gap-1">
                  অফিশিয়াল DXN রেজিস্ট্রেশন <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D7BD91] mb-4">{texts.footerContactHeading}</h4>
            <ul className="space-y-2.5 text-sm text-[#A7A9B4]">
              <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-[#D7BD91]" /> <a href={profile.phoneHref} className="hover:text-white">{profile.phone}</a></li>
              <li className="flex items-center gap-2"><MapPin className="w-4 h-4 text-[#D7BD91]" /> {profile.address || profile.location} (Asia/Dhaka)</li>
              <li className="flex items-center gap-2"><Shield className="w-4 h-4 text-[#D7BD91]" /> Sponsor Code: <span className="font-mono text-white">{profile.sponsorCode}</span></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A7A9B4]">
          <div>© {year} {profile.fullName}. {texts.footerCopyright}</div>
          <div className="flex items-center gap-5">
            <button type="button" onClick={() => openPolicy('privacy')} className="hover:text-white transition">Privacy Policy</button>
            <button type="button" onClick={() => openPolicy('terms')} className="hover:text-white transition">Terms & Disclaimer</button>
            <button type="button" onClick={() => navigate('/admin/login')} className="inline-flex items-center gap-1 text-white/50 hover:text-[#D7BD91] transition">
              <Lock className="w-3 h-3" /> Admin
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

function PolicyModal({ type, onClose, texts = DEFAULT_SITE.texts }) {
  if (!type) return null;
  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <LuxuryFrame className="max-w-2xl w-full" innerClassName="p-6 sm:p-8 max-h-[82vh] overflow-y-auto text-[#F0F0F2]">
        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-5">
          <h3 className="text-xl font-bold text-white">
            {type === 'privacy' ? texts.privacyTitle : texts.termsTitle}
          </h3>
          <button type="button" onClick={onClose} className="p-2 rounded-xl hover:bg-white/10 text-[#A7A9B4]">
            <X className="w-5 h-5" />
          </button>
        </div>
        {(type === 'privacy' ? texts.privacyBody : texts.termsBody).split(/\n\n+/).map((para, i) => (
          <p key={i} className="text-sm text-[#A7A9B4] leading-[1.8] mb-4">{para}</p>
        ))}
      </LuxuryFrame>
    </div>
  );
}

// ============================================================================
// 6. PAGE 01: HOME — 100% DARK MIDNIGHT GRAPHITE LUXURY (EXACT SCREENSHOT_20)
// ============================================================================
function HomePage({ profile, capabilities, navigate, onCopy, onSendMessage, contactRef, site = DEFAULT_SITE }) {
  const t = site.texts;
  const [capFilter, setCapFilter] = useState('All');
  const [form, setForm] = useState({ name: '', phone: '', email: '', topic: 'DXN পরিচিতি', message: '' });
  const [sending, setSending] = useState(false);

  const categories = useMemo<string[]>(() => (['All', ...Array.from(new Set(capabilities.map((c) => c.category as string)))] as string[]), [capabilities]);
  const filteredCaps = useMemo(
    () => (capFilter === 'All' ? capabilities : capabilities.filter((c) => c.category === capFilter)),
    [capabilities, capFilter]
  );

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.message.trim()) return;
    setSending(true);
    const ok = await onSendMessage(form);
    setSending(false);
    if (ok) setForm({ name: '', phone: '', email: '', topic: 'DXN পরিচিতি', message: '' });
  };

  return (
    <div className="bg-[#0e0f15] text-white">
      {/* A. CINEMATIC 3D HERO (PIXEL-FAITHFUL TO SCREENSHOT_20.PNG) */}
      <section className="relative min-h-[92vh] pt-28 pb-20 flex items-center overflow-hidden border-b border-white/[0.06]">
        <Hero3DCanvas />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(118,84,216,0.08),transparent_45%),radial-gradient(circle_at_80%_70%,rgba(215,189,145,0.05),transparent_45%)] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6">
              <EyebrowPill>{profile.primaryTitle} • {profile.location}</EyebrowPill>

              <div>
                <div className="text-xs sm:text-sm font-semibold uppercase tracking-[0.26em] text-[#A7A9B4]">
                  {profile.fullName}
                </div>
                <h1 className="mt-3 text-3xl sm:text-5xl lg:text-[54px] font-extrabold leading-[1.2] text-white tracking-tight">
                  {profile.heroHeadlineBn}
                </h1>
              </div>

              <p className="text-base sm:text-[17px] text-[#A7A9B4] leading-[1.8] max-w-2xl">
                {profile.heroSubheadingBn}
              </p>
              {(site.heroBadges || []).length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {site.heroBadges.map((b, i) => (
                    <span key={b.id || i} className="px-3 py-1.5 rounded-full bg-[#161822] border border-[#D7BD91]/30 text-xs text-[#D7BD91] font-medium">
                      {b.value ? <strong className="text-white mr-1">{b.value}</strong> : null}{b.label}
                    </span>
                  ))}
                </div>
              )}

              {/* Signature 3-Button Row + Subtle Link */}
              <div className="pt-2 space-y-4">
                <div className="flex flex-wrap items-center gap-3.5">
                  <a
                    href={profile.registrationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#7c56e8] hover:bg-[#8d6bf0] text-white font-semibold text-sm transition"
                    style={{ boxShadow: '0 8px 28px rgba(124, 86, 232, 0.42)' }}
                  >
                    {t.heroCtaRegister} <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => navigate('/meeting')}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-[#101117] hover:bg-[#F0F0F2] font-semibold text-sm transition"
                  >
                    <Calendar className="w-4 h-4 text-[#7c56e8]" /> {t.heroCtaMeeting}
                  </button>
                  <a
                    href={profile.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#161822]/60 hover:bg-[#D7BD91]/10 border border-[#D7BD91]/35 text-[#D7BD91] font-medium text-sm transition"
                  >
                    <MessageCircle className="w-4 h-4" /> {t.heroCtaWhatsapp}
                  </a>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => navigate('/about')}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#C5C7D2] hover:text-white transition"
                  >
                    {t.heroCtaAbout} <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Double-Framed Portrait / OFB Monogram Card */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <PortraitCard profile={profile} />
            </div>
          </div>
        </div>
      </section>

      {/* B. PERSONAL BRAND INTRODUCTION (DARK DOUBLE-FRAMED) */}
      <section className="py-20 sm:py-24 border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <LuxuryFrame innerClassName="p-8 sm:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 space-y-4">
                <EyebrowPill>{t.introEyebrow}</EyebrowPill>
                <h2 className="text-2xl sm:text-4xl font-bold leading-[1.3] text-white">
                  {profile.introHeadlineBn}
                </h2>
              </div>
              <div className="lg:col-span-7 space-y-5 text-base text-[#C5C7D2] leading-[1.85]">
                <p>{profile.bioBn}</p>
                <p>
                  DXN-এর মতো আন্তর্জাতিক ডাইরেক্ট সেলিং প্ল্যাটফর্মে যুক্ত হওয়ার আগে একজন মানুষের সবচেয়ে বেশি প্রয়োজন সঠিক তথ্য, পণ্য সম্পর্কে স্পষ্ট ধারণা এবং একজন দায়িত্বশীল গাইড। আমরা অতিরঞ্জিত প্রতিশ্রুতির বদলে বাস্তবসম্মত শেখা, নৈতিক বিপণন এবং ধারাবাহিক টিম সাপোর্টে বিশ্বাস করি।
                </p>
                <div className="pt-2 flex flex-wrap gap-3.5">
                  <button
                    type="button"
                    onClick={() => navigate('/about')}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-[#101117] hover:bg-[#F0F0F2] text-sm font-semibold transition"
                  >
                    {t.introCta1} <ArrowRight className="w-4 h-4 text-[#7c56e8]" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/dxn-guide')}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#1b1d28] border border-[#D7BD91]/30 text-[#D7BD91] hover:bg-[#D7BD91]/10 text-sm font-semibold transition"
                  >
                    {t.introCta2}
                  </button>
                </div>
              </div>
            </div>
          </LuxuryFrame>
        </div>
      </section>

      {/* C. PROFESSIONAL IDENTITY SHOWCASE (6 DOUBLE-FRAMED CARDS) */}
      <section className="py-20 sm:py-24 border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12 space-y-3">
            <EyebrowPill>{t.rolesEyebrow}</EyebrowPill>
            <h2 className="text-2xl sm:text-4xl font-bold text-white">{t.rolesHeading}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {site.identities.map((item) => {
              const Icon = iconByName(item.iconName);
              return (
                <LuxuryFrame key={item.id} tilt innerClassName="p-7 flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-[#0e0f15] border border-[#D7BD91]/30 text-[#D7BD91] flex items-center justify-center mb-5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9278F0]">{item.en}</div>
                    <h3 className="text-xl font-bold text-white mt-1">{item.bn}</h3>
                    <p className="mt-3 text-sm text-[#A7A9B4] leading-[1.8]">{item.desc}</p>
                  </div>
                </LuxuryFrame>
              );
            })}
          </div>
        </div>
      </section>

      {/* D. LEADERSHIP EXPERTISE — ALL 24 CAPABILITIES */}
      <section className="py-20 sm:py-24 border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="space-y-3">
              <EyebrowPill>{t.capsEyebrow}</EyebrowPill>
              <h2 className="text-2xl sm:text-4xl font-bold text-white">{t.capsHeading}</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCapFilter(cat)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition ${
                    capFilter === cat
                      ? 'bg-[#7c56e8] text-white shadow-lg shadow-[#7c56e8]/30'
                      : 'bg-[#161822] text-[#A7A9B4] hover:text-white border border-white/[0.08]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredCaps.map((cap, idx) => {
              const Icon = CAPABILITY_ICONS[idx % CAPABILITY_ICONS.length];
              return (
                <LuxuryFrame key={cap.id || idx} tilt innerClassName="p-5 hover:border-[#7c56e8]/40 transition">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Icon className="w-4 h-4 text-[#D7BD91]" />
                      <span className="font-mono text-xs text-[#D7BD91]">{cap.num || String(idx + 1).padStart(2, '0')}</span>
                    </div>
                    <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-md bg-white/[0.04] text-[#A7A9B4] border border-white/[0.06]">
                      {cap.category}
                    </span>
                  </div>
                  <div className="text-[11px] font-semibold text-[#9278F0] uppercase tracking-wide">{cap.en}</div>
                  <h3 className="text-base font-bold text-white mt-1">{cap.bn}</h3>
                  <p className="mt-2.5 text-xs text-[#A7A9B4] leading-[1.75]">{cap.desc}</p>
                </LuxuryFrame>
              );
            })}
          </div>
        </div>
      </section>

      {/* E. WHY CONNECT WITH OMAR? */}
      <section className="py-20 sm:py-24 border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12 space-y-3">
            <EyebrowPill>{t.whyEyebrow}</EyebrowPill>
            <h2 className="text-2xl sm:text-4xl font-bold text-white">{t.whyHeading}</h2>
            <p className="text-sm sm:text-base text-[#A7A9B4] leading-relaxed">
              একজন নতুন সদস্য বা আগ্রহী ব্যক্তি হিসেবে আপনি বাস্তবসম্মতভাবে যে সহায়তাগুলো প্রত্যাশা করতে পারেন:
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {site.whyConnect.map((card, i) => {
              const Icon = iconByName(card.iconName);
              return (
                <LuxuryFrame key={i} tilt innerClassName="p-7">
                  <div className="w-11 h-11 rounded-xl bg-[#7c56e8]/15 border border-[#7c56e8]/30 text-[#9278F0] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#D7BD91]">{card.en}</div>
                  <h3 className="text-lg font-bold text-white mt-1">{card.title}</h3>
                  <p className="mt-2.5 text-sm text-[#A7A9B4] leading-[1.8]">{card.desc}</p>
                </LuxuryFrame>
              );
            })}
          </div>
        </div>
      </section>

      {/* F. DXN OVERVIEW PREVIEW */}
      <section className="py-20 sm:py-24 border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <LuxuryFrame innerClassName="p-8 sm:p-12 relative overflow-hidden">
            <Network3DCanvas className="absolute inset-0 opacity-40" />
            <div className="relative z-10 max-w-3xl space-y-5">
              <EyebrowPill>{t.guideEyebrow}</EyebrowPill>
              <h2 className="text-2xl sm:text-4xl font-bold leading-[1.3] text-white">
                {t.guideHeading}
              </h2>
              <p className="text-sm sm:text-base text-[#C5C7D2] leading-[1.85]">
                ১৯৯৩ সালে মালয়েশিয়ায় প্রতিষ্ঠিত DXN-এর ইতিহাস, গ্যানোডার্মা (Ganoderma lucidum) সম্পর্কে সঠিক ও বিজ্ঞানসম্মত ধারণা, পণ্যের ক্যাটাগরি, নৈতিক ডাইরেক্ট সেলিং এবং ২০টি গুরুত্বপূর্ণ প্রশ্নোত্তর নিয়ে সাজানো আমাদের পূর্ণাঙ্গ বাংলা গাইডটি পড়ুন।
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => navigate('/dxn-guide')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#7c56e8] hover:bg-[#8d6bf0] text-white font-semibold text-sm transition"
                  style={{ boxShadow: '0 8px 28px rgba(124, 86, 232, 0.42)' }}
                >
                  {t.guideCta} <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </LuxuryFrame>
        </div>
      </section>

      {/* G. MEETING INVITATION CTA */}
      <section className="py-20 sm:py-24 border-b border-white/[0.06]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <LuxuryFrame innerClassName="p-8 sm:p-14 text-center space-y-6 bg-[radial-gradient(circle_at_top,rgba(124,86,232,0.16),transparent_60%)]">
            <EyebrowPill>{t.consultEyebrow}</EyebrowPill>
            <h2 className="text-2xl sm:text-4xl font-bold leading-[1.3] text-white">
              আপনার প্রশ্ন, পরিকল্পনা কিংবা DXN সম্পর্কে জানার জন্য সরাসরি কথা বলুন।
            </h2>
            <p className="text-sm sm:text-base text-[#A7A9B4] max-w-2xl mx-auto leading-relaxed">
              বাংলাদেশ সময় (Asia/Dhaka) অনুযায়ী আপনার সুবিধামতো স্লট বেছে নিয়ে WhatsApp, Phone অথবা Online মিটিং বুক করুন।
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-3.5">
              <button
                type="button"
                onClick={() => navigate('/meeting')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-[#101117] font-semibold text-sm hover:bg-[#F0F0F2] transition"
              >
                <Calendar className="w-4 h-4 text-[#7c56e8]" /> {t.consultCta1}
              </button>
              <a
                href={profile.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#7c56e8] text-white font-semibold text-sm hover:bg-[#8d6bf0] transition"
                style={{ boxShadow: '0 8px 28px rgba(124, 86, 232, 0.42)' }}
              >
                <MessageCircle className="w-4 h-4" /> {t.consultCta2}
              </a>
              <a
                href={profile.messengerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#161822] border border-[#D7BD91]/35 text-[#D7BD91] font-semibold text-sm hover:bg-[#D7BD91]/10 transition"
              >
                <MessageSquare className="w-4 h-4" /> {t.consultCta3}
              </a>
            </div>
          </LuxuryFrame>
        </div>
      </section>

      {/* H. OFFICIAL REGISTRATION FUNNEL CTA */}
      <section className="py-20 sm:py-24 border-b border-white/[0.06]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <LuxuryFrame innerClassName="p-8 sm:p-12 space-y-7">
            <div className="space-y-3">
              <EyebrowPill>{t.regEyebrow}</EyebrowPill>
              <h2 className="text-2xl sm:text-4xl font-bold text-white">{t.regHeading}</h2>
              <p className="text-sm sm:text-base text-[#A7A9B4] leading-[1.85]">
                ডিস্ট্রিবিউটর রেজিস্ট্রেশনের মাধ্যমে আপনি DXN-এর অফিশিয়াল eWorld সিস্টেমে যুক্ত হতে পারবেন। সঠিক স্পন্সর কোড ব্যবহার করলে রেজিস্ট্রেশনের পর পণ্য পরিচিতি, ব্যবহারবিধি এবং টিম গাইডলাইনের ক্ষেত্রে নিয়মিত সহায়তা পাওয়া সহজ হয়।
              </p>
            </div>

            {/* 6-Step Horizontal Conversion Journey Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
              {site.conversionSteps.map((s) => (
                <div key={s.num} className="rounded-xl bg-[#0e0f15] border border-white/[0.08] p-3 text-center">
                  <div className="font-mono text-[11px] text-[#D7BD91] font-bold">{s.num}</div>
                  <div className="text-xs font-medium text-[#C5C7D2] mt-1">{s.label}</div>
                </div>
              ))}
            </div>

            <SponsorCodePanel code={profile.sponsorCode} registrationUrl={profile.registrationUrl} onCopy={onCopy} texts={t} />

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href={profile.registrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-[#7c56e8] hover:bg-[#8d6bf0] text-white font-semibold text-sm transition"
                style={{ boxShadow: '0 8px 28px rgba(124, 86, 232, 0.42)' }}
              >
                {t.regCta1} <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={profile.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-4 rounded-xl border border-[#D7BD91]/35 text-[#D7BD91] hover:bg-[#D7BD91]/10 font-semibold text-sm transition"
              >
                রেজিস্ট্রেশনে সাহায্য নিন (WhatsApp)
              </a>
            </div>
          </LuxuryFrame>
        </div>
      </section>

      {/* I. DIRECT CONTACT SECTION */}
      <section ref={contactRef} id="contact" className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <EyebrowPill>{t.contactEyebrow}</EyebrowPill>
                <h2 className="text-2xl sm:text-4xl font-bold text-white">{t.contactHeading}</h2>
                <p className="text-sm text-[#A7A9B4] leading-[1.8]">
                  যেকোনো প্রশ্ন, পণ্য তথ্য বা টিম গাইডলাইনের জন্য নিচের ফর্মে বার্তা পাঠান অথবা সরাসরি কল ও WhatsApp-এ যোগাযোগ করুন।
                </p>
              </div>
              <div className="space-y-3">
                <a href={profile.phoneHref} className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#161822] border border-white/[0.08] hover:border-[#D7BD91]/40 transition">
                  <Phone className="w-5 h-5 text-[#D7BD91]" />
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-[#A7A9B4]">Phone</div>
                    <div className="font-semibold text-sm text-white">{profile.phone}</div>
                  </div>
                </a>
                <a href={profile.whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#161822] border border-white/[0.08] hover:border-[#D7BD91]/40 transition">
                  <MessageCircle className="w-5 h-5 text-[#D7BD91]" />
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-[#A7A9B4]">WhatsApp</div>
                    <div className="font-semibold text-sm text-white">{(profile.whatsappUrl || '').replace('https://', '')}</div>
                  </div>
                </a>
                <a href={profile.facebookUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#161822] border border-white/[0.08] hover:border-[#D7BD91]/40 transition">
                  <Globe className="w-5 h-5 text-[#D7BD91]" />
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-[#A7A9B4]">Facebook Profile</div>
                    <div className="font-semibold text-sm text-white">{(profile.facebookUrl || '').replace('https://www.', '').replace('https://', '')}</div>
                  </div>
                </a>
                <a href={profile.instagramUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#161822] border border-white/[0.08] hover:border-[#D7BD91]/40 transition">
                  <Globe className="w-5 h-5 text-[#D7BD91]" />
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-[#A7A9B4]">Instagram</div>
                    <div className="font-semibold text-sm text-white">@omar_faruk_bhuiyan_07</div>
                  </div>
                </a>
                <a href={profile.tiktokUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#161822] border border-white/[0.08] hover:border-white/40 transition">
                  <BrandIcon path={BRAND_PATHS.tiktok} className="w-5 h-5 text-white" />
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-[#A7A9B4]">TikTok</div>
                    <div className="font-semibold text-sm text-white">@omar_faruk_bhuiyan_22</div>
                  </div>
                </a>
                <a href={`mailto:${profile.email}`} className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#161822] border border-white/[0.08] hover:border-[#D7BD91]/40 transition">
                  <Mail className="w-5 h-5 text-[#D7BD91]" />
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-[#A7A9B4]">Email</div>
                    <div className="font-semibold text-sm text-white">{profile.email}</div>
                  </div>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <LuxuryFrame innerClassName="p-6 sm:p-8">
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[#A7A9B4] mb-1.5">আপনার নাম *</label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="পূর্ণ নাম লিখুন"
                        className="w-full px-4 py-3 rounded-xl bg-[#0e0f15] border border-white/10 text-white text-sm focus:outline-none focus:border-[#7c56e8]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#A7A9B4] mb-1.5">ফোন / WhatsApp নম্বর *</label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+8801XXXXXXXXX"
                        className="w-full px-4 py-3 rounded-xl bg-[#0e0f15] border border-white/10 text-white text-sm focus:outline-none focus:border-[#7c56e8]"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[#A7A9B4] mb-1.5">ইমেইল (ঐচ্ছিক)</label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="example@email.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#0e0f15] border border-white/10 text-white text-sm focus:outline-none focus:border-[#7c56e8]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#A7A9B4] mb-1.5">বিষয়</label>
                      <select
                        value={form.topic}
                        onChange={(e) => setForm({ ...form, topic: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#0e0f15] border border-white/10 text-white text-sm focus:outline-none focus:border-[#7c56e8]"
                      >
                        {(site.contactTopics || []).map((tp) => <option key={tp}>{tp}</option>)}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#A7A9B4] mb-1.5">আপনার বার্তা *</label>
                    <textarea
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="আপনার প্রশ্ন বা বার্তা বিস্তারিত লিখুন..."
                      className="w-full px-4 py-3 rounded-xl bg-[#0e0f15] border border-white/10 text-white text-sm focus:outline-none focus:border-[#7c56e8]"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={sending}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#7c56e8] hover:bg-[#8d6bf0] disabled:opacity-60 text-white font-semibold text-sm transition w-full sm:w-auto"
                    style={{ boxShadow: '0 8px 28px rgba(124, 86, 232, 0.42)' }}
                  >
                    <Send className="w-4 h-4" /> {sending ? 'পাঠানো হচ্ছে...' : t.contactSubmit}
                  </button>
                </form>
              </LuxuryFrame>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// 7. PAGE 02: ABOUT & LEADERSHIP (100% DARK MIDNIGHT GRAPHITE)
// ============================================================================
function AboutPage({ profile, capabilities, navigate, site = DEFAULT_SITE }) {
  const t = site.texts;
  const [selectedCat, setSelectedCat] = useState('All');
  const [openFaq, setOpenFaq] = useState(0);

  const categories = useMemo<string[]>(() => (['All', ...Array.from(new Set(capabilities.map((c) => c.category as string)))] as string[]), [capabilities]);
  const filteredCaps = selectedCat === 'All' ? capabilities : capabilities.filter((c) => c.category === selectedCat);
  const aboutFaqs = (site.faqs || []).slice(0, 10);

  return (
    <div className="pt-20 bg-[#0e0f15] text-white">
      {/* A. ABOUT HERO */}
      <section className="py-20 sm:py-24 relative overflow-hidden border-b border-white/[0.06]">
        <Network3DCanvas className="absolute inset-0 opacity-35" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <EyebrowPill>{t.aboutEyebrow}</EyebrowPill>
            <h1 className="text-3xl sm:text-5xl font-extrabold leading-[1.24]">{t.aboutHeading}</h1>
            <p className="text-base text-[#C5C7D2] leading-[1.85]">{profile.bioBn}</p>
            <p className="text-sm text-[#A7A9B4] leading-[1.85]">
              একজন টিম লিডার ও মেন্টর হিসেবে আমার মূল মনোযোগ থাকে নতুন সদস্যদের সঠিক তথ্য দেওয়া, পণ্য সম্পর্কে সচেতনতা তৈরি করা এবং ধাপে ধাপে যোগাযোগ ও সম্পর্ক উন্নয়নের দক্ষতা গড়ে তোলা।
            </p>
            <div className="flex flex-wrap gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => navigate('/meeting')}
                className="px-6 py-3.5 rounded-xl bg-white text-[#101117] hover:bg-[#F0F0F2] text-sm font-semibold transition inline-flex items-center gap-2"
              >
                <Calendar className="w-4 h-4 text-[#7c56e8]" /> {t.heroCtaMeeting}
              </button>
              <a
                href={profile.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-xl bg-[#161822] border border-[#D7BD91]/35 text-[#D7BD91] hover:bg-[#D7BD91]/10 text-sm font-semibold transition"
              >
                {t.heroCtaWhatsapp}
              </a>
            </div>
          </div>
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <PortraitCard profile={profile} heightClass="h-[400px]" />
          </div>
        </div>
      </section>

      {/* B. LEADERSHIP PHILOSOPHY (8 CHAPTERS) */}
      <section className="py-20 sm:py-24 border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 space-y-3">
            <EyebrowPill>{t.philosophyEyebrow}</EyebrowPill>
            <h2 className="text-2xl sm:text-4xl font-bold leading-[1.3]">
              “নেতৃত্ব মানে শুধু নির্দেশনা দেওয়া নয়, বরং অন্যদের শেখার ও এগিয়ে যাওয়ার পরিবেশ তৈরি করা।”
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {site.philosophy.map((item) => (
              <LuxuryFrame key={item.num} tilt innerClassName="p-6">
                <div className="font-mono text-xs font-bold text-[#D7BD91] bg-[#0e0f15] border border-[#D7BD91]/30 inline-block px-2.5 py-1 rounded-lg mb-4">
                  {item.num}
                </div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#9278F0]">{item.en}</div>
                <h3 className="text-lg font-bold text-white mt-1">{item.bn}</h3>
                <p className="mt-2.5 text-sm text-[#A7A9B4] leading-[1.75]">{item.desc}</p>
              </LuxuryFrame>
            ))}
          </div>
        </div>
      </section>

      {/* C. CATEGORIZED 24 CAPABILITIES + 3D NETWORK */}
      <section className="py-20 sm:py-24 border-b border-white/[0.06] relative overflow-hidden">
        <Network3DCanvas className="absolute inset-0 opacity-25" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 space-y-3">
            <EyebrowPill>{t.aboutCapsEyebrow}</EyebrowPill>
            <h2 className="text-2xl sm:text-4xl font-bold">{t.aboutCapsHeading}</h2>
          </div>
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-medium transition ${
                  selectedCat === cat ? 'bg-[#7c56e8] text-white' : 'bg-[#161822] text-[#A7A9B4] hover:text-white border border-white/[0.08]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredCaps.map((cap, idx) => (
              <LuxuryFrame key={cap.id || idx} tilt innerClassName="p-6">
                <div className="text-xs font-mono text-[#D7BD91]">{cap.num || String(idx + 1).padStart(2, '0')} • {cap.category}</div>
                <div className="text-xs uppercase tracking-wider text-[#9278F0] font-semibold mt-2">{cap.en}</div>
                <h3 className="text-lg font-bold text-white mt-1">{cap.bn}</h3>
                <p className="mt-2 text-sm text-[#A7A9B4] leading-[1.75]">{cap.desc}</p>
              </LuxuryFrame>
            ))}
          </div>
        </div>
      </section>

      {/* D. 8-STEP TEAM DEVELOPMENT METHODOLOGY */}
      <section className="py-20 sm:py-24 border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 space-y-3">
            <EyebrowPill>{t.methodEyebrow}</EyebrowPill>
            <h2 className="text-2xl sm:text-4xl font-bold">{t.methodHeading}</h2>
            <p className="text-sm text-[#A7A9B4]">
              নোট: এগুলো নতুন সদস্যদের শেখার ও গাইডলাইনের একটি কাঠামোবদ্ধ ধাপ; এটি কোনো নিশ্চিত ব্যবসায়িক ফলাফল বা আয়ের প্রতিশ্রুতি নয়।
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {site.methodology.map((m) => (
              <LuxuryFrame key={m.step} tilt innerClassName="p-6">
                <div className="text-2xl font-bold font-mono text-[#D7BD91]/40">{m.step}</div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#9278F0] mt-1">{m.en}</div>
                <h3 className="text-base font-bold text-white mt-1">{m.bn}</h3>
                <p className="mt-2 text-xs text-[#A7A9B4] leading-[1.75]">{m.desc}</p>
              </LuxuryFrame>
            ))}
          </div>
        </div>
      </section>

      {/* E. DYNAMIC FAQ ACCORDION */}
      <section className="py-20 border-b border-white/[0.06]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 space-y-3">
            <EyebrowPill>{t.faqEyebrow}</EyebrowPill>
            <h2 className="text-2xl sm:text-4xl font-bold">{t.faqHeading}</h2>
          </div>
          <div className="space-y-3">
            {aboutFaqs.map((faq, idx) => (
              <div key={idx} className="rounded-2xl bg-[#161822] border border-white/[0.08] overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-semibold text-sm sm:text-base text-white"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-[#D7BD91] shrink-0 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === idx && (
                  <div className="px-6 pb-5 text-sm text-[#A7A9B4] leading-[1.85] border-t border-white/[0.06] pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* F. PERSONAL BRAND CTA */}
      <section className="py-20 text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-6">
          <h2 className="text-2xl sm:text-4xl font-bold">{t.aboutCtaHeading}</h2>
          <div className="flex flex-wrap justify-center gap-3.5">
            <button type="button" onClick={() => navigate('/meeting')} className="px-6 py-3.5 rounded-xl bg-white text-[#101117] hover:bg-[#F0F0F2] font-semibold text-sm transition">
              Schedule a Meeting
            </button>
            <a href={profile.whatsappUrl} target="_blank" rel="noopener noreferrer" className="px-6 py-3.5 rounded-xl bg-[#161822] border border-[#D7BD91]/35 text-[#D7BD91] hover:bg-[#D7BD91]/10 font-semibold text-sm transition">
              WhatsApp
            </a>
            <a href={profile.registrationUrl} target="_blank" rel="noopener noreferrer" className="px-6 py-3.5 rounded-xl bg-[#7c56e8] hover:bg-[#8d6bf0] text-white font-semibold text-sm transition" style={{ boxShadow: '0 8px 28px rgba(124, 86, 232, 0.42)' }}>
              DXN Registration ↗
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// 8. PAGE 03: DXN KNOWLEDGE & BUSINESS GUIDE (100% DARK EDITORIAL)
// ============================================================================
function DxnGuidePage({ profile, chapters, products, navigate, onCopy, site = DEFAULT_SITE }) {
  const t = site.texts;
  const [progress, setProgress] = useState(0);
  const [activeCh, setActiveCh] = useState(chapters[0]?.id || 'ch1');
  const [prodFilter, setProdFilter] = useState('All');
  const [faqQuery, setFaqQuery] = useState('');
  const [openFaq, setOpenFaq] = useState(0);

  const publishedChapters = useMemo(() => chapters.filter((c) => c.published !== false), [chapters]);
  const publishedProducts = useMemo(() => products.filter((p) => p.published !== false), [products]);
  const prodCategories = useMemo<string[]>(() => (['All', ...Array.from(new Set(publishedProducts.map((p) => p.category as string)))] as string[]), [publishedProducts]);
  const filteredProducts = useMemo(
    () => (prodFilter === 'All' ? publishedProducts : publishedProducts.filter((p) => p.category === prodFilter)),
    [publishedProducts, prodFilter]
  );
  const filteredFaqs = useMemo(
    () => (site.faqs || []).filter((f) => f.q.toLowerCase().includes(faqQuery.toLowerCase()) || f.a.toLowerCase().includes(faqQuery.toLowerCase())),
    [faqQuery, site.faqs]
  );

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total > 0) setProgress(Math.min(100, Math.round((window.scrollY / total) * 100)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToChapter = (id) => {
    setActiveCh(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="pt-20 bg-[#0e0f15] text-white min-h-screen">
      {/* Reading Progress Bar */}
      <div className="fixed top-[64px] inset-x-0 h-1 bg-transparent z-40">
        <div className="h-full bg-gradient-to-r from-[#7c56e8] to-[#D7BD91] transition-all duration-150" style={{ width: `${progress}%` }} />
      </div>

      {/* Editorial Header */}
      <section className="py-16 sm:py-20 border-b border-white/[0.06]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex flex-wrap items-center gap-3">
            <EyebrowPill>{t.guidePageEyebrow}</EyebrowPill>
            <span className="inline-flex items-center gap-1.5 text-xs text-[#A7A9B4]">
              <Clock className="w-3.5 h-3.5 text-[#D7BD91]" /> আনুমানিক পাঠ সময়: ১২–১৫ মিনিট
            </span>
          </div>
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.28] text-white">
            {t.guidePageHeading}
          </h1>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onCopy(window.location.href)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#161822] border border-white/10 hover:border-[#D7BD91]/40 text-xs font-medium text-[#C5C7D2]"
            >
              <Share2 className="w-3.5 h-3.5 text-[#D7BD91]" /> লিংক কপি করুন
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#161822] border border-white/10 hover:border-[#D7BD91]/40 text-xs font-medium text-[#C5C7D2]"
            >
              <Printer className="w-3.5 h-3.5 text-[#D7BD91]" /> প্রিন্ট ভার্সন
            </button>
          </div>
        </div>
      </section>

      {/* Main Article + Sticky Dark TOC */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <aside className="lg:col-span-4 xl:col-span-3">
          <div className="lg:sticky lg:top-24">
            <LuxuryFrame innerClassName="p-5">
              <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D7BD91] mb-3">
                সূচিপত্র (Table of Contents)
              </div>
              <nav className="space-y-1 max-h-[65vh] overflow-y-auto pr-1">
                {publishedChapters.map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => scrollToChapter(ch.id)}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium transition flex items-start gap-2 ${
                      activeCh === ch.id
                        ? 'bg-[#7c56e8]/20 text-white border border-[#7c56e8]/40 font-semibold'
                        : 'text-[#A7A9B4] hover:text-white hover:bg-white/[0.04]'
                    }`}
                  >
                    <span className="font-mono text-[#D7BD91]">{ch.number}</span>
                    <span>{ch.title}</span>
                  </button>
                ))}
              </nav>
            </LuxuryFrame>
          </div>
        </aside>

        <article className="lg:col-span-8 xl:col-span-9 space-y-8">
          {publishedChapters.map((ch) => (
            <section key={ch.id} id={ch.id} className="scroll-mt-24">
              <LuxuryFrame innerClassName="p-6 sm:p-10 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="px-2.5 py-1 rounded-lg bg-[#0e0f15] border border-[#D7BD91]/35 text-[#D7BD91] font-mono text-xs font-bold">
                    অধ্যায় {ch.number}
                  </span>
                  <span className="text-xs uppercase tracking-wider text-[#9278F0] font-semibold">{ch.enTitle}</span>
                </div>
                <h2 className="text-xl sm:text-3xl font-bold text-white">{ch.title}</h2>
                <div className="text-sm sm:text-base text-[#C5C7D2] leading-[1.9] whitespace-pre-line">
                  {ch.content}
                </div>

                {/* Chapter 5: Product Awareness Cards */}
                {ch.id === 'ch5' && (
                  <div className="pt-4 space-y-5">
                    <div className="flex flex-wrap gap-2">
                      {prodCategories.map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setProdFilter(cat)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                            prodFilter === cat ? 'bg-[#7c56e8] text-white' : 'bg-[#0e0f15] text-[#A7A9B4] border border-white/10 hover:text-white'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {filteredProducts.map((prod) => (
                        <div key={prod.id} className="rounded-2xl bg-[#0e0f15] border border-white/[0.08] hover:border-[#D7BD91]/35 p-5 flex flex-col justify-between space-y-3 transition">
                          <div>
                            <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#7c56e8]/15 text-[#9278F0]">
                              {prod.category}
                            </span>
                            {prod.imageUrl && <img src={prod.imageUrl} alt={prod.name} className="w-full h-40 object-cover rounded-xl mt-3" />}
                            <h3 className="text-base font-bold text-white mt-2.5">{prod.name}</h3>
                            {prod.price && <div className="text-sm font-bold text-[#D7BD91] mt-1">{prod.price}</div>}
                            <p className="text-xs text-[#A7A9B4] leading-[1.75] mt-2">{prod.description}</p>
                            {prod.ingredients && (
                              <p className="text-[11px] text-[#C5C7D2] mt-2"><strong className="text-[#D7BD91]">উপাদান:</strong> {prod.ingredients}</p>
                            )}
                            {prod.usage && (
                              <p className="text-[11px] text-[#C5C7D2] mt-1"><strong className="text-[#D7BD91]">ব্যবহারবিধি:</strong> {prod.usage}</p>
                            )}
                          </div>
                          <a
                            href={prod.sourceUrl || 'https://www.dxn2u.com/product/'}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9278F0] hover:text-white pt-1"
                          >
                            অফিশিয়াল সোর্স দেখুন <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Chapter 7: Official Registration Panel */}
                {ch.id === 'ch7' && (
                  <div className="pt-4">
                    <SponsorCodePanel code={profile.sponsorCode} registrationUrl={profile.registrationUrl} onCopy={onCopy} texts={t} />
                  </div>
                )}

                {/* Chapter 10: 20 Searchable FAQs */}
                {ch.id === 'ch10' && (
                  <div className="pt-4 space-y-4">
                    <div className="relative">
                      <Search className="w-4 h-4 text-[#A7A9B4] absolute left-3.5 top-3.5" />
                      <input
                        type="text"
                        value={faqQuery}
                        onChange={(e) => setFaqQuery(e.target.value)}
                        placeholder="প্রশ্ন খুঁজুন..."
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#0e0f15] border border-white/10 text-white text-sm focus:outline-none focus:border-[#7c56e8]"
                      />
                    </div>
                    <div className="space-y-2.5">
                      {filteredFaqs.map((faq, idx) => (
                        <div key={idx} className="rounded-xl bg-[#0e0f15] border border-white/[0.08] overflow-hidden">
                          <button
                            type="button"
                            onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                            className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-3 text-sm font-semibold text-white"
                          >
                            <span>{idx + 1}. {faq.q}</span>
                            <ChevronDown className={`w-4 h-4 text-[#D7BD91] shrink-0 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
                          </button>
                          {openFaq === idx && (
                            <div className="px-4 py-3 text-sm text-[#A7A9B4] leading-[1.8] border-t border-white/[0.06]">
                              {faq.a}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Chapter 11: Meet Your Guide */}
                {ch.id === 'ch11' && (
                  <div className="pt-4 rounded-2xl bg-[#0e0f15] border border-[#D7BD91]/25 p-6 flex flex-col sm:flex-row items-center gap-6">
                    <div className="w-20 h-20 rounded-full border border-[#D7BD91]/40 flex items-center justify-center bg-[#161822] text-[#D7BD91] font-bold tracking-widest shrink-0 overflow-hidden">
                      {profile.portraitUrl ? (
                        <img src={profile.portraitUrl} alt={profile.fullName} className="w-full h-full object-cover object-top" />
                      ) : 'OFB'}
                    </div>
                    <div className="space-y-2 text-center sm:text-left">
                      <div className="text-[11px] uppercase tracking-[0.2em] text-[#D7BD91] font-semibold">{profile.primaryTitle}</div>
                      <h3 className="text-xl font-bold text-white">{profile.fullName}</h3>
                      <div className="flex flex-wrap justify-center sm:justify-start gap-2.5 pt-2">
                        <button type="button" onClick={() => navigate('/meeting')} className="px-4 py-2 rounded-xl bg-white text-[#101117] text-xs font-semibold">
                          মিটিং বুক করুন
                        </button>
                        <a href={profile.whatsappUrl} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-xl border border-[#D7BD91]/35 text-[#D7BD91] text-xs font-semibold">
                          WhatsApp
                        </a>
                        <a href={profile.registrationUrl} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-xl bg-[#7c56e8] text-white text-xs font-semibold">
                          DXN Registration ↗
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </LuxuryFrame>
            </section>
          ))}

          <LuxuryFrame innerClassName="p-6 space-y-2">
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D7BD91]">Official References</div>
            <ul className="text-xs text-[#A7A9B4] space-y-1.5">
              <li>• DXN Official Global Website: <a href="https://www.dxn2u.com" target="_blank" rel="noopener noreferrer" className="text-[#9278F0] hover:underline">https://www.dxn2u.com</a></li>
              <li>• DXN Official Distributor Registration Portal: <a href={profile.registrationUrl} target="_blank" rel="noopener noreferrer" className="text-[#9278F0] hover:underline">eworld.dxn2u.com</a></li>
            </ul>
          </LuxuryFrame>
        </article>
      </div>
    </div>
  );
}

// ============================================================================
// 9. PAGE 04: DEDICATED MEETING BOOKING SYSTEM (/meeting)
// ============================================================================
function MeetingPage({ profile, meetingSettings, meetings, onBookMeeting, site = DEFAULT_SITE }) {
  const t = site.texts;
  const todayStr = new Date().toISOString().split('T')[0];
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    purpose: (site.meetingTypes || MEETING_TYPES)[0].en,
    mode: meetingSettings.modes[0] || 'WhatsApp Call',
    date: todayStr,
    time: '',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  const isDateBlocked = useMemo(() => {
    if (!form.date) return false;
    if (meetingSettings.blockedDates?.includes(form.date)) return true;
    const d = new Date(form.date + 'T00:00:00');
    return !meetingSettings.availableDays.includes(d.getDay());
  }, [form.date, meetingSettings]);

  const bookedSlotsForDate = useMemo(() => {
    return meetings
      .filter((m) => m.date === form.date && m.status !== 'Cancelled' && m.status !== 'Rejected')
      .map((m) => m.time);
  }, [meetings, form.date]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    if (isDateBlocked) {
      setErrorMsg('নির্বাচিত তারিখটি বর্তমানে উপলব্ধ নয়। অনুগ্রহ করে অন্য একটি তারিখ বেছে নিন।');
      return;
    }
    if (!form.time) {
      setErrorMsg('অনুগ্রহ করে একটি উপলব্ধ সময় (Time Slot) নির্বাচন করুন।');
      return;
    }
    if (bookedSlotsForDate.includes(form.time)) {
      setErrorMsg('এই সময়টি ইতিমধ্যেই বুক হয়ে গেছে। অনুগ্রহ করে অন্য একটি স্লট বেছে নিন।');
      return;
    }

    setSubmitting(true);
    const result = await onBookMeeting(form);
    setSubmitting(false);

    if (result?.success) {
      setConfirmation(result.booking);
    } else {
      setErrorMsg(result?.error || 'বুকিং সম্পন্ন করা যায়নি। আবার চেষ্টা করুন।');
    }
  };

  if (confirmation) {
    const waText = encodeURIComponent(
      `আসসালামু আলাইকুম, আমি ${confirmation.fullName}। আমার মিটিং বুকিং রেফারেন্স: ${confirmation.reference} (${confirmation.date}, ${confirmation.time} - ${confirmation.mode}, বিষয়: ${confirmation.purpose})।`
    );
    return (
      <div className="pt-28 pb-24 min-h-screen bg-[#0e0f15] text-white flex items-center justify-center px-4">
        <LuxuryFrame className="max-w-xl w-full" innerClassName="p-8 sm:p-10 text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-[#7c56e8]/20 border border-[#7c56e8]/40 text-[#9278F0] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <div>
            <EyebrowPill>PENDING ADMIN APPROVAL</EyebrowPill>
            <h2 className="text-2xl sm:text-3xl font-bold mt-3">ধন্যবাদ, {confirmation.fullName}!</h2>
            <p className="text-sm text-[#A7A9B4] mt-2 leading-relaxed">
              আপনার মিটিং অনুরোধটি <strong className="text-[#D7BD91]">Pending</strong> হিসেবে জমা হয়েছে। অ্যাডমিন সময়সূচি যাচাই করে শীঘ্রই কনফার্ম করবেন।
            </p>
          </div>
          <div className="rounded-2xl bg-[#0e0f15] border border-white/[0.08] p-5 text-left space-y-2.5 text-sm">
            <div className="flex justify-between"><span className="text-[#A7A9B4]">Reference:</span> <span className="font-mono font-bold text-[#D7BD91]">{confirmation.reference}</span></div>
            <div className="flex justify-between"><span className="text-[#A7A9B4]">Status:</span> <span className="font-semibold text-[#9278F0]">{confirmation.status}</span></div>
            <div className="flex justify-between"><span className="text-[#A7A9B4]">Date & Time:</span> <span>{confirmation.date} • {confirmation.time} (BST)</span></div>
            <div className="flex justify-between"><span className="text-[#A7A9B4]">Mode:</span> <span>{confirmation.mode}</span></div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={`${profile.whatsappUrl}?text=${waText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#7c56e8] hover:bg-[#8d6bf0] text-white font-semibold text-sm transition"
              style={{ boxShadow: '0 8px 28px rgba(124, 86, 232, 0.42)' }}
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp-এ কনফার্মেশন পাঠান
            </a>
            <button
              type="button"
              onClick={() => setConfirmation(null)}
              className="px-6 py-3.5 rounded-xl bg-[#1b1d28] border border-white/10 hover:border-[#D7BD91]/40 text-white font-semibold text-sm transition"
            >
              নতুন মিটিং বুক করুন
            </button>
          </div>
        </LuxuryFrame>
      </div>
    );
  }

  return (
    <div className="pt-20 bg-[#0e0f15] text-white min-h-screen pb-24">
      <section className="py-16 border-b border-white/[0.06]">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-4">
          <EyebrowPill>{t.meetingEyebrow}</EyebrowPill>
          <h1 className="text-3xl sm:text-5xl font-extrabold">{t.meetingHeading}</h1>
          <p className="text-sm sm:text-base text-[#A7A9B4] max-w-2xl mx-auto leading-relaxed">
            DXN, পণ্য, ডিস্ট্রিবিউটর রেজিস্ট্রেশন কিংবা টিম গাইডলাইন সম্পর্কে আপনার প্রশ্ন নিয়ে একটি ব্যক্তিগত মিটিং বুক করুন।
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <LuxuryFrame innerClassName="p-6 sm:p-10">
          <form onSubmit={handleSubmit} className="space-y-6">
            {errorMsg && (
              <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-sm flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" /> {errorMsg}
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#D7BD91] mb-2.5">
                ১. মিটিংয়ের উদ্দেশ্য নির্বাচন করুন
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {(site.meetingTypes || MEETING_TYPES).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setForm({ ...form, purpose: t.en })}
                    className={`p-3.5 rounded-xl text-left border transition ${
                      form.purpose === t.en
                        ? 'bg-[#7c56e8]/20 border-[#7c56e8] text-white'
                        : 'bg-[#0e0f15] border-white/[0.08] text-[#A7A9B4] hover:border-[#D7BD91]/35'
                    }`}
                  >
                    <div className="text-xs font-semibold text-white">{t.bn}</div>
                    <div className="text-[10px] opacity-70 mt-0.5">{t.en}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#D7BD91] mb-2">
                  ২. মিটিংয়ের মাধ্যম
                </label>
                <select
                  value={form.mode}
                  onChange={(e) => setForm({ ...form, mode: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#0e0f15] border border-white/10 text-white text-sm focus:outline-none focus:border-[#7c56e8]"
                >
                  {meetingSettings.modes.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#D7BD91] mb-2">
                  ৩. পছন্দের তারিখ
                </label>
                <input
                  type="date"
                  min={todayStr}
                  required
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value, time: '' })}
                  className="w-full px-4 py-3 rounded-xl bg-[#0e0f15] border border-white/10 text-white text-sm focus:outline-none focus:border-[#7c56e8]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#D7BD91] mb-2.5">
                ৪. উপলব্ধ সময় (Asia/Dhaka • {meetingSettings.durationMinutes} মিনিট)
              </label>
              {isDateBlocked ? (
                <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs">
                  এই তারিখটি সাপ্তাহিক ছুটি বা অ্যাডমিন কর্তৃক বন্ধ রাখা হয়েছে। অনুগ্রহ করে অন্য একটি তারিখ নির্বাচন করুন।
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {meetingSettings.timeSlots.map((slot) => {
                    const booked = bookedSlotsForDate.includes(slot);
                    const selected = form.time === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        disabled={booked}
                        onClick={() => setForm({ ...form, time: slot })}
                        className={`py-3 px-4 rounded-xl text-sm font-medium border transition ${
                          booked
                            ? 'bg-white/[0.03] border-white/5 text-white/25 line-through cursor-not-allowed'
                            : selected
                            ? 'bg-[#7c56e8] border-[#9278F0] text-white'
                            : 'bg-[#0e0f15] border-white/10 text-white hover:border-[#D7BD91]/45'
                        }`}
                      >
                        {slot} {booked && '(Booked)'}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div>
                <label className="block text-xs font-medium text-[#A7A9B4] mb-1.5">আপনার পূর্ণ নাম *</label>
                <input
                  type="text"
                  required
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="পূর্ণ নাম"
                  className="w-full px-4 py-3 rounded-xl bg-[#0e0f15] border border-white/10 text-white text-sm focus:outline-none focus:border-[#7c56e8]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#A7A9B4] mb-1.5">ফোন / WhatsApp *</label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+8801XXXXXXXXX"
                  className="w-full px-4 py-3 rounded-xl bg-[#0e0f15] border border-white/10 text-white text-sm focus:outline-none focus:border-[#7c56e8]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#A7A9B4] mb-1.5">ইমেইল (ঐচ্ছিক)</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="email@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-[#0e0f15] border border-white/10 text-white text-sm focus:outline-none focus:border-[#7c56e8]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#A7A9B4] mb-1.5">অতিরিক্ত বার্তা (ঐচ্ছিক)</label>
              <textarea
                rows={3}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="আপনি কোন বিষয়ে কথা বলতে চান তা সংক্ষেপে লিখতে পারেন..."
                className="w-full px-4 py-3 rounded-xl bg-[#0e0f15] border border-white/10 text-white text-sm focus:outline-none focus:border-[#7c56e8]"
              />
            </div>

            <button
              type="submit"
              disabled={submitting || isDateBlocked}
              className="w-full py-4 rounded-xl bg-[#7c56e8] hover:bg-[#8d6bf0] disabled:opacity-50 text-white font-semibold text-sm transition"
              style={{ boxShadow: '0 8px 28px rgba(124, 86, 232, 0.42)' }}
            >
              {submitting ? 'বুকিং যাচাই ও সংরক্ষণ হচ্ছে...' : 'মিটিং রিকোয়েস্ট সাবমিট করুন'}
            </button>
          </form>
        </LuxuryFrame>
      </div>
    </div>
  );
}

// ============================================================================
// 10. PAGE 05: ADMIN AUTH & COMPLETE FIREBASE CMS DASHBOARD
// ============================================================================
function AdminLoginPage({ onAdminSuccess, navigate, showToast }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setErr('');
    setLoading(true);
    try {
      if (auth) {
        await signInWithEmailAndPassword(auth, email.trim(), password);
        onAdminSuccess(email.trim());
        showToast('Admin authentication successful.');
      } else {
        setErr('Firebase Auth is not initialized in this environment.');
      }
    } catch (error) {
      setErr('Invalid admin credentials or account not provisioned in Firebase Console.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async () => {
    if (!email.trim()) {
      setErr('Enter your admin email address first.');
      return;
    }
    try {
      if (auth) {
        await sendPasswordResetEmail(auth, email.trim());
        showToast('Password reset email sent.');
      }
    } catch (e) {
      setErr('Unable to send reset email.');
    }
  };

  return (
    <div className="min-h-screen bg-[#0e0f15] text-white flex items-center justify-center px-4 pt-20 pb-16">
      <LuxuryFrame className="max-w-md w-full" innerClassName="p-8 space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-[#7c56e8]/20 border border-[#7c56e8]/40 text-[#9278F0] flex items-center justify-center mx-auto">
            <Lock className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold">Executive Admin Login</h1>
          <p className="text-xs text-[#A7A9B4]">Authorized administrator access only. Public registration is disabled.</p>
        </div>

        {err && (
          <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs">{err}</div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs text-[#A7A9B4] mb-1">Admin Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@omarfarukbhuiya.com"
              className="w-full px-4 py-3 rounded-xl bg-[#0e0f15] border border-white/10 text-sm text-white focus:outline-none focus:border-[#7c56e8]"
            />
          </div>
          <div>
            <label className="block text-xs text-[#A7A9B4] mb-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-xl bg-[#0e0f15] border border-white/10 text-sm text-white focus:outline-none focus:border-[#7c56e8]"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-[#7c56e8] hover:bg-[#8d6bf0] text-white font-semibold text-sm transition"
          >
            {loading ? 'Verifying...' : 'Sign In to Dashboard'}
          </button>
        </form>

        <div className="flex items-center justify-between text-xs text-[#A7A9B4] pt-2 border-t border-white/10">
          <button type="button" onClick={handleReset} className="hover:text-white">Reset Password</button>
          <button type="button" onClick={() => navigate('/')} className="hover:text-[#D7BD91]">Return to Website</button>
        </div>

        <div className="p-3.5 rounded-xl bg-[#0e0f15] border border-[#D7BD91]/20 text-[11px] text-[#A7A9B4] space-y-2">
          <div>Owner Quick Access (Live CMS Preview):</div>
          <button
            type="button"
            onClick={() => onAdminSuccess('owner@omarfarukbhuiya.com')}
            className="w-full py-2 rounded-lg bg-[#D7BD91]/15 text-[#D7BD91] hover:bg-[#D7BD91]/25 font-semibold transition"
          >
            Open Admin Dashboard
          </button>
        </div>
      </LuxuryFrame>
    </div>
  );
}

const aInput = 'w-full px-3.5 py-2.5 rounded-xl bg-[#0e0f15] border border-white/10 text-sm text-white focus:outline-none focus:border-[#7c56e8]';
const aLabel = 'block text-xs text-[#A7A9B4] mb-1';
function AField({ label, value, onChange, placeholder = '' }) {
  return (<div><label className={aLabel}>{label}</label><input value={value ?? ''} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} className={aInput} /></div>);
}
function AArea({ label, value, onChange, rows = 3 }) {
  return (<div><label className={aLabel}>{label}</label><textarea rows={rows} value={value ?? ''} onChange={(e) => onChange(e.target.value)} className={aInput} /></div>);
}
function AImage({ label, value, onChange, media, notify }) {
  const [pick, setPick] = useState(false);
  const handle = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try { onChange(await compressImageFile(file)); notify && notify('ছবি compress করে বসানো হয়েছে — Save করুন'); }
    catch (err) { notify && notify('ছবি বেশি বড়, ছোট ছবি দিন'); }
    e.target.value = '';
  };
  return (
    <div>
      <label className={aLabel}>{label}</label>
      <div className="flex gap-3 items-start">
        {value ? <img src={value} alt="" className="w-16 h-16 rounded-xl object-cover border border-white/10 shrink-0" /> : <div className="w-16 h-16 rounded-xl bg-[#0e0f15] border border-white/10 shrink-0 flex items-center justify-center text-[10px] text-[#A7A9B4]">No image</div>}
        <div className="flex-1 space-y-2">
          <input value={value && !value.startsWith('data:') ? value : ''} placeholder="Image URL (https://...) অথবা upload করুন" onChange={(e) => onChange(e.target.value)} className={aInput} />
          <div className="flex flex-wrap gap-2">
            <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#D7BD91]/15 text-[#D7BD91] border border-[#D7BD91]/30 text-xs font-semibold cursor-pointer">
              <Upload className="w-3.5 h-3.5" /> Upload (auto-compress)
              <input type="file" accept="image/*" onChange={handle} className="hidden" />
            </label>
            {media && media.length > 0 && (
              <button type="button" onClick={() => setPick(!pick)} className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-semibold">Media Library থেকে নিন</button>
            )}
            {value && <button type="button" onClick={() => onChange('')} className="px-3 py-1.5 rounded-lg bg-red-500/15 text-red-300 text-xs font-semibold">Remove</button>}
          </div>
          {pick && media && (
            <div className="grid grid-cols-4 gap-2">
              {media.map((m) => (
                <button key={m.id} type="button" onClick={() => { onChange(m.dataUrl); setPick(false); }} className="rounded-lg overflow-hidden border border-white/10 hover:border-[#D7BD91]">
                  <img src={m.dataUrl} alt={m.name} className="w-full h-14 object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
// Generic list editor: fields = [{key,label,type:'text'|'area'|'icon'|'image'|'check'}]
function AList({ title, items, onChange, fields, newItem, media, notify, titleKey }) {
  const move = (i, d) => {
    const next = [...items]; const j = i + d;
    if (j < 0 || j >= next.length) return;
    [next[i], next[j]] = [next[j], next[i]]; onChange(next);
  };
  const set = (i, key, val) => onChange(items.map((it, x) => (x === i ? { ...it, [key]: val } : it)));
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-bold">{title} ({items.length})</h4>
        <button type="button" onClick={() => onChange([...items, { ...newItem, id: 'x_' + Date.now() }])} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#7c56e8] text-xs font-semibold"><Plus className="w-3.5 h-3.5" /> Add / যোগ করুন</button>
      </div>
      {items.map((it, i) => (
        <details key={it.id || i} className="rounded-xl bg-[#0e0f15] border border-white/[0.08] p-3">
          <summary className="cursor-pointer text-sm font-semibold flex items-center justify-between gap-2">
            <span className="truncate">{i + 1}. {it[titleKey] || it.title || it.bn || it.name || it.q || it.label || '(untitled)'}</span>
          </summary>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
            {fields.map((f) => (
              <div key={f.key} className={f.type === 'area' || f.type === 'image' ? 'sm:col-span-2' : ''}>
                {f.type === 'area' ? <AArea label={f.label} rows={f.rows || 3} value={it[f.key]} onChange={(v) => set(i, f.key, v)} />
                  : f.type === 'image' ? <AImage label={f.label} value={it[f.key]} media={media} notify={notify} onChange={(v) => set(i, f.key, v)} />
                  : f.type === 'icon' ? (
                    <div><label className={aLabel}>{f.label}</label>
                      <select value={it[f.key] || 'Sparkles'} onChange={(e) => set(i, f.key, e.target.value)} className={aInput}>
                        {Object.keys(ICON_MAP).map((k) => <option key={k} value={k}>{k}</option>)}
                      </select></div>
                  ) : f.type === 'check' ? (
                    <label className="flex items-center gap-2 text-xs text-[#A7A9B4] pt-5">
                      <input type="checkbox" checked={it[f.key] !== false} onChange={(e) => set(i, f.key, e.target.checked)} className="w-4 h-4 accent-[#7c56e8]" /> {f.label}
                    </label>
                  ) : <AField label={f.label} value={it[f.key]} onChange={(v) => set(i, f.key, v)} />}
              </div>
            ))}
          </div>
          <div className="flex gap-2 mt-3">
            <button type="button" onClick={() => move(i, -1)} className="px-2.5 py-1 rounded-lg bg-white/5 text-xs">↑ Up</button>
            <button type="button" onClick={() => move(i, 1)} className="px-2.5 py-1 rounded-lg bg-white/5 text-xs">↓ Down</button>
            <button type="button" onClick={() => { if (window.confirm('Delete this item? / মুছে ফেলবেন?')) onChange(items.filter((_, x) => x !== i)); }} className="px-2.5 py-1 rounded-lg bg-red-500/15 text-red-300 text-xs inline-flex items-center gap-1"><Trash2 className="w-3 h-3" /> Delete</button>
          </div>
        </details>
      ))}
    </div>
  );
}
function ASaveBar({ dirty, onSave, label = 'Save / সংরক্ষণ করুন' }) {
  return (
    <div className="flex items-center gap-3 pt-2">
      <button type="button" onClick={onSave} className="px-6 py-3 rounded-xl bg-[#7c56e8] hover:bg-[#8d6bf0] text-sm font-semibold">{label}</button>
      {dirty && <span className="text-xs text-amber-300 font-semibold">● Unsaved changes / সেভ করা হয়নি</span>}
    </div>
  );
}
const TEXT_GROUPS: [string, string[]][] = [
  ['Navigation / মেনু', ['navHome', 'navAbout', 'navGuide', 'navMeeting', 'navContact', 'navBookMeeting', 'navWhatsapp', 'navRegistration']],
  ['Home Sections / হোম সেকশন', ['introEyebrow', 'introBody2', 'introCta1', 'introCta2', 'rolesEyebrow', 'rolesHeading', 'capsEyebrow', 'capsHeading', 'whyEyebrow', 'whyHeading', 'whySub', 'guideEyebrow', 'guideHeading', 'guideBody', 'guideCta', 'consultEyebrow', 'consultHeading', 'consultBody', 'consultCta1', 'consultCta2', 'consultCta3', 'regEyebrow', 'regHeading', 'regBody', 'regCta1', 'regCta2', 'sponsorLabel', 'sponsorCopy', 'sponsorNote', 'sponsorCta', 'contactEyebrow', 'contactHeading', 'contactBody', 'contactSubmit']],
  ['About Page / পরিচিতি পেজ', ['aboutEyebrow', 'aboutHeading', 'aboutBody2', 'philosophyEyebrow', 'philosophyHeading', 'aboutCapsEyebrow', 'aboutCapsHeading', 'methodEyebrow', 'methodHeading', 'methodNote', 'faqEyebrow', 'faqHeading', 'aboutCtaHeading']],
  ['DXN Guide & Meeting / গাইড ও মিটিং', ['guidePageEyebrow', 'guideReadTime', 'guidePageHeading', 'tocTitle', 'meetingEyebrow', 'meetingHeading']],
  ['Footer & Policy / ফুটার ও নীতিমালা', ['footerQuote', 'footerNavHeading', 'footerContactHeading', 'footerCopyright', 'privacyTitle', 'privacyBody', 'termsTitle', 'termsBody']]
];

function AdminDashboardPage({
  profile, setProfileData, capabilities, saveCapabilities,
  chapters, saveChapters, products, saveProducts,
  meetings, updateMeetingStatus, meetingSettings, saveMeetingSettings,
  messages, updateMessageStatus, deleteMessage,
  activityLogs, onLogout, navigate,
  site, saveSite, media, saveMedia, resetAllContent, importAllContent, exportData
}) {
  const [tab, setTab] = useState('overview');
  const [notice, setNotice] = useState('');
  const notify = (m) => { setNotice(m); setTimeout(() => setNotice(''), 4000); };
  const [profileForm, setProfileForm] = useState(profile);
  const [siteForm, setSiteForm] = useState(site);
  const [capsForm, setCapsForm] = useState(capabilities);
  const [chForm, setChForm] = useState(chapters);
  const [prodForm, setProdForm] = useState(products);
  const [meetForm, setMeetForm] = useState(meetingSettings);
  const [msgSearch, setMsgSearch] = useState('');
  const [blockedInput, setBlockedInput] = useState('');
  useEffect(() => { setProfileForm(profile); }, [profile]);
  useEffect(() => { setSiteForm(site); }, [site]);
  useEffect(() => { setCapsForm(capabilities); }, [capabilities]);
  useEffect(() => { setChForm(chapters); }, [chapters]);
  useEffect(() => { setProdForm(products); }, [products]);
  useEffect(() => { setMeetForm(meetingSettings); }, [meetingSettings]);
  const dirty = (a, b) => JSON.stringify(a) !== JSON.stringify(b);
  const anyDirty = dirty(profileForm, profile) || dirty(siteForm, site) || dirty(capsForm, capabilities) || dirty(chForm, chapters) || dirty(prodForm, products) || dirty(meetForm, meetingSettings);
  const setText = (k, v) => setSiteForm((p) => ({ ...p, texts: { ...p.texts, [k]: v } }));
  const setSiteKey = (k, v) => setSiteForm((p) => ({ ...p, [k]: v }));
  const filteredMessages = messages.filter((m) => m.name?.toLowerCase().includes(msgSearch.toLowerCase()) || m.message?.toLowerCase().includes(msgSearch.toLowerCase()));
  const dayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const tabs = [
    { id: 'overview', label: 'Overview / ড্যাশবোর্ড', icon: LayoutDashboard },
    { id: 'profile', label: 'Profile / প্রোফাইল', icon: User },
    { id: 'hero', label: 'Hero / হিরো সেকশন', icon: Sparkles },
    { id: 'sections', label: 'Sections & Texts / সব লেখা', icon: FileText },
    { id: 'capabilities', label: 'Capabilities / দক্ষতা', icon: Layers },
    { id: 'products', label: 'Products / পণ্য', icon: Package },
    { id: 'chapters', label: 'DXN Guide / গাইড অধ্যায়', icon: BookOpen },
    { id: 'faq', label: 'FAQ / প্রশ্নোত্তর', icon: MessageCircle },
    { id: 'meetings', label: `Meetings / মিটিং (${meetings.filter((m) => m.status === 'Pending').length})`, icon: Calendar },
    { id: 'messages', label: `Messages / বার্তা (${messages.filter((m) => !m.read).length})`, icon: Mail },
    { id: 'media', label: 'Media / ছবি', icon: Upload },
    { id: 'seo', label: 'SEO & Theme / থিম', icon: Globe },
    { id: 'settings', label: 'Settings / সেটিংস', icon: Sliders }
  ];
  const exportJson = () => {
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'omarfaruk-website-backup.json'; a.click();
    URL.revokeObjectURL(a.href);
  };
  const importJson = async (e) => {
    const file = e.target.files?.[0]; if (!file) return;
    try { const data = JSON.parse(await file.text()); await importAllContent(data); notify('Import complete!'); }
    catch (err) { notify('Import failed: invalid JSON file'); }
    e.target.value = '';
  };
  const uploadMedia = async (e) => {
    const files = Array.from(e.target.files || []) as File[];
    const added = [];
    for (const f of files) {
      try { added.push({ id: 'm_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6), name: f.name, dataUrl: await compressImageFile(f), createdAt: Date.now() }); }
      catch (err) { notify(f.name + ' বেশি বড়, বাদ দেওয়া হয়েছে'); }
    }
    if (added.length) await saveMedia([...added, ...media]);
    e.target.value = '';
  };
  const mediaKB = Math.round(media.reduce((a, m) => a + (m.dataUrl?.length || 0) * 0.75, 0) / 1024);

  return (
    <div className="min-h-screen bg-[#0e0f15] text-white pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 py-6 border-b border-white/[0.08]">
          <div>
            <EyebrowPill>WORDPRESS-LIKE CMS • FIREBASE</EyebrowPill>
            <h1 className="text-2xl font-bold mt-2">Admin Dashboard {anyDirty && <span className="text-xs text-amber-300 align-middle">● Unsaved changes</span>}</h1>
          </div>
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => navigate('/')} className="px-4 py-2 rounded-xl bg-[#161822] border border-white/10 hover:border-[#D7BD91]/40 text-xs font-semibold">View Public Site</button>
            <button type="button" onClick={onLogout} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-500/15 text-red-300 hover:bg-red-500/25 text-xs font-semibold"><LogOut className="w-3.5 h-3.5" /> Logout</button>
          </div>
        </div>
        {notice && <div className="mt-4 px-4 py-3 rounded-xl bg-[#161822] border border-[#D7BD91]/40 text-sm">{notice}</div>}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8">
          <aside className="lg:col-span-3 space-y-1.5">
            {tabs.map((t) => {
              const Icon = t.icon;
              return (
                <button key={t.id} type="button" onClick={() => setTab(t.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition text-left ${tab === t.id ? 'bg-[#7c56e8] text-white' : 'bg-[#161822] text-[#A7A9B4] hover:text-white border border-white/[0.06]'}`}>
                  <Icon className="w-4 h-4 shrink-0" /> {t.label}
                </button>
              );
            })}
          </aside>
          <main className="lg:col-span-9 space-y-6">
            {tab === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {[['Pending Meetings', meetings.filter((m) => m.status === 'Pending').length, 'text-[#D7BD91]'],
                    ['Confirmed Meetings', meetings.filter((m) => m.status === 'Confirmed').length, 'text-[#9278F0]'],
                    ['Unread Inquiries', messages.filter((m) => !m.read).length, 'text-white'],
                    ['Published Products', products.filter((p) => p.published !== false).length, 'text-white']].map(([lbl, val, cls]) => (
                    <LuxuryFrame key={lbl} innerClassName="p-5"><div className="text-xs text-[#A7A9B4]">{lbl}</div><div className={`text-3xl font-bold mt-1 ${cls}`}>{val}</div></LuxuryFrame>
                  ))}
                </div>
                <LuxuryFrame innerClassName="p-6">
                  <h3 className="text-base font-bold mb-2">কীভাবে কাজ করবেন / How to use</h3>
                  <p className="text-sm text-[#A7A9B4] leading-relaxed">বাম পাশের মেনু থেকে যেকোনো অংশ বেছে নিন, লেখা/ছবি বদলান, তারপর <strong className="text-white">Save</strong> বাটনে ক্লিক করুন — website-এ সাথে সাথে update হবে। Profile, Hero, সব Section-এর লেখা, Products, FAQ, ছবি, রঙ — সবকিছু এখান থেকে বদলানো যায়।</p>
                </LuxuryFrame>
                <LuxuryFrame innerClassName="p-6">
                  <h3 className="text-base font-bold mb-4">Recent Activity Logs</h3>
                  {activityLogs.length === 0 ? <p className="text-xs text-[#A7A9B4]">No recent activity recorded yet.</p> : (
                    <ul className="space-y-2.5 text-xs text-[#A7A9B4]">
                      {activityLogs.slice(0, 8).map((log) => (
                        <li key={log.id} className="flex justify-between border-b border-white/[0.06] pb-2"><span className="text-white">{log.action}</span><span>{log.time}</span></li>
                      ))}
                    </ul>
                  )}
                </LuxuryFrame>
              </div>
            )}

            {tab === 'profile' && (
              <LuxuryFrame innerClassName="p-6 space-y-5">
                <h3 className="text-base font-bold">Profile / প্রোফাইল ও যোগাযোগ</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <AField label="Full Name / নাম" value={profileForm.fullName} onChange={(v) => setProfileForm({ ...profileForm, fullName: v })} />
                  <AField label="Primary Title / পদবি" value={profileForm.primaryTitle} onChange={(v) => setProfileForm({ ...profileForm, primaryTitle: v })} />
                  <AField label="Portrait Subtitle / ছবির নিচের লেখা" value={profileForm.portraitSubtitle} onChange={(v) => setProfileForm({ ...profileForm, portraitSubtitle: v })} />
                  <AField label="Monogram (ছবি না থাকলে)" value={profileForm.monogram} onChange={(v) => setProfileForm({ ...profileForm, monogram: v })} />
                  <div className="sm:col-span-2"><AImage label="Portrait Photo / প্রধান ছবি" value={profileForm.portraitUrl} media={media} notify={notify} onChange={(v) => setProfileForm({ ...profileForm, portraitUrl: v })} /></div>
                  <AField label="Phone / ফোন" value={profileForm.phone} onChange={(v) => setProfileForm({ ...profileForm, phone: v, phoneHref: 'tel:' + v.replace(/[^+0-9]/g, '') })} />
                  <AField label="Email / ইমেইল" value={profileForm.email} onChange={(v) => setProfileForm({ ...profileForm, email: v })} />
                  <AField label="WhatsApp Link" value={profileForm.whatsappUrl} onChange={(v) => setProfileForm({ ...profileForm, whatsappUrl: v })} />
                  <AField label="Facebook Link" value={profileForm.facebookUrl} onChange={(v) => setProfileForm({ ...profileForm, facebookUrl: v })} />
                  <AField label="Messenger Link" value={profileForm.messengerUrl} onChange={(v) => setProfileForm({ ...profileForm, messengerUrl: v })} />
                  <AField label="Location / এলাকা" value={profileForm.location} onChange={(v) => setProfileForm({ ...profileForm, location: v })} />
                  <AField label="Address / ঠিকানা" value={profileForm.address} onChange={(v) => setProfileForm({ ...profileForm, address: v })} />
                  <AField label="Sponsor Code" value={profileForm.sponsorCode} onChange={(v) => setProfileForm({ ...profileForm, sponsorCode: v })} />
                  <div className="sm:col-span-2"><AField label="DXN Registration Link" value={profileForm.registrationUrl} onChange={(v) => setProfileForm({ ...profileForm, registrationUrl: v })} /></div>
                  <div className="sm:col-span-2"><AArea label="Biography / জীবনী (Bengali)" rows={4} value={profileForm.bioBn} onChange={(v) => setProfileForm({ ...profileForm, bioBn: v })} /></div>
                  <div className="sm:col-span-2"><AArea label="Intro Headline / পরিচিতি শিরোনাম" rows={2} value={profileForm.introHeadlineBn} onChange={(v) => setProfileForm({ ...profileForm, introHeadlineBn: v })} /></div>
                </div>
                <ASaveBar dirty={dirty(profileForm, profile)} onSave={() => setProfileData(profileForm)} />
              </LuxuryFrame>
            )}

            {tab === 'hero' && (
              <LuxuryFrame innerClassName="p-6 space-y-5">
                <h3 className="text-base font-bold">Hero Section / হিরো সেকশন</h3>
                <AArea label="Hero Headline / প্রধান শিরোনাম" rows={2} value={profileForm.heroHeadlineBn} onChange={(v) => setProfileForm({ ...profileForm, heroHeadlineBn: v })} />
                <AArea label="Hero Subheading / উপ-শিরোনাম" rows={3} value={profileForm.heroSubheadingBn} onChange={(v) => setProfileForm({ ...profileForm, heroSubheadingBn: v })} />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {['heroCtaRegister', 'heroCtaMeeting', 'heroCtaWhatsapp', 'heroCtaAbout'].map((k) => (
                    <AField key={k} label={'Button: ' + k} value={siteForm.texts[k]} onChange={(v) => setText(k, v)} />
                  ))}
                </div>
                <AList title="Hero Badges / Stats (ঐচ্ছিক)" items={siteForm.heroBadges || []} onChange={(v) => setSiteKey('heroBadges', v)}
                  fields={[{ key: 'value', label: 'Value (যেমন 100+)' }, { key: 'label', label: 'Label (যেমন Team Members)' }]}
                  newItem={{ value: '', label: '' }} titleKey="label" media={media} notify={notify} />
                <ASaveBar dirty={dirty(profileForm, profile) || dirty(siteForm, site)} onSave={async () => { await setProfileData(profileForm); await saveSite(siteForm); }} />
              </LuxuryFrame>
            )}

            {tab === 'sections' && (
              <div className="space-y-6">
                <LuxuryFrame innerClassName="p-6 space-y-6">
                  <h3 className="text-base font-bold">All Section Texts / সব সেকশনের লেখা</h3>
                  {TEXT_GROUPS.map(([group, keys]) => (
                    <div key={group} className="space-y-3">
                      <h4 className="text-sm font-bold text-[#D7BD91]">{group}</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {keys.map((k) => (
                          <div key={k} className={(siteForm.texts[k] || '').length > 90 ? 'sm:col-span-2' : ''}>
                            {(siteForm.texts[k] || '').length > 90
                              ? <AArea label={k} rows={3} value={siteForm.texts[k]} onChange={(v) => setText(k, v)} />
                              : <AField label={k} value={siteForm.texts[k]} onChange={(v) => setText(k, v)} />}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                  <ASaveBar dirty={dirty(siteForm, site)} onSave={() => saveSite(siteForm)} />
                </LuxuryFrame>
                <LuxuryFrame innerClassName="p-6 space-y-6">
                  <AList title="Professional Identities / পেশাদার পরিচয় কার্ড" items={siteForm.identities} onChange={(v) => setSiteKey('identities', v)}
                    fields={[{ key: 'bn', label: 'Title (Bangla)' }, { key: 'en', label: 'Title (English)' }, { key: 'iconName', label: 'Icon', type: 'icon' }, { key: 'desc', label: 'Description', type: 'area' }]}
                    newItem={{ bn: '', en: '', iconName: 'Award', desc: '' }} titleKey="bn" media={media} notify={notify} />
                  <AList title="Why Connect Cards / কেন যুক্ত হবেন কার্ড" items={siteForm.whyConnect} onChange={(v) => setSiteKey('whyConnect', v)}
                    fields={[{ key: 'title', label: 'Title (Bangla)' }, { key: 'en', label: 'Title (English)' }, { key: 'iconName', label: 'Icon', type: 'icon' }, { key: 'desc', label: 'Description', type: 'area' }]}
                    newItem={{ title: '', en: '', iconName: 'Sparkles', desc: '' }} titleKey="title" media={media} notify={notify} />
                  <AList title="Registration Steps / রেজিস্ট্রেশন ধাপ" items={siteForm.conversionSteps} onChange={(v) => setSiteKey('conversionSteps', v)}
                    fields={[{ key: 'num', label: 'Number' }, { key: 'label', label: 'Label' }]}
                    newItem={{ num: '07', label: '' }} titleKey="label" media={media} notify={notify} />
                  <AList title="Leadership Philosophy / নেতৃত্ব দর্শন" items={siteForm.philosophy} onChange={(v) => setSiteKey('philosophy', v)}
                    fields={[{ key: 'num', label: 'Number' }, { key: 'bn', label: 'Title (Bangla)' }, { key: 'en', label: 'Title (English)' }, { key: 'desc', label: 'Description', type: 'area' }]}
                    newItem={{ num: '09', bn: '', en: '', desc: '' }} titleKey="bn" media={media} notify={notify} />
                  <AList title="Team Methodology / টিম ধাপসমূহ" items={siteForm.methodology} onChange={(v) => setSiteKey('methodology', v)}
                    fields={[{ key: 'step', label: 'Step' }, { key: 'bn', label: 'Title (Bangla)' }, { key: 'en', label: 'Title (English)' }, { key: 'desc', label: 'Description', type: 'area' }]}
                    newItem={{ step: '09', bn: '', en: '', desc: '' }} titleKey="bn" media={media} notify={notify} />
                  <div>
                    <label className={aLabel}>Contact Form Topics / যোগাযোগ ফর্মের বিষয় (প্রতি লাইনে একটি)</label>
                    <textarea rows={5} value={(siteForm.contactTopics || []).join('\n')} onChange={(e) => setSiteKey('contactTopics', e.target.value.split('\n').filter(Boolean))} className={aInput} />
                  </div>
                  <ASaveBar dirty={dirty(siteForm, site)} onSave={() => saveSite(siteForm)} />
                </LuxuryFrame>
              </div>
            )}

            {tab === 'capabilities' && (
              <LuxuryFrame innerClassName="p-6 space-y-4">
                <AList title="Capabilities / দক্ষতা" items={capsForm} onChange={setCapsForm}
                  fields={[{ key: 'num', label: 'Number' }, { key: 'bn', label: 'Title (Bangla)' }, { key: 'en', label: 'Title (English)' }, { key: 'category', label: 'Category' }, { key: 'desc', label: 'Description', type: 'area' }]}
                  newItem={{ num: '', bn: '', en: '', category: 'Leadership', desc: '' }} titleKey="bn" media={media} notify={notify} />
                <ASaveBar dirty={dirty(capsForm, capabilities)} onSave={() => saveCapabilities(capsForm)} />
              </LuxuryFrame>
            )}

            {tab === 'products' && (
              <LuxuryFrame innerClassName="p-6 space-y-4">
                <AList title="Products / পণ্য" items={prodForm} onChange={setProdForm}
                  fields={[{ key: 'name', label: 'Product Name' }, { key: 'category', label: 'Category' }, { key: 'price', label: 'Price / দাম (ঐচ্ছিক)' }, { key: 'imageUrl', label: 'Product Image / ছবি', type: 'image' }, { key: 'description', label: 'Description', type: 'area' }, { key: 'ingredients', label: 'Ingredients / উপাদান', type: 'area', rows: 2 }, { key: 'usage', label: 'Usage / ব্যবহারবিধি', type: 'area', rows: 2 }, { key: 'sourceUrl', label: 'Official Source Link' }, { key: 'published', label: 'Published / প্রকাশিত', type: 'check' }]}
                  newItem={{ name: '', category: 'Coffee Products', price: '', imageUrl: '', description: '', ingredients: '', usage: '', sourceUrl: 'https://www.dxn2u.com/product/', published: true }}
                  titleKey="name" media={media} notify={notify} />
                <ASaveBar dirty={dirty(prodForm, products)} onSave={() => saveProducts(prodForm)} />
              </LuxuryFrame>
            )}

            {tab === 'chapters' && (
              <LuxuryFrame innerClassName="p-6 space-y-4">
                <AList title="DXN Guide Chapters / গাইড অধ্যায়" items={chForm} onChange={setChForm}
                  fields={[{ key: 'number', label: 'Chapter Number' }, { key: 'title', label: 'Title (Bangla)' }, { key: 'enTitle', label: 'Title (English)' }, { key: 'content', label: 'Content / মূল লেখা', type: 'area', rows: 10 }, { key: 'published', label: 'Published / প্রকাশিত', type: 'check' }]}
                  newItem={{ number: '১২', title: '', enTitle: '', content: '', published: true }}
                  titleKey="title" media={media} notify={notify} />
                <ASaveBar dirty={dirty(chForm, chapters)} onSave={() => saveChapters(chForm, true)} label="Publish / প্রকাশ করুন" />
              </LuxuryFrame>
            )}

            {tab === 'faq' && (
              <LuxuryFrame innerClassName="p-6 space-y-4">
                <AList title="FAQ / প্রশ্নোত্তর" items={siteForm.faqs} onChange={(v) => setSiteKey('faqs', v)}
                  fields={[{ key: 'q', label: 'Question / প্রশ্ন', type: 'area', rows: 2 }, { key: 'a', label: 'Answer / উত্তর', type: 'area', rows: 4 }]}
                  newItem={{ q: '', a: '' }} titleKey="q" media={media} notify={notify} />
                <ASaveBar dirty={dirty(siteForm, site)} onSave={() => saveSite(siteForm)} />
              </LuxuryFrame>
            )}

            {tab === 'meetings' && (
              <div className="space-y-6">
                <LuxuryFrame innerClassName="p-6 space-y-4">
                  <h3 className="text-base font-bold">Meeting Bookings ({meetings.length})</h3>
                  {meetings.length === 0 ? <p className="text-xs text-[#A7A9B4]">No meeting bookings yet.</p> : (
                    <div className="space-y-3">
                      {meetings.map((m) => (
                        <div key={m.id} className="rounded-xl bg-[#0e0f15] border border-white/[0.08] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2"><span className="font-mono text-xs text-[#D7BD91]">{m.reference}</span><span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-[#7c56e8]/20 text-[#9278F0]">{m.status}</span></div>
                            <div className="font-semibold text-sm">{m.fullName} • {m.phone}</div>
                            <div className="text-xs text-[#A7A9B4]">{m.date} at {m.time} • {m.mode} • {m.purpose}</div>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {['Confirmed', 'Rescheduled', 'Completed', 'Cancelled'].map((st) => (
                              <button key={st} type="button" onClick={() => updateMeetingStatus(m.id, st)} className="px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-semibold">{st}</button>
                            ))}
                            <a href={`https://wa.me/${(m.phone || '').replace(/[^0-9]/g, '')}`} target="_blank" rel="noopener noreferrer" className="px-2.5 py-1.5 rounded-lg bg-[#D7BD91]/15 text-[#D7BD91] text-xs font-semibold">WhatsApp</a>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </LuxuryFrame>
                <LuxuryFrame innerClassName="p-6 space-y-5">
                  <h3 className="text-base font-bold">Availability Settings / মিটিং সেটিংস</h3>
                  <div>
                    <div className="text-xs text-[#A7A9B4] mb-2">Available Weekdays</div>
                    <div className="flex flex-wrap gap-2">
                      {dayLabels.map((lbl, idx) => {
                        const active = meetForm.availableDays.includes(idx);
                        return (
                          <button key={lbl} type="button" onClick={() => setMeetForm({ ...meetForm, availableDays: active ? meetForm.availableDays.filter((d) => d !== idx) : [...meetForm.availableDays, idx] })}
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${active ? 'bg-[#7c56e8] text-white' : 'bg-[#0e0f15] text-[#A7A9B4] border border-white/10'}`}>{lbl}</button>
                        );
                      })}
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div><label className={aLabel}>Time Slots (প্রতি লাইনে একটি)</label>
                      <textarea rows={6} value={(meetForm.timeSlots || []).join('\n')} onChange={(e) => setMeetForm({ ...meetForm, timeSlots: e.target.value.split('\n').filter(Boolean) })} className={aInput} /></div>
                    <div><label className={aLabel}>Meeting Modes (প্রতি লাইনে একটি)</label>
                      <textarea rows={6} value={(meetForm.modes || []).join('\n')} onChange={(e) => setMeetForm({ ...meetForm, modes: e.target.value.split('\n').filter(Boolean) })} className={aInput} /></div>
                    <AField label="Duration (minutes)" value={String(meetForm.durationMinutes ?? 30)} onChange={(v) => setMeetForm({ ...meetForm, durationMinutes: parseInt(v) || 30 })} />
                  </div>
                  <div className="flex gap-2">
                    <input type="date" value={blockedInput} onChange={(e) => setBlockedInput(e.target.value)} className="px-3 py-2 rounded-xl bg-[#0e0f15] border border-white/10 text-xs text-white" />
                    <button type="button" onClick={() => { if (!blockedInput) return; setMeetForm({ ...meetForm, blockedDates: Array.from(new Set([...(meetForm.blockedDates || []), blockedInput])) }); setBlockedInput(''); }} className="px-4 py-2 rounded-xl bg-[#7c56e8] text-xs font-semibold">Block Date</button>
                  </div>
                  {(meetForm.blockedDates || []).length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {meetForm.blockedDates.map((d) => (
                        <span key={d} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-red-500/15 text-red-300 text-xs">{d}
                          <button type="button" onClick={() => setMeetForm({ ...meetForm, blockedDates: meetForm.blockedDates.filter((x) => x !== d) })}><X className="w-3 h-3" /></button>
                        </span>
                      ))}
                    </div>
                  )}
                  <AList title="Meeting Types / মিটিংয়ের ধরন" items={siteForm.meetingTypes} onChange={(v) => setSiteKey('meetingTypes', v)}
                    fields={[{ key: 'bn', label: 'Title (Bangla)' }, { key: 'en', label: 'Title (English)' }]}
                    newItem={{ bn: '', en: '' }} titleKey="bn" media={media} notify={notify} />
                  <ASaveBar dirty={dirty(meetForm, meetingSettings) || dirty(siteForm, site)} onSave={async () => { await saveMeetingSettings(meetForm); await saveSite(siteForm); }} />
                </LuxuryFrame>
              </div>
            )}

            {tab === 'messages' && (
              <LuxuryFrame innerClassName="p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-base font-bold">Visitor Inquiries ({messages.length})</h3>
                  <input type="text" value={msgSearch} onChange={(e) => setMsgSearch(e.target.value)} placeholder="Search inquiries..." className="px-3.5 py-2 rounded-xl bg-[#0e0f15] border border-white/10 text-xs text-white" />
                </div>
                {filteredMessages.length === 0 ? <p className="text-xs text-[#A7A9B4]">No inquiries found.</p> : (
                  <div className="space-y-3">
                    {filteredMessages.map((msg) => (
                      <div key={msg.id} className={`rounded-xl p-4 border ${msg.read ? 'bg-[#0e0f15]/60 border-white/5' : 'bg-[#0e0f15] border-[#7c56e8]/40'}`}>
                        <div className="flex justify-between items-start gap-3">
                          <div>
                            <div className="font-semibold text-sm">{msg.name} • {msg.phone}</div>
                            <div className="text-xs text-[#D7BD91]">{msg.topic}</div>
                            <p className="text-xs text-[#A7A9B4] mt-2 leading-relaxed">{msg.message}</p>
                          </div>
                          <div className="flex gap-2">
                            {!msg.read && <button type="button" onClick={() => updateMessageStatus(msg.id, true)} className="px-3 py-1 rounded-lg bg-[#7c56e8]/20 text-[#9278F0] text-xs">Mark Read</button>}
                            <button type="button" onClick={() => deleteMessage(msg.id)} className="p-1.5 rounded-lg bg-red-500/15 text-red-300"><Trash2 className="w-3.5 h-3.5" /></button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </LuxuryFrame>
            )}

            {tab === 'media' && (
              <LuxuryFrame innerClassName="p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-base font-bold">Media Library / ছবির লাইব্রেরি ({media.length})</h3>
                  <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#7c56e8] text-xs font-semibold cursor-pointer">
                    <Upload className="w-4 h-4" /> Upload Images
                    <input type="file" accept="image/*" multiple onChange={uploadMedia} className="hidden" />
                  </label>
                </div>
                <p className="text-xs text-[#A7A9B4]">ছবি auto-compress হয়ে database-এ save হয় (প্রতিটি সর্বোচ্চ ~700KB)। মোট ব্যবহার: {mediaKB}KB / ~900KB। Profile/Product ছবির জায়গায় "Media Library থেকে নিন" দিয়ে এখানকার ছবি ব্যবহার করা যায়।</p>
                {media.length === 0 ? <p className="text-xs text-[#A7A9B4]">কোনো ছবি নেই — Upload করুন।</p> : (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {media.map((m) => (
                      <div key={m.id} className="rounded-xl overflow-hidden border border-white/10 bg-[#0e0f15]">
                        <img src={m.dataUrl} alt={m.name} className="w-full h-28 object-cover" />
                        <div className="p-2 flex items-center justify-between gap-2">
                          <span className="text-[10px] text-[#A7A9B4] truncate">{m.name}</span>
                          <button type="button" onClick={() => { if (window.confirm('Delete this image?')) saveMedia(media.filter((x) => x.id !== m.id)); }} className="p-1 rounded bg-red-500/15 text-red-300 shrink-0"><Trash2 className="w-3.5 h-3.5" /></button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </LuxuryFrame>
            )}

            {tab === 'seo' && (
              <LuxuryFrame innerClassName="p-6 space-y-5">
                <h3 className="text-base font-bold">SEO & Theme / SEO ও রঙ</h3>
                <AField label="SEO Page Title" value={profileForm.seoTitle} onChange={(v) => setProfileForm({ ...profileForm, seoTitle: v })} />
                <AArea label="Meta Description" rows={3} value={profileForm.seoDescription} onChange={(v) => setProfileForm({ ...profileForm, seoDescription: v })} />
                <AField label="Canonical URL" value={profileForm.canonicalUrl} onChange={(v) => setProfileForm({ ...profileForm, canonicalUrl: v })} />
                <div>
                  <label className={aLabel}>Accent Color / প্রধান রঙ (বাটন ও highlight)</label>
                  <div className="flex items-center gap-3">
                    <input type="color" value={siteForm.accentColor || '#7c56e8'} onChange={(e) => setSiteKey('accentColor', e.target.value)} className="w-14 h-11 rounded-xl bg-[#0e0f15] border border-white/10 cursor-pointer" />
                    <input value={siteForm.accentColor || ''} onChange={(e) => setSiteKey('accentColor', e.target.value)} className={aInput + ' max-w-[160px]'} />
                    <button type="button" onClick={() => setSiteKey('accentColor', '#7c56e8')} className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-xs font-semibold">Default Violet</button>
                  </div>
                </div>
                <ASaveBar dirty={dirty(profileForm, profile) || dirty(siteForm, site)} onSave={async () => { await setProfileData(profileForm); await saveSite(siteForm); }} />
              </LuxuryFrame>
            )}

            {tab === 'settings' && (
              <LuxuryFrame innerClassName="p-6 space-y-6">
                <h3 className="text-base font-bold">Settings / সেটিংস, Backup ও Reset</h3>
                <div className="space-y-2">
                  <h4 className="text-sm font-bold">Export Backup / ব্যাকআপ ডাউনলোড</h4>
                  <p className="text-xs text-[#A7A9B4]">সব content (profile, sections, products, FAQ, media) একটি JSON file-এ download হবে।</p>
                  <button type="button" onClick={exportJson} className="px-5 py-2.5 rounded-xl bg-[#7c56e8] text-sm font-semibold">Export JSON</button>
                </div>
                <div className="space-y-2">
                  <h4 className="text-sm font-bold">Import Backup / ব্যাকআপ ফিরিয়ে আনা</h4>
                  <p className="text-xs text-[#A7A9B4]">আগে export করা JSON file বেছে নিলে সেই content website-এ বসে যাবে।</p>
                  <label className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm font-semibold cursor-pointer">
                    <Upload className="w-4 h-4" /> Import JSON
                    <input type="file" accept="application/json" onChange={importJson} className="hidden" />
                  </label>
                </div>
                <div className="space-y-2 border-t border-red-500/20 pt-5">
                  <h4 className="text-sm font-bold text-red-300">Reset to Defaults / আগের অবস্থায় ফেরত</h4>
                  <p className="text-xs text-[#A7A9B4]">সব content মূল default অবস্থায় ফিরে যাবে। Messages ও Meetings মুছবে না।</p>
                  <button type="button" onClick={() => { if (window.confirm('সব content default-এ reset করবেন? এই কাজ ফেরানো যাবে না (Export করে রাখলে ফেরানো যাবে)।')) resetAllContent(); }} className="px-5 py-2.5 rounded-xl bg-red-500/20 text-red-300 text-sm font-semibold">Reset All Content</button>
                </div>
              </LuxuryFrame>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}


// ============================================================================
// 11. MAIN APPLICATION ROOT
// ============================================================================

// ----------------------------------------------------------------------------
// LOCAL PERSISTENCE FALLBACK (added for standalone hosting):
// When Firebase config is absent, admin edits/messages/meetings persist in
// this browser's localStorage so the admin panel still works. When Firebase
// is configured, Firestore remains the source of truth exactly as before.
// ----------------------------------------------------------------------------
const LS_PREFIX = 'ofb-site-';
const lsLoad = (key, fallback) => {
  try {
    const raw = localStorage.getItem(LS_PREFIX + key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) { return fallback; }
};
const lsSave = (key, value) => {
  try { localStorage.setItem(LS_PREFIX + key, JSON.stringify(value)); } catch (e) {}
};

export default function App() {
  const [route, setRoute] = useState(() => (typeof window !== 'undefined' && window.location.pathname !== '/' ? window.location.pathname : '/'));
  const [user, setUser] = useState(null);
  const [adminEmail, setAdminEmail] = useState(null);
  const [policyModal, setPolicyModal] = useState(null);
  const [toast, setToast] = useState('');
  const contactRef = useRef(null);

  const [profile, setProfile] = useState(() => (db ? DEFAULT_PROFILE : { ...DEFAULT_PROFILE, ...lsLoad('profile', {}) }));
  const [capabilities, setCapabilities] = useState(() => (db ? DEFAULT_CAPABILITIES : lsLoad('capabilities', DEFAULT_CAPABILITIES)));
  const [site, setSite] = useState(() => mergeSite(db ? null : lsLoad('site', null)));
  const [media, setMedia] = useState(() => (db ? [] : lsLoad('media', [])));
  const [chapters, setChapters] = useState(() => (db ? DEFAULT_DXN_CHAPTERS : lsLoad('chapters', DEFAULT_DXN_CHAPTERS)));
  const [products, setProducts] = useState(() => (db ? DEFAULT_PRODUCTS : lsLoad('products', DEFAULT_PRODUCTS)));
  const [meetings, setMeetings] = useState(() => (db ? [] : lsLoad('meetings', [])));
  const [meetingSettings, setMeetingSettings] = useState(() => (db ? DEFAULT_MEETING_SETTINGS : { ...DEFAULT_MEETING_SETTINGS, ...lsLoad('meetingSettings', {}) }));
  const [messages, setMessages] = useState(() => (db ? [] : lsLoad('messages', [])));
  const [activityLogs, setActivityLogs] = useState([]);


  // Persist admin/content state locally when Firebase is not configured
  useEffect(() => { if (!db) lsSave('profile', profile); }, [profile]);
  useEffect(() => { if (!db) lsSave('chapters', chapters); }, [chapters]);
  useEffect(() => { if (!db) lsSave('products', products); }, [products]);
  useEffect(() => { if (!db) lsSave('meetings', meetings); }, [meetings]);
  useEffect(() => { if (!db) lsSave('meetingSettings', meetingSettings); }, [meetingSettings]);
  useEffect(() => { if (!db) lsSave('messages', messages); }, [messages]);
  useEffect(() => { if (!db) lsSave('capabilities', capabilities); }, [capabilities]);
  useEffect(() => { if (!db) lsSave('site', site); }, [site]);
  useEffect(() => { if (!db) lsSave('media', media); }, [media]);

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3400);
  }, []);

  useEffect(() => {
    if (document.getElementById('ofb-fonts')) return;
    const link = document.createElement('link');
    link.id = 'ofb-fonts';
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@500;600;700&family=Inter:wght@400;500;600;700&family=Noto+Sans+Bengali:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap';
    document.head.appendChild(link);
  }, []);

  useEffect(() => {
    const titles = {
      '/': profile.seoTitle,
      '/about': `About & Leadership | ${profile.fullName} — DXN Brand Ambassador & Distributor Partner`,
      '/dxn-guide': `DXN কী? সম্পূর্ণ বাংলা গাইড | ${profile.fullName}`,
      '/meeting': `Book a Meeting | ${profile.fullName} — DXN Brand Ambassador & Distributor Partner`,
      '/admin/login': `Admin Login | ${profile.fullName}`,
      '/admin': `Admin Dashboard | ${profile.fullName}`
    };
    document.title = titles[route] || profile.seoTitle;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) { meta = document.createElement('meta'); meta.setAttribute('name', 'description'); document.head.appendChild(meta); }
    meta.setAttribute('content', profile.seoDescription || '');
    if (profile.canonicalUrl) {
      let link = document.querySelector('link[rel="canonical"]');
      if (!link) { link = document.createElement('link'); link.setAttribute('rel', 'canonical'); document.head.appendChild(link); }
      link.setAttribute('href', profile.canonicalUrl);
    }
  }, [route, profile]);

  useEffect(() => {
    document.documentElement.style.setProperty('--ofb-accent', site.accentColor || '#7c56e8');
  }, [site.accentColor]);

  // RULE 3: Authenticate FIRST
  useEffect(() => {
    if (!auth) return;
    const initAuth = async () => {
      try {
        if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
          await signInWithCustomToken(auth, __initial_auth_token);
        } else {
          await signInAnonymously(auth);
        }
      } catch (e) {
        console.error('Auth init error:', e);
      }
    };
    initAuth();
    const unsub = onAuthStateChanged(auth, (u) => setUser(u));
    return () => unsub();
  }, []);

  // RULE 1 & 2: Subscribe to Firestore public collections after auth
  useEffect(() => {
    if (!user || !db) return;
    const unsubs = [];

    const sub = (colName, handler) => {
      const colRef = getPublicCol(colName);
      if (!colRef) return;
      const u = onSnapshot(colRef, (snap) => {
        const docs = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        handler(docs);
      }, (err) => console.error(`Firestore ${colName} error:`, err));
      unsubs.push(u);
    };

    sub('settings', (docs) => {
      const prof = docs.find((d) => d.id === 'profile');
      if (prof) setProfile((prev) => ({ ...prev, ...prof }));
      const mSet = docs.find((d) => d.id === 'meetingSettings');
      if (mSet) setMeetingSettings((prev) => ({ ...prev, ...mSet }));
    });
    sub('content', (docs) => {
      const art = docs.find((d) => d.id === 'dxnArticle');
      if (art?.chapters?.length) setChapters(art.chapters);
      const sk = docs.find((d) => d.id === 'skillsList');
      if (sk?.items?.length) setCapabilities(sk.items);
      const pr = docs.find((d) => d.id === 'productsList');
      if (pr?.items?.length) setProducts(pr.items);
      const sc = docs.find((d) => d.id === 'siteContent');
      if (sc?.data) setSite(mergeSite(sc.data));
      const ml = docs.find((d) => d.id === 'mediaLibrary');
      if (ml?.items) setMedia(ml.items);
    });
    sub('meetings', (docs) => {
      docs.sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0));
      setMeetings(docs);
    });
    sub('messages', (docs) => {
      docs.sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0));
      setMessages(docs);
    });
    sub('activityLogs', (docs) => {
      docs.sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0));
      setActivityLogs(docs);
    });

    return () => unsubs.forEach((u) => u && u());
  }, [user]);

  const logActivity = async (action) => {
    const entry = { action, time: new Date().toLocaleTimeString(), createdAtMs: Date.now() };
    setActivityLogs((prev) => [{ id: String(Date.now()), ...entry }, ...prev]);
    if (user && db) {
      try { await addDoc(getPublicCol('activityLogs'), entry); } catch (e) {}
    }
  };

  const navigate = (path) => {
    setRoute(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToContact = () => {
    if (route !== '/') {
      setRoute('/');
      setTimeout(() => contactRef.current?.scrollIntoView({ behavior: 'smooth' }), 150);
    } else {
      contactRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCopy = (text) => {
    navigator.clipboard?.writeText(text);
    showToast('কপি করা হয়েছে!');
  };

  const handleSendMessage = async (form) => {
    const payload = { ...form, read: false, createdAtMs: Date.now() };
    try {
      if (user && db) {
        await addDoc(getPublicCol('messages'), payload);
      } else {
        setMessages((prev) => [{ id: String(Date.now()), ...payload }, ...prev]);
      }
      await logActivity(`New inquiry from ${form.name}`);
      showToast('আপনার বার্তা সফলভাবে পাঠানো হয়েছে!');
      return true;
    } catch (e) {
      showToast('বার্তা পাঠাতে সমস্যা হয়েছে।');
      return false;
    }
  };

  const handleBookMeeting = async (form) => {
    try {
      if (user && db) {
        const snap = await getDocs(getPublicCol('meetings'));
        const clash = snap.docs.some((d) => {
          const data = d.data();
          return data.date === form.date && data.time === form.time && data.status !== 'Cancelled' && data.status !== 'Rejected';
        });
        if (clash) return { success: false, error: 'এই স্লটটি এইমাত্র বুক হয়ে গেছে। অনুগ্রহ করে অন্য সময় বেছে নিন।' };
      }

      const refCode = 'OFB-' + Math.random().toString(36).substring(2, 8).toUpperCase();
      const booking = {
        ...form,
        reference: refCode,
        status: 'Pending',
        createdAtMs: Date.now()
      };

      if (user && db) {
        await addDoc(getPublicCol('meetings'), booking);
      } else {
        setMeetings((prev) => [{ id: refCode, ...booking }, ...prev]);
      }
      await logActivity(`Meeting booked: ${refCode} (${form.fullName})`);
      return { success: true, booking };
    } catch (e) {
      return { success: false, error: 'বুকিং সংরক্ষণ করা যায়নি।' };
    }
  };

  const saveProfileData = async (next) => {
    setProfile(next);
    if (user && db) {
      try { await setDoc(getPublicDoc('settings', 'profile'), next, { merge: true }); } catch (e) {}
    }
    await logActivity('Updated Profile, Photo & SEO settings');
    showToast('Profile & SEO saved!');
  };

  const saveMeetingSettings = async (next) => {
    setMeetingSettings(next);
    if (user && db) {
      try { await setDoc(getPublicDoc('settings', 'meetingSettings'), next, { merge: true }); } catch (e) {}
    }
    showToast('Availability settings updated!');
  };

  const saveChapters = async (next, persist = true) => {
    setChapters(next);
    if (persist && user && db) {
      try { await setDoc(getPublicDoc('content', 'dxnArticle'), { chapters: next }); } catch (e) {}
      await logActivity('Published DXN Guide article changes');
      showToast('Article published!');
    }
  };

  const saveProducts = async (next) => {
    setProducts(next);
    if (user && db) {
      try { await setDoc(getPublicDoc('content', 'productsList'), { items: next }); } catch (e) {}
    }
    await logActivity('Updated DXN Products catalog');
    showToast('Products updated!');
  };

  const saveCapabilities = async (next) => {
    setCapabilities(next);
    if (user && db) {
      try { await setDoc(getPublicDoc('content', 'skillsList'), { items: next }); } catch (e) { showToast('Save failed: ' + (e.message || e)); return; }
    }
    await logActivity('Updated capabilities');
    showToast('Capabilities saved! (সংরক্ষিত হয়েছে)');
  };

  const saveSite = async (next) => {
    setSite(next);
    if (user && db) {
      try { await setDoc(getPublicDoc('content', 'siteContent'), { data: next }); }
      catch (e) { showToast('Save failed (সম্ভবত ছবি/ডেটা বেশি বড়): ' + (e.message || e)); return false; }
    }
    await logActivity('Updated site content');
    showToast('Saved! (সংরক্ষিত হয়েছে)');
    return true;
  };

  const saveMedia = async (next) => {
    setMedia(next);
    if (user && db) {
      try { await setDoc(getPublicDoc('content', 'mediaLibrary'), { items: next }); }
      catch (e) { showToast('Media save failed (মোট সাইজ বেশি): ' + (e.message || e)); return false; }
    }
    showToast('Media library saved!');
    return true;
  };

  const resetAllContent = async () => {
    setProfile(DEFAULT_PROFILE); setCapabilities(DEFAULT_CAPABILITIES);
    setChapters(DEFAULT_DXN_CHAPTERS); setProducts(DEFAULT_PRODUCTS);
    setMeetingSettings(DEFAULT_MEETING_SETTINGS); setSite(DEFAULT_SITE);
    if (user && db) {
      try {
        await setDoc(getPublicDoc('settings', 'profile'), DEFAULT_PROFILE);
        await setDoc(getPublicDoc('settings', 'meetingSettings'), DEFAULT_MEETING_SETTINGS);
        await setDoc(getPublicDoc('content', 'dxnArticle'), { chapters: DEFAULT_DXN_CHAPTERS });
        await setDoc(getPublicDoc('content', 'productsList'), { items: DEFAULT_PRODUCTS });
        await setDoc(getPublicDoc('content', 'skillsList'), { items: DEFAULT_CAPABILITIES });
        await setDoc(getPublicDoc('content', 'siteContent'), { data: DEFAULT_SITE });
      } catch (e) { showToast('Reset failed: ' + (e.message || e)); return; }
    }
    await logActivity('Reset site content to defaults');
    showToast('Reset to defaults done!');
  };

  const importAllContent = async (data) => {
    if (data.profile) await saveProfileData({ ...DEFAULT_PROFILE, ...data.profile });
    if (data.capabilities) await saveCapabilities(data.capabilities);
    if (data.chapters) await saveChapters(data.chapters, true);
    if (data.products) await saveProducts(data.products);
    if (data.meetingSettings) await saveMeetingSettings(data.meetingSettings);
    if (data.site) await saveSite(mergeSite(data.site));
    if (data.media) await saveMedia(data.media);
    showToast('Import complete!');
  };

  const updateMeetingStatus = async (id, status) => {
    setMeetings((prev) => prev.map((m) => (m.id === id ? { ...m, status } : m)));
    if (user && db) {
      try { await updateDoc(getPublicDoc('meetings', id), { status }); } catch (e) {}
    }
    await logActivity(`Meeting ${id.slice(0, 6)} marked ${status}`);
    showToast(`Meeting ${status}`);
  };

  const updateMessageStatus = async (id, read) => {
    setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, read } : m)));
    if (user && db) {
      try { await updateDoc(getPublicDoc('messages', id), { read }); } catch (e) {}
    }
  };

  const deleteMessage = async (id) => {
    setMessages((prev) => prev.filter((m) => m.id !== id));
    if (user && db) {
      try { await deleteDoc(getPublicDoc('messages', id)); } catch (e) {}
    }
    showToast('Inquiry deleted.');
  };

  const renderPage = () => {
    switch (route) {
      case '/about':
        return <AboutPage profile={profile} capabilities={capabilities} navigate={navigate} site={site} />;
      case '/dxn-guide':
        return <DxnGuidePage profile={profile} chapters={chapters} products={products} navigate={navigate} onCopy={handleCopy} site={site} />;
      case '/meeting':
        return <MeetingPage profile={profile} meetingSettings={meetingSettings} meetings={meetings} onBookMeeting={handleBookMeeting} site={site} />;
      case '/admin/login':
        return <AdminLoginPage onAdminSuccess={(em) => { setAdminEmail(em); navigate('/admin'); }} navigate={navigate} showToast={showToast} />;
      case '/admin':
        if (!adminEmail) {
          return <AdminLoginPage onAdminSuccess={(em) => { setAdminEmail(em); navigate('/admin'); }} navigate={navigate} showToast={showToast} />;
        }
        return (
          <AdminDashboardPage
            profile={profile}
            setProfileData={saveProfileData}
            capabilities={capabilities}
            saveCapabilities={saveCapabilities}
            site={site}
            saveSite={saveSite}
            media={media}
            saveMedia={saveMedia}
            resetAllContent={resetAllContent}
            importAllContent={importAllContent}
            exportData={{ profile, capabilities, chapters, products, meetingSettings, site, media }}
            chapters={chapters}
            saveChapters={saveChapters}
            products={products}
            saveProducts={saveProducts}
            meetings={meetings}
            updateMeetingStatus={updateMeetingStatus}
            meetingSettings={meetingSettings}
            saveMeetingSettings={saveMeetingSettings}
            messages={messages}
            updateMessageStatus={updateMessageStatus}
            deleteMessage={deleteMessage}
            activityLogs={activityLogs}
            onLogout={() => { setAdminEmail(null); navigate('/'); showToast('Logged out.'); }}
            navigate={navigate}
          />
        );
      default:
        return (
          <HomePage
            profile={profile}
            capabilities={capabilities}
            navigate={navigate}
            onCopy={handleCopy}
            onSendMessage={handleSendMessage}
            contactRef={contactRef}
            site={site}
          />
        );
    }
  };

  const isAdminRoute = route === '/admin' || route === '/admin/login';

  return (
    <div style={{ fontFamily: "'Noto Sans Bengali', 'Inter', sans-serif" }} className="min-h-screen bg-[#0e0f15] text-white antialiased selection:bg-[#7c56e8] selection:text-white">
      <style>{`
        h1, h2, h3, h4 { font-family: 'Hind Siliguri', 'Plus Jakarta Sans', sans-serif; }
        .bg-\\[\\#7c56e8\\] { background-color: var(--ofb-accent, #7c56e8) !important; }
        .text-\\[\\#7c56e8\\] { color: var(--ofb-accent, #7c56e8) !important; }
        .border-\\[\\#7c56e8\\] { border-color: var(--ofb-accent, #7c56e8) !important; }
        .selection\\:bg-\\[\\#7c56e8\\]::selection { background-color: var(--ofb-accent, #7c56e8) !important; }
      `}</style>

      <Navbar route={route} navigate={navigate} profile={profile} scrollToContact={scrollToContact} texts={site.texts} />

      <main>{renderPage()}</main>

      {!isAdminRoute && (
        <>
          <FloatingActionDock profile={profile} navigate={navigate} />
          <CertificatesSection />
          <Footer profile={profile} navigate={navigate} openPolicy={setPolicyModal} texts={site.texts} />
        </>
      )}

      <PolicyModal type={policyModal} onClose={() => setPolicyModal(null)} texts={site.texts} />

      {toast && (
        <div className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-xl bg-[#161822] border border-[#D7BD91]/40 text-white text-xs font-semibold shadow-2xl flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-[#D7BD91]" /> {toast}
        </div>
      )}
    </div>
  );
}