// ============================================================
//  ভার্মি গ্রো – কেন্দ্রীয় তথ্য ফাইল। ফোন, ঠিকানা, পণ্য, ছবি – সব এখান থেকে বদলান।
//  [নিশ্চিত করুন] চিহ্নিত তথ্য আপনার পোস্ট থেকে নেওয়া – ঠিক আছে কিনা দেখে নিন।
// ============================================================
import logo from '../assets/logo.png'
import bag from '../assets/bag.webp'
import bags from '../assets/bags.jpg'
import field from '../assets/field.jpg'
import rooftop from '../assets/rooftop.jpg'
import veg from '../assets/veg.jpg'
import tomato from '../assets/tomato.jpg'
import potato from '../assets/potato.jpg'
import dragon from '../assets/dragon.jpg'
import truck from '../assets/truck.jpg'
import truck3 from '../assets/truck3.jpg'
import factory from '../assets/factory.jpg'
import warehouse from '../assets/warehouse.jpg'
import handover from '../assets/handover.jpg'
import farmer from '../assets/farmer.jpg'

export const img = { logo, bag, bags, field, rooftop, veg, tomato, potato, dragon, truck, truck3, factory, warehouse, handover, farmer }

export const site = {
  brand: 'ভার্মি গ্রো',
  brandEn: 'Vermi Grow',
  tagline: 'প্রাকৃতিক উপায়ে উৎপাদিত ১০০% কেঁচো সার',
  phones: [
    { display: '০১৮৮৯-৯৮৩৯০৫', tel: '+8801889983905' },
    { display: '০১৮৮৯-৯৮৩৮২০', tel: '+8801889983820' },
  ],
  whatsappNumber: '8801889983850', // [নিশ্চিত করুন] এই নম্বরে WhatsApp চালু আছে কিনা
  email: '', // চাইলে ইমেইল দিন, ফাঁকা থাকলে দেখাবে না
  address: 'ফ্যাক্টরি: চকপাড়া, মাওনা, শ্রীপুর, গাজীপুর',
  facebookUrl: 'https://www.facebook.com/vermigrowbd/',
  defaultMessage: 'আসসালামু আলাইকুম, আমি ভার্মি গ্রো ভার্মি কম্পোস্ট সম্পর্কে জানতে চাই। প্যাকেট সাইজ ও দাম জানাবেন, প্লিজ।',
}

export const slides = [
  { id: 1, image: field, badge: '১০০% প্রাকৃতিক', title: 'মাটিতে ফিরুক প্রাণ,', accent: 'ফসলে বাড়তি ফলন',
    text: 'কেঁচোর মাধ্যমে প্রাকৃতিক উপায়ে উৎপাদিত ভার্মি কম্পোস্ট – মাটির উর্বরতা ও গাছের সুস্থ বৃদ্ধির জন্য।', showBag: true },
  { id: 2, image: rooftop, badge: 'ছাদ বাগান ও ফসলি জমি', title: 'ছাদ বাগান হোক আরও সবুজ,', accent: 'জমিতে আসুক সমৃদ্ধি',
    text: 'ছাদ বাগান, সবজি ক্ষেত বা ফলের বাগান – সব ধরনের চাষে ব্যবহার উপযোগী জৈব সার।' },
  { id: 3, image: tomato, badge: 'রাসায়নিকমুক্ত জৈব সার', title: 'ভার্মি কম্পোস্ট দিন,', accent: 'ফলন হোক বাম্পার',
    text: 'মাটির গঠন ও পানি ধারণ ক্ষমতা বাড়াতে সহায়ক, টেকসই কৃষির জন্য উপযুক্ত।' },
  { id: 4, image: truck, badge: 'পাইকারি ও বাল্ক', title: 'টন কোয়ানটিটিতে', accent: 'নির্ভরযোগ্য সরবরাহ',
    text: '১ টন, ৩ টনসহ বাল্ক অর্ডার সফলভাবে ডেলিভারি করা হয়েছে। ডিলার, নার্সারি ও খামারিদের স্বাগতম।' },
]

