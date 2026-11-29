<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\SiteSetting;
use Illuminate\Http\Request;

class SettingController extends Controller
{
    private function defaultSettings(): array
    {
        return [
            'general' => [
                'site_title' => 'মো: আনোয়ার হোসাইন - Web Developer, Graphics Designer & Video Editor',
                'logo_url' => '',
                'logo_text' => 'মো: আনোয়ার হোসাইন',
                'tagline' => 'পোর্টফোলিও',
                'favicon_url' => '/favicon.ico',
            ],
            'hero' => [
                'badge' => 'ওয়েব ডেভেলপার ও ক্রিয়েটিভ ডিজাইনার',
                'avatar_url' => '/images/profile/hero-portrait.jpg',
                'name' => 'মো: আনোয়ার হোসাইন',
                'title' => 'Web Developer • Graphics Designer • Video Editor',
                'bio' => 'আধুনিক ওয়েব অ্যাপ্লিকেশন, আকর্ষণীয় ব্র্যান্ড ডিজাইন ও প্রফেশনাল ভিডিও সলিউশন।',
                'btn_contact_text' => 'যোগাযোগ করুন',
                'btn_portfolio_text' => 'পোর্টফোলিও',
                'stats' => [
                    ['number' => '৫+', 'label' => 'বছর অভিজ্ঞতা'],
                    ['number' => '৫০+', 'label' => 'সফল প্রজেক্ট'],
                    ['number' => '৩০+', 'label' => 'সন্তুষ্ট ক্লায়েন্ট'],
                    ['number' => '১০০%', 'label' => 'কাজের মান']
                ]
            ],
            'about' => [
                'badge' => 'পরিচিতি',
                'section_title' => 'পরিচিতি ও লক্ষ্য',
                'section_subtitle' => 'ক্লিন কোড ও নান্দনিক ডিজাইনে আধুনিক ডিজিটাল সমাধান।',
                'story_heading' => 'ক্লিন আর্কিটেকচার ও ক্রিয়েটিভ ডিজাইন',
                'story_p1' => 'ক্লিন কোড, রেসপন্সিভ লেআউট এবং আধুনিক ওয়েব অ্যাপ্লিকেশন তৈরিতে নিবেদিত।',
                'story_p2' => 'বিভিন্ন ব্র্যান্ড ও প্রতিষ্ঠানের সাথে সফল কাজের বাস্তব অভিজ্ঞতা রয়েছে।',
                'resume_url' => '',
                'avatar_url' => '/images/profile/profile-formal.jpg',
                'story_photo_1' => '/images/profile/about-story.jpg',
                'story_photo_2' => '/images/profile/seminar.jpg',
                'availability' => 'Available for Hire',
                'info_items' => [
                    ['label' => 'পূর্ণ নাম', 'value' => 'মো: আনোয়ার হোসাইন'],
                    ['label' => 'অভিজ্ঞতা', 'value' => '৫+ বছর'],
                    ['label' => 'অবস্থান', 'value' => 'ঢাকা, বাংলাদেশ'],
                    ['label' => 'ভাষা', 'value' => 'বাংলা, ইংরেজি'],
                    ['label' => 'শিক্ষাগত যোগ্যতা', 'value' => 'কম্পিউটার সায়েন্স'],
                    ['label' => 'কাজের ধরন', 'value' => 'ফ্রিল্যান্স / রিমোট']
                ],
                'highlights' => [
                    ['title' => 'ক্লিন কোডিং', 'desc' => 'React, TypeScript, Laravel ও আধুনিক ক্লিন আর্কিটেকচার'],
                    ['title' => 'দৃষ্টিনন্দন ডিজাইন', 'desc' => 'ব্র্যান্ড আইডেন্টিটি, UI/UX ও ভেক্টর গ্রাফিক্স'],
                    ['title' => 'ভিডিও এডিটিং', 'desc' => 'কালার গ্রেডিং, মোশন ইফেক্ট ও অডিও এনহ্যান্সমেন্ট']
                ]
            ],
            'skills' => [
                'section_title' => 'দক্ষতা ও প্রযুক্তি',
                'section_subtitle' => 'কাজে ব্যবহৃত প্রধান টুলস ও ফ্রেমওয়ার্ক',
                'categories' => [
                    [
                        'title' => 'ওয়েব ডেভেলপমেন্ট',
                        'icon' => 'Code',
                        'skills' => ['HTML5', 'CSS3', 'JavaScript', 'React', 'Vue.js', 'Laravel', 'PHP', 'Node.js']
                    ],
                    [
                        'title' => 'ডাটাবেস ও ব্যাকএন্ড',
                        'icon' => 'Database',
                        'skills' => ['MySQL', 'PostgreSQL', 'MongoDB', 'REST APIs', 'GraphQL', 'Redis']
                    ],
                    [
                        'title' => 'গ্রাফিক্স ডিজাইন',
                        'icon' => 'Globe',
                        'skills' => ['Adobe Photoshop', 'Adobe Illustrator', 'Figma', 'Canva', 'Logo Design', 'UI/UX Design']
                    ],
                    [
                        'title' => 'ভিডিও এডিটিং',
                        'icon' => 'Server',
                        'skills' => ['Adobe Premiere Pro', 'After Effects', 'Final Cut Pro', 'DaVinci Resolve', 'Motion Graphics']
                    ],
                    [
                        'title' => 'ডেভেলপমেন্ট টুলস',
                        'icon' => 'Shield',
                        'skills' => ['Git', 'Docker', 'VS Code', 'Figma to Code', 'Responsive Design', 'Performance Optimization']
                    ],
                    [
                        'title' => 'অন্যান্য প্রযুক্তি',
                        'icon' => 'Zap',
                        'skills' => ['SEO', 'Digital Marketing', 'Content Writing', 'Social Media Management', 'E-commerce Solutions']
                    ]
                ]
            ],
            'services' => [
                'section_title' => 'আমার সেবা সমূহ',
                'section_subtitle' => 'আপনার বিজনেসের জন্য নির্ভরযোগ্য ডিজিটাল সমাধান',
                'items' => [
                    [
                        'title' => 'ওয়েব ডেভেলপমেন্ট',
                        'description' => 'আধুনিক, ফাস্ট ও মোবাইল রেসপন্সিভ ওয়েবসাইট এবং ওয়েব অ্যাপ্লিকেশন।',
                        'features' => ['কাস্টম ডিজাইন', 'মোবাইল অপ্টিমাইজড', 'ফাস্ট লোডিং', 'এসইও ফ্রেন্ডলি']
                    ],
                    [
                        'title' => 'গ্রাফিক্স ডিজাইন',
                        'description' => 'ইউনিক লোগো, ব্র্যান্ড আইডেন্টিটি এবং সোশ্যাল মিডিয়া ক্রিয়েটিভ ডিজাইন।',
                        'features' => ['লোগো ডিজাইন', 'সোশ্যাল মিডিয়া কিট', 'ব্র্যান্ড গাইডলাইন', 'ভেক্টর আর্ট']
                    ],
                    [
                        'title' => 'ভিডিও এডিটিং',
                        'description' => 'সোশ্যাল মিডিয়া রিলস, বিজ্ঞাপন ও ইউটিউব কন্টেন্টের সিনেমাটিক এডিটিং।',
                        'features' => ['কালার গ্রেডিং', 'সাউন্ড ডিজাইন', 'মোশন গ্রাফিক্স', 'দ্রুত ডেলিভারি']
                    ]
                ]
            ],
            'experience' => [
                'section_title' => 'কর্মঅভিজ্ঞতা',
                'section_subtitle' => 'পেশাদার কর্মজীবনের মাইলফলক',
                'items' => [
                    [
                        'title' => 'সিনিয়র ওয়েব ডেভেলপার',
                        'company' => 'টেক সলিউশন্স বিডি',
                        'location' => 'ঢাকা, বাংলাদেশ',
                        'period' => '২০২২ - বর্তমান',
                        'description' => 'React, Node.js এবং MongoDB ব্যবহার করে আধুনিক ওয়েব অ্যাপ্লিকেশন ডেভেলপমেন্ট।',
                        'skills' => ['React', 'Node.js', 'MongoDB', 'TypeScript']
                    ],
                    [
                        'title' => 'গ্রাফিক্স ডিজাইনার',
                        'company' => 'ক্রিয়েটিভ এজেন্সি',
                        'location' => 'চট্টগ্রাম, বাংলাদেশ',
                        'period' => '২০২০ - ২০২২',
                        'description' => 'ব্র্যান্ড আইডেন্টিটি, প্রিন্ট মিডিয়া এবং ডিজিটাল গ্রাফিক্স ডিজাইন।',
                        'skills' => ['Adobe Creative Suite', 'Branding', 'UI/UX Design']
                    ],
                    [
                        'title' => 'ভিডিও এডিটর',
                        'company' => 'মিডিয়া প্রোডাকশন হাউস',
                        'location' => 'সিলেট, বাংলাদেশ',
                        'period' => '২০১৮ - ২০২০',
                        'description' => 'প্রোমোশনাল ভিডিও, ডকুমেন্টারি এবং সোশ্যাল মিডিয়া কন্টেন্ট এডিটিং।',
                        'skills' => ['Adobe Premiere Pro', 'After Effects', 'DaVinci Resolve']
                    ]
                ]
            ],
            'projects' => [
                'section_title' => 'সফল প্রজেক্টসমূহ',
                'section_subtitle' => 'বাস্তবায়িত কিছু লাইভ প্রজেক্টের নমুনা',
                'items' => [
                    [
                        'title' => 'জমঈয়ত শুব্বানে আহলে হাদীস বাংলাদেশ',
                        'description' => 'সংস্থার পরিচিতি, কার্যক্রম ও তথ্য সম্বলিত পূর্ণাঙ্গ অফিশিয়াল ওয়েবসাইট।',
                        'technologies' => ['PHP', 'MySQL', 'Bootstrap', 'HTML5', 'CSS3', 'JavaScript'],
                        'demo' => 'https://www.shubbanbd.org/',
                        'image' => '',
                        'featured' => true,
                        'category' => 'ধর্মীয় সংস্থা ওয়েবসাইট'
                    ],
                    [
                        'title' => 'লামাআন শপ - ডিজিটাল মার্কেটপ্লেস',
                        'description' => 'থিম ও প্লাগিন বিক্রয় ও পেমেন্ট সিস্টেমযুক্ত ডিজিটাল ই-কমার্স স্টোর।',
                        'technologies' => ['WordPress', 'WooCommerce', 'PHP', 'MySQL', 'PayPal', 'Stripe'],
                        'demo' => 'https://lamaan.shop/',
                        'image' => '',
                        'featured' => true,
                        'category' => 'ই-কমার্স ওয়েবসাইট'
                    ],
                    [
                        'title' => 'কাস্টম ওয়েবসাইট ডেভেলপমেন্ট',
                        'description' => 'ব্যবসায়িক প্রতিষ্ঠানের জন্য আধুনিক ও ফাস্ট রেসপন্সিভ ওয়েব প্ল্যাটফর্ম।',
                        'technologies' => ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'Bootstrap'],
                        'demo' => 'https://www.shubbanbd.org/',
                        'image' => '',
                        'featured' => true,
                        'category' => 'কাস্টম ওয়েব ডেভেলপমেন্ট'
                    ]
                ]
            ],
            'contact' => [
                'section_title' => 'যোগাযোগ করুন',
                'section_subtitle' => 'প্রজেক্ট আলোচনা বা যেকোনো প্রয়োজনে বার্তা দিন',
                'email' => 'anower9135@gmail.com',
                'phone' => '01777028791',
                'whatsapp' => '8801777028791',
                'address' => 'ঢাকা, বাংলাদেশ',
                'github' => 'https://github.com/anowerhossain',
                'linkedin' => 'https://linkedin.com/in/anowerhossain',
                'facebook' => 'https://facebook.com',
                'twitter' => 'https://twitter.com'
            ],
            'footer' => [
                'bio' => 'আধুনিক ওয়েব, গ্রাফিক্স ও ভিডিও এডিটিং সলিউশন।',
                'copyright' => '© ২০২৬ মো: আনোয়ার হোসাইন। সর্বস্বত্ব সংরক্ষিত।'
            ],
            'pricing' => [
                'section_badge' => 'মূল্য তালিকা',
                'section_title' => 'কাজের প্রাইস প্যাকেজসমূহ',
                'section_subtitle' => 'বাজেট অনুযায়ী সেরা প্যাকেজ বেছে নিন',
                'categories' => [
                    [
                        'id' => 'web',
                        'title' => 'ওয়েব ডেভেলপমেন্ট',
                        'badge' => 'ওয়েব সাইট',
                        'icon' => 'Code2',
                        'packages' => [
                            [
                                'id' => 'web-starter',
                                'name' => 'স্টার্টার ল্যান্ডিং পেজ',
                                'badge' => 'বাজেট ফ্রেন্ডলি',
                                'price' => '৳৪,৯৯৯ - ৳৭,৯৯৯',
                                'duration' => '৩-৫ কার্যদিবস',
                                'description' => 'এক পেজের আকর্ষণীয় ল্যান্ডিং পেজ যা আপনার পণ্য বা ব্যক্তিগত পোর্টফোলিও উপস্থাপনে সেরা।',
                                'features' => [
                                    '১-৩ সেকশন রেসপন্সিভ লেআউট',
                                    'মোবাইল, ট্যাবলেট ও ডেস্কটপ অপ্টিমাইজড',
                                    'সরাসরি WhatsApp ও কল বাটন',
                                    'ফাস্ট লোডিং ও বেসিক এসইও (SEO)',
                                    'কন্টাক্ট মেসেজ ফর্ম'
                                ],
                                'recommended' => false
                            ],
                            [
                                'id' => 'web-business',
                                'name' => 'স্ট্যান্ডার্ড বিজনেস সাইট',
                                'badge' => 'সবচেয়ে জনপ্রিয় ⭐',
                                'price' => '৳১১,৯৯৯ - ৳১৭,৯৯৯',
                                'duration' => '৭-১০ কার্যদিবস',
                                'description' => 'যেকোনো প্রতিষ্ঠান, এজেন্সি বা ব্র্যান্ডের জন্য পূর্ণাঙ্গ ডায়নামিক ওয়েবসাইট।',
                                'features' => [
                                    '৫-৮ পেজ কমপ্লিট বিজনেস ওয়েবসাইট',
                                    'কাস্টম আধুনিক UI/UX ইন্টারফেস',
                                    'সার্ভিস, পোর্টফোলিও ও রিভিউ সেকশন',
                                    'অ্যাডমিন প্যানেল দিয়ে কন্টেন্ট পরিবর্তন',
                                    'অনলাইন কোটেশন ও মেসেজ সিস্টেম',
                                    'ফ্রি ১ মাসের টেকনিক্যাল সাপোর্ট'
                                ],
                                'recommended' => true
                            ],
                            [
                                'id' => 'web-ecommerce',
                                'name' => 'ই-কমার্স ও কাস্টম ওয়েব অ্যাপ',
                                'badge' => 'ফুল প্রফেশনাল',
                                'price' => '৳২৪,৯৯৯+',
                                'duration' => '১৫-২৫ কার্যদিবস',
                                'description' => 'অনলাইন স্টোর, ডিজিটাল মার্কেটপ্লেস বা পেমেন্ট সিস্টেমযুক্ত কাস্টম ওয়েব প্ল্যাটফর্ম।',
                                'features' => [
                                    'আনলিমিটেড প্রোডাক্ট ও ক্যাটাগরি ম্যানেজমেন্ট',
                                    'বিকাশ, নগদ ও কার্ড পেমেন্ট গেটওয়ে',
                                    'কাস্টমার অর্ডার ও ইনভয়েস ট্র্যাকিং',
                                    'অ্যাডমিন কন্ট্রোল হাব ও ক্লায়েন্ট ড্যাশবোর্ড',
                                    'স্পিড ও ডেটাবেজ হাই-পারফরম্যান্স অপ্টিমাইজেশন',
                                    'ফ্রি ৩ মাসের টেকনিক্যাল মেইনটেন্যান্স'
                                ],
                                'recommended' => false
                            ]
                        ]
                    ],
                    [
                        'id' => 'design',
                        'title' => 'গ্রাফিক্স ও UI/UX ডিজাইন',
                        'badge' => 'ডিজাইন',
                        'icon' => 'Palette',
                        'packages' => [
                            [
                                'id' => 'design-logo',
                                'name' => 'লোগো ও ব্র্যান্ড আইডেন্টিটি',
                                'badge' => 'ব্র্যান্ড স্টার্টআপ',
                                'price' => '৳২,৪৯৯ - ৳৪,৯৯৯',
                                'duration' => '২-৩ দিন',
                                'description' => 'আপনার ব্যবসার জন্য অর্থবহ, আধুনিক ও স্মরণীয় ইউনিক লোগো ডিজাইন।',
                                'features' => [
                                    '৩টি ভিন্ন ভিন্ন ইউনিক কনসেপ্ট',
                                    'আনলিমিটেড রিভিশন সুবিধা',
                                    'হাই-রেজুলেশন ভেক্টর ফাইল (AI, EPS, SVG)',
                                    'স্বচ্ছ ব্যাকগ্রাউন্ড PNG ও প্রিন্ট-রেডি PDF',
                                    'সোশ্যাল মিডিয়া প্রোফাইল সাইজ কিট'
                                ],
                                'recommended' => false
                            ],
                            [
                                'id' => 'design-social',
                                'name' => 'সোশ্যাল মিডিয়া ব্র্যান্ডিং কিট',
                                'badge' => 'বেস্ট সেলার 🔥',
                                'price' => '৳৩,৯৯৯ - ৳৬,৯৯৯',
                                'duration' => '৩-৫ দিন',
                                'description' => 'ফেসবুক, ইনস্টাগ্রাম ও লিঙ্কডইনের জন্য আকর্ষণীয় পোস্ট ও ব্যানার ডিজাইন প্যাকেজ।',
                                'features' => [
                                    '১০-১৫টি প্রিমিয়াম সোশ্যাল পোস্ট/অ্যাড ব্যানার',
                                    'ফেসবুক ও ইউটিউব কভার আর্ট',
                                    'ব্র্যান্ড কালার গাইড ও ফন্ট কনসিস্টেন্সি',
                                    'বিজ্ঞাপন (Facebook Ads) উপযোগী ফরম্যাট',
                                    'সোর্স ফাইল ও দ্রুত ডেলিভারি'
                                ],
                                'recommended' => true
                            ],
                            [
                                'id' => 'design-uiux',
                                'name' => 'ওয়েবসাইট ও অ্যাপ UI/UX',
                                'badge' => 'প্রো লেভেল',
                                'price' => '৳৭,৯৯৯ - ৳১৪,৯৯৯',
                                'duration' => '৫-৮ দিন',
                                'description' => 'ফিগমা (Figma)-তে তৈরি ইন্টারেক্টিভ ও নিখুঁত ইউজার এক্সপেরিয়েন্স ডিজাইন।',
                                'features' => [
                                    'পূর্ণাঙ্গ আধুনিক ফিগমা (Figma) প্রোটোটাইপ',
                                    'পিক্সেল-পারফেক্ট মোবাইল ও ডেস্কটপ ভিউ',
                                    'ডিজাইন সিস্টেম, কম্পোনেন্ট ও আইকন বান্ডেল',
                                    'ডেভেলপারদের জন্য প্রস্তুত হ্যান্ডঅফ গাইড',
                                    'ইউজার-ফ্রেন্ডলি নেভিগেশন ও অ্যানিমেশন ফ্লো'
                                ],
                                'recommended' => false
                            ]
                        ]
                    ],
                    [
                        'id' => 'video',
                        'title' => 'ভিডিও এডিটিং ও মোশন',
                        'badge' => 'ভিডিও',
                        'icon' => 'Video',
                        'packages' => [
                            [
                                'id' => 'video-shorts',
                                'name' => 'রিলস ও শর্টস প্যাকেজ',
                                'badge' => 'ভাইরাল গ্রোথ',
                                'price' => '৳৯৯৯ - ৳১,৭৯৯ / ভিডিও',
                                'duration' => '২৪-৪৮ ঘণ্টা',
                                'description' => 'ইনস্টাগ্রাম রিলস, ফেসবুক ও টিকটকের জন্য আকর্ষণীয় ও এনগেজিং ভার্টিক্যাল ভিডিও।',
                                'features' => [
                                    'সিনেমাটিক হুক্স ও দ্রুত কাট এডিটিং',
                                    'বাংলা ও ইংরেজি ট্রেন্ডি অটো-ক্যাপশন',
                                    'সাউন্ড এফেক্টস ও ব্যাকগ্রাউন্ড অডিও',
                                    'কালার এনহ্যান্সমেন্ট ও হাই-কোয়ালিটি এক্সপোর্ট',
                                    'বাল্ক (৫+ ভিডিও) অর্ডারে বিশেষ ছাড়'
                                ],
                                'recommended' => false
                            ],
                            [
                                'id' => 'video-youtube',
                                'name' => 'ইউটিউব ও ব্লগ ভিডিও এডিটিং',
                                'badge' => 'কনটেন্ট ক্রিয়েটর 🎥',
                                'price' => '৳২,৯৯৯ - ৳৪,৯৯৯ / ভিডিও',
                                'duration' => '২-৩ দিন',
                                'description' => 'ইউটিউব টিউটোরিয়াল, ভ্লগ, পডকাস্ট বা রিভিউ ভিডিওর নিখুঁত ও প্রোফেশনাল এডিটিং।',
                                'features' => [
                                    'মাল্টি-ক্যামেরা সিনক্রোনাইজেশন ও নয়েজ রিমুভাল',
                                    'কালার গ্রেডিং ও লাইটিং কারেকশন',
                                    'B-Roll, লোয়ার-থার্ড ও প্রাসঙ্গিক গ্রাফিক্স',
                                    'এঙ্গেজিং ট্রানজিশন ও সাউন্ড ডিজাইন',
                                    '4K বা 1080p ফুল HD মাস্টার ফাইল'
                                ],
                                'recommended' => true
                            ],
                            [
                                'id' => 'video-commercial',
                                'name' => 'কমার্শিয়াল ও মোশন প্রোমো',
                                'badge' => 'বিজ্ঞাপন স্পেশাল',
                                'price' => '৳৫,৯৯৯ - ৳১১,৯৯৯',
                                'duration' => '৩-৫ দিন',
                                'description' => 'পণ্য বা সেবার বিজ্ঞাপনের জন্য মোশন গ্রাফিক্স ও আকর্ষণীয় সিনেমাটিক ভিডিও।',
                                'features' => [
                                    'মোশন গ্রাফিক্স ও লোগো অ্যানিমেশন',
                                    'ভয়েসওভার সিনক্রোনাইজেশন ও স্টোরিটেলিং',
                                    'সোশ্যাল মিডিয়া স্পনসরড বিজ্ঞাপনের জন্য অপ্টিমাইজড',
                                    'হাই-ইমপ্যাক্ট ভিজ্যুয়াল এফেক্টস',
                                    'আনলিমিটেড রিভিশন'
                                ],
                                'recommended' => false
                            ]
                        ]
                    ]
                ]
            ]
        ];
    }

    public function index()
    {
        $defaults = $this->defaultSettings();
        $stored = SiteSetting::all()->pluck('value', 'key')->toArray();

        $merged = [];
        foreach ($defaults as $key => $defaultValue) {
            if (isset($stored[$key])) {
                $decoded = json_decode($stored[$key], true);
                $merged[$key] = (json_last_error() === JSON_ERROR_NONE) ? $decoded : $stored[$key];
            } else {
                $merged[$key] = $defaultValue;
            }
        }

        return response()->json([
            'success' => true,
            'data' => $merged
        ])->header('Cache-Control', 'no-cache, no-store, must-revalidate')
          ->header('Pragma', 'no-cache')
          ->header('Expires', '0');
    }

    public function update(Request $request)
    {
        $data = $request->all();

        foreach ($data as $key => $val) {
            SiteSetting::set($key, $val);
        }

        return response()->json([
            'success' => true,
            'message' => 'সাইট সেটিংস সফলভাবে আপডেট করা হয়েছে।',
            'data' => $this->index()->original['data']
        ]);
    }

    public function upload(Request $request)
    {
        $request->validate([
            'image' => 'required|file|mimes:jpeg,png,jpg,webp,gif,svg,ico|max:5120',
        ]);

        if ($request->hasFile('image')) {
            $file = $request->file('image');
            $filename = time() . '_' . uniqid() . '.' . $file->getClientOriginalExtension();
            $file->move(public_path('uploads'), $filename);

            return response()->json([
                'success' => true,
                'url' => '/uploads/' . $filename,
                'message' => 'ছবি সফলভাবে আপলোড হয়েছে'
            ]);
        }

        return response()->json([
            'success' => false,
            'message' => 'কোনো ছবি পাওয়া যায়নি'
        ], 400);
    }
}