export const products = [
  { id: 'bag25', name: 'ভার্মি কম্পোস্ট – বস্তা', description: 'ফসলি জমি, বাগান ও নার্সারির জন্য সুবিধাজনক বড় বস্তা।',
    packaging: '২৫ কেজি / ৫০ কেজি', application: 'ফসলি জমি, বাগান, নার্সারি', image: bag, contain: true },
  { id: 'retail', name: 'খুচরা প্যাকেট', description: 'ছাদ বাগান, টব ও ঘরোয়া বাগানের জন্য ছোট প্যাকেট।',
    packaging: '১ / ৫ / ১০ কেজি', application: 'ছাদ বাগান, টব, কিচেন গার্ডেন', image: bags },
  { id: 'bulk', name: 'বাল্ক / টন সরবরাহ', description: 'ডিলার, নার্সারি ও বড় খামারের জন্য ট্রাকে সরাসরি ডেলিভারি।',
    packaging: '১ টন, ৩ টন বা তার বেশি', application: 'ডিলার, বড় প্রকল্প, খামার', image: truck3 },
]

export const nutrients = [
  ['নাইট্রোজেন', '১.৫৭%'], ['ফসফরাস', '১.২৬%'], ['পটাশ', '২.৬০%'],
  ['সালফার', '০.৭৪%'], ['ম্যাগনেশিয়াম', '০.৬৬%'], ['বোরণ', '০.০৬%'],
]

export const applications = [
  ['ছাদ বাগান', rooftop], ['সবজি চাষ', veg], ['টমেটো ও ফল-সবজি', tomato],
  ['আলু ও কন্দ ফসল', potato], ['ফলের বাগান (ড্রাগন ইত্যাদি)', dragon], ['ফসলি জমি ও নার্সারি', field],
]

export const deliveries = [
  { qty: '১ টন', place: 'ভালুকা, ময়মনসিংহ', image: truck },
  { qty: '৩ টন', place: 'রসুলপুর, টাঙ্গাইল', image: truck3 },
]

export const gallery = [
  { title: 'ভার্মি কম্পোস্ট উৎপাদন বেড', image: factory },
  { title: 'পরিপাটি প্যাকেজিং ও গুদাম', image: warehouse },
  { title: 'ডিলারের কাছে বুঝিয়ে দেওয়া', image: handover },
  { title: 'নিরাপদ ও দ্রুত ডেলিভারি', image: truck },
  { title: 'ভার্মি কম্পোস্ট হাতে', image: farmer },
]

export const faqs = [
  { q: 'ভার্মি কম্পোস্ট কী?', a: 'কেঁচোর মাধ্যমে জৈব বর্জ্য পচিয়ে তৈরি পুষ্টিসমৃদ্ধ জৈব সার ও মাটির উন্নয়নকারী উপাদান। একে কেঁচো সারও বলা হয়।' },
  { q: 'ভার্মি কম্পোস্ট ব্যবহারের উপকারিতা কী?', a: 'মাটিতে জৈব পদার্থ যোগ করে, মাটির গঠন ও পানি ধারণ ক্ষমতা বাড়াতে সাহায্য করে এবং গাছের সুস্থ বৃদ্ধিতে সহায়ক।' },
  { q: 'কোন কোন ফসলে ব্যবহার করা যায়?', a: 'ধান, সবজি, ফলের বাগান, ফুল, নার্সারির চারা, ছাদ বাগান ও টবের গাছ – প্রায় সব ধরনের চাষে ব্যবহার করা যায়।' },
  { q: 'কীভাবে ব্যবহার করবো?', a: 'জমি বা টবের মাটি তৈরির সময় মাটির সঙ্গে ভালোভাবে মিশিয়ে দিন, অথবা গাছের গোড়ায় ছিটিয়ে হালকা সেচ দিন। ফসল ও মাটির ধরন অনুযায়ী পরিমাণ ভিন্ন হয় – সঠিক পরামর্শের জন্য আমাদের কল করুন।' },
  { q: 'আপনারা কি পাইকারি বা বাল্কে সরবরাহ করেন?', a: 'জি, ১ টন, ৩ টনসহ বাল্ক সরবরাহ করা হয়। ডিলার, নার্সারি ও খামারিরা যোগাযোগ করতে পারেন।' },
  { q: 'অর্ডার করবো কীভাবে?', a: 'ফোনে কল করুন, WhatsApp বা Facebook পেজে মেসেজ দিন। পরিমাণ ও ডেলিভারির ঠিকানা জানালে আমরা বিস্তারিত জানাবো।' },
]
