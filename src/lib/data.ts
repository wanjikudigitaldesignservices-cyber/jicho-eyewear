// Jicho Brand Design Tokens & Data Constants

export const BRAND = {
  name: "Jicho",
  tagline: "See the World Clearly",
  description: "Premium eyewear & comprehensive eye care — because your vision deserves the best.",
  phone: "+254 700 123 456",
  email: "hello@jicho.co.ke",
  instagram: "https://instagram.com/jicho",
  twitter: "https://twitter.com/jicho",
  facebook: "https://facebook.com/jicho",
} as const;

export const COLORS = {
  primary: "#0E4F5C",
  primaryLight: "#1A7A8A",
  primaryDark: "#093A44",
  accent: "#FF8552",
  accentLight: "#FFB08A",
  accentDark: "#E06A3A",
  background: "#FAFAF8",
  surface: "#FFFFFF",
  surfaceAlt: "#F0F0EE",
  text: "#2B2B2B",
  textMuted: "#6B6B6B",
  textLight: "#9B9B9B",
  success: "#2ECC71",
  error: "#E74C3C",
  warning: "#F39C12",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  {
    label: "Shop",
    href: "/shop",
    children: [
      { label: "Eyeglasses", href: "/shop/eyeglasses" },
      { label: "Sunglasses", href: "/shop/sunglasses" },
      { label: "Contact Lenses", href: "/shop/contact-lenses" },
    ],
  },
  { label: "Our Doctors", href: "/doctors" },
  { label: "Branches", href: "/branches" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

export const SERVICES = [
  {
    id: "eye-exams",
    title: "Comprehensive Eye Exams",
    description: "Thorough eye examinations using state-of-the-art equipment to assess your vision health and detect conditions early.",
    icon: "Eye",
    price: "KSh 2,500",
  },
  {
    id: "contact-fitting",
    title: "Contact Lens Fitting",
    description: "Expert fitting and selection of contact lenses tailored to your prescription and lifestyle needs.",
    icon: "CircleDot",
    price: "KSh 3,000",
  },
  {
    id: "frame-adjustment",
    title: "Frame Adjustments",
    description: "Professional frame fitting, nose pad adjustments, and temple alignment for maximum comfort.",
    icon: "Wrench",
    price: "Free",
  },
  {
    id: "children-vision",
    title: "Children's Vision Care",
    description: "Specialized eye exams for kids, early detection of vision problems, and fun frame selection.",
    icon: "Baby",
    price: "KSh 2,000",
  },
  {
    id: "prescription-update",
    title: "Prescription Updates",
    description: "Quick prescription checks and updates to keep your lenses accurate and your vision sharp.",
    icon: "FileText",
    price: "KSh 1,500",
  },
  {
    id: "lens-consultation",
    title: "Lens Consultation",
    description: "Expert advice on progressive, bifocal, photochromic, and blue-light-blocking lens options.",
    icon: "Glasses",
    price: "KSh 500",
  },
] as const;

export const BRANCHES = [
  {
    id: "westlands",
    name: "Jicho Westlands",
    address: "Sarit Centre, 2nd Floor, Westlands, Nairobi",
    phone: "+254 700 123 456",
    hours: "Mon–Sat: 8:00 AM – 7:00 PM, Sun: 10:00 AM – 5:00 PM",
    coordinates: { lat: -1.2579, lng: 36.8030 },
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
  },
  {
    id: "cbd",
    name: "Jicho CBD",
    address: "Kimathi Street, Ground Floor, Nairobi CBD",
    phone: "+254 700 234 567",
    hours: "Mon–Sat: 8:30 AM – 6:30 PM",
    coordinates: { lat: -1.2841, lng: 36.8155 },
    image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80",
  },
  {
    id: "karen",
    name: "Jicho Karen",
    address: "The Hub Karen, 1st Floor, Karen, Nairobi",
    phone: "+254 700 345 678",
    hours: "Mon–Sat: 9:00 AM – 7:00 PM, Sun: 11:00 AM – 5:00 PM",
    coordinates: { lat: -1.3226, lng: 36.7116 },
    image: "https://images.unsplash.com/photo-1497366754888-5a456d4b3d88?w=800&q=80",
  },
  {
    id: "mombasa",
    name: "Jicho Mombasa",
    address: "City Mall, Nyali, Mombasa",
    phone: "+254 700 456 789",
    hours: "Mon–Sat: 8:30 AM – 7:00 PM, Sun: 10:00 AM – 4:00 PM",
    coordinates: { lat: -4.0435, lng: 39.6682 },
    image: "https://images.unsplash.com/photo-1497366672149-e5af4d094253?w=800&q=80",
  },
] as const;

export const DOCTORS = [
  {
    id: "dr-amina",
    name: "Dr. Amina Osei",
    specialty: "Optometrist",
    bio: "With over 15 years of experience, Dr. Amina specializes in comprehensive eye exams and contact lens fitting. She's passionate about preventive eye care.",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=80",
    branch: "westlands",
  },
  {
    id: "dr-james",
    name: "Dr. James Kariuki",
    specialty: "Ophthalmologist",
    bio: "Dr. James is a board-certified ophthalmologist specializing in cataract surgery and glaucoma management. He trained at the University of Nairobi.",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=80",
    branch: "cbd",
  },
  {
    id: "dr-fatma",
    name: "Dr. Fatma Hassan",
    specialty: "Pediatric Optometrist",
    bio: "Dr. Fatma has a special focus on children's vision care. She makes eye exams fun and stress-free for young patients.",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964ba31?w=400&q=80",
    branch: "karen",
  },
  {
    id: "dr-daniel",
    name: "Dr. Daniel Mwangi",
    specialty: "Optometrist",
    bio: "Specializing in advanced lens prescriptions and digital eye strain, Dr. Daniel helps patients navigate the demands of modern screen-heavy lifestyles.",
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&q=80",
    branch: "westlands",
  },
  {
    id: "dr-grace",
    name: "Dr. Grace Njeri",
    specialty: "Contact Lens Specialist",
    bio: "With expertise in specialty contact lenses including scleral and ortho-k lenses, Dr. Grace provides solutions for even the most complex prescriptions.",
    image: "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=400&q=80",
    branch: "mombasa",
  },
  {
    id: "dr-omar",
    name: "Dr. Omar Abdi",
    specialty: "Ophthalmologist",
    bio: "Dr. Omar specializes in retinal diseases and LASIK evaluations. He brings cutting-edge knowledge from his fellowship training abroad.",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&q=80",
    branch: "cbd",
  },
] as const;

export const PRODUCTS = [
  // Eyeglasses
  {
    id: "eg-001",
    name: "Nairobi Classic",
    category: "eyeglasses",
    brand: "Jicho Originals",
    price: 8500,
    originalPrice: 12000,
    images: [
      "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=600&q=80",
      "https://images.unsplash.com/photo-1577803645773-f96470509666?w=600&q=80",
    ],
    description: "Timeless round frames crafted with lightweight acetate. Perfect for everyday wear with a touch of vintage charm.",
    frameShape: "Round",
    colorOptions: ["Tortoise", "Black", "Crystal"],
    stock: 24,
    rating: 4.8,
    reviewCount: 127,
    gender: "Unisex",
    isNew: true,
    isBestseller: true,
  },
  {
    id: "eg-002",
    name: "Mara Aviator",
    category: "eyeglasses",
    brand: "Jicho Originals",
    price: 9500,
    images: [
      "https://images.unsplash.com/photo-1591076482161-42ce6da69f67?w=600&q=80",
    ],
    description: "Bold aviator-style optical frames with titanium bridge and adjustable nose pads for all-day comfort.",
    frameShape: "Aviator",
    colorOptions: ["Gold/Black", "Silver/Clear", "Rose Gold"],
    stock: 18,
    rating: 4.6,
    reviewCount: 89,
    gender: "Unisex",
    isNew: false,
    isBestseller: true,
  },
  {
    id: "eg-003",
    name: "Kilifi Rectangle",
    category: "eyeglasses",
    brand: "Jicho Originals",
    price: 7500,
    images: [
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&q=80",
    ],
    description: "Sleek rectangular frames that mean business. Lightweight stainless steel construction with spring hinges.",
    frameShape: "Rectangle",
    colorOptions: ["Matte Black", "Gunmetal", "Navy"],
    stock: 32,
    rating: 4.7,
    reviewCount: 65,
    gender: "Men",
    isNew: false,
    isBestseller: false,
  },
  {
    id: "eg-004",
    name: "Lamu Cat-Eye",
    category: "eyeglasses",
    brand: "Jicho Originals",
    price: 11000,
    images: [
      "https://images.unsplash.com/photo-1509695507497-903c140c43b0?w=600&q=80",
    ],
    description: "Elegant cat-eye frames with hand-polished acetate and subtle metallic accents. A statement piece for the bold.",
    frameShape: "Cat-Eye",
    colorOptions: ["Burgundy", "Black", "Emerald"],
    stock: 15,
    rating: 4.9,
    reviewCount: 43,
    gender: "Women",
    isNew: true,
    isBestseller: false,
  },
  {
    id: "eg-005",
    name: "Tsavo Square",
    category: "eyeglasses",
    brand: "Jicho Originals",
    price: 8000,
    images: [
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80",
    ],
    description: "Modern square frames with a bold profile. Crafted from bio-acetate for comfort and sustainability.",
    frameShape: "Square",
    colorOptions: ["Charcoal", "Honey", "Ocean Blue"],
    stock: 28,
    rating: 4.5,
    reviewCount: 56,
    gender: "Unisex",
    isNew: false,
    isBestseller: true,
  },
  {
    id: "eg-006",
    name: "Amboseli Oval",
    category: "eyeglasses",
    brand: "VisionCraft",
    price: 13500,
    images: [
      "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=600&q=80",
    ],
    description: "Premium oval frames from VisionCraft. Ultra-thin titanium with flex temples for a custom fit.",
    frameShape: "Oval",
    colorOptions: ["Titanium", "Bronze", "Rose"],
    stock: 10,
    rating: 4.9,
    reviewCount: 31,
    gender: "Women",
    isNew: true,
    isBestseller: false,
  },
  // Sunglasses
  {
    id: "sg-001",
    name: "Safari Shield",
    category: "sunglasses",
    brand: "Jicho Originals",
    price: 12000,
    images: [
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80",
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&q=80",
    ],
    description: "Oversized shield sunglasses with UV400 protection. Polarized lenses reduce glare for the ultimate outdoor companion.",
    frameShape: "Shield",
    colorOptions: ["Black/Smoke", "Tortoise/Brown", "White/Mirror"],
    stock: 20,
    rating: 4.7,
    reviewCount: 94,
    gender: "Unisex",
    isNew: false,
    isBestseller: true,
  },
  {
    id: "sg-002",
    name: "Coast Wayfarer",
    category: "sunglasses",
    brand: "Jicho Originals",
    price: 9000,
    images: [
      "https://images.unsplash.com/photo-1577803645773-f96470509666?w=600&q=80",
    ],
    description: "Classic wayfarer silhouette with modern proportions. CR-39 polarized lenses and hand-finished acetate frames.",
    frameShape: "Wayfarer",
    colorOptions: ["Matte Black", "Tortoise", "Navy"],
    stock: 35,
    rating: 4.8,
    reviewCount: 142,
    gender: "Unisex",
    isNew: false,
    isBestseller: true,
  },
  {
    id: "sg-003",
    name: "Rift Valley Round",
    category: "sunglasses",
    brand: "SunVogue",
    price: 14500,
    images: [
      "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=600&q=80",
    ],
    description: "Round vintage-inspired sunglasses with gradient lenses. Lightweight metal frame with adjustable nose pads.",
    frameShape: "Round",
    colorOptions: ["Gold/Green", "Silver/Blue", "Black/Gray"],
    stock: 12,
    rating: 4.6,
    reviewCount: 67,
    gender: "Unisex",
    isNew: true,
    isBestseller: false,
  },
  {
    id: "sg-004",
    name: "Diani Cat-Eye Sun",
    category: "sunglasses",
    brand: "Jicho Originals",
    price: 10500,
    images: [
      "https://images.unsplash.com/photo-1509695507497-903c140c43b0?w=600&q=80",
    ],
    description: "Glamorous cat-eye sunglasses with polarized gradient lenses. Perfect for brunch or beach days.",
    frameShape: "Cat-Eye",
    colorOptions: ["Black/Pink Gradient", "Tortoise/Brown", "White/Smoke"],
    stock: 22,
    rating: 4.8,
    reviewCount: 78,
    gender: "Women",
    isNew: false,
    isBestseller: true,
  },
  {
    id: "sg-005",
    name: "Savanna Aviator",
    category: "sunglasses",
    brand: "Jicho Originals",
    price: 11000,
    images: [
      "https://images.unsplash.com/photo-1591076482161-42ce6da69f67?w=600&q=80",
    ],
    description: "Iconic aviator sunglasses with polarized mineral glass lenses. Thin metal frame with double bridge detail.",
    frameShape: "Aviator",
    colorOptions: ["Gold/Green", "Silver/Blue", "Gunmetal/Gray"],
    stock: 30,
    rating: 4.7,
    reviewCount: 115,
    gender: "Men",
    isNew: false,
    isBestseller: false,
  },
  {
    id: "sg-006",
    name: "Zanzibar Sport",
    category: "sunglasses",
    brand: "ActiveVision",
    price: 15000,
    images: [
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80",
    ],
    description: "Wraparound sport sunglasses with impact-resistant polycarbonate lenses. Rubberized grip and ventilation channels.",
    frameShape: "Sport Wrap",
    colorOptions: ["Black/Mirror", "Matte Blue/Silver", "Red/Smoke"],
    stock: 16,
    rating: 4.5,
    reviewCount: 39,
    gender: "Unisex",
    isNew: true,
    isBestseller: false,
  },
  // Contact Lenses
  {
    id: "cl-001",
    name: "DailyFresh Clear",
    category: "contacts",
    brand: "ClearVue",
    price: 3500,
    images: [
      "https://images.unsplash.com/photo-1577401132921-657754b207e9?w=600&q=80",
    ],
    description: "Daily disposable contact lenses with high moisture content. Ultra-thin design for all-day comfort.",
    frameShape: "N/A",
    colorOptions: ["Clear"],
    stock: 100,
    rating: 4.6,
    reviewCount: 203,
    gender: "Unisex",
    isNew: false,
    isBestseller: true,
    packSize: "30 lenses",
    subscriptionPrice: 3000,
  },
  {
    id: "cl-002",
    name: "MonthlyPro Silicone",
    category: "contacts",
    brand: "ClearVue",
    price: 4500,
    images: [
      "https://images.unsplash.com/photo-1577401132921-657754b207e9?w=600&q=80",
    ],
    description: "Monthly silicone hydrogel lenses with superior oxygen permeability. Extended comfort for long days.",
    frameShape: "N/A",
    colorOptions: ["Clear"],
    stock: 75,
    rating: 4.7,
    reviewCount: 156,
    gender: "Unisex",
    isNew: false,
    isBestseller: true,
    packSize: "6 lenses",
    subscriptionPrice: 3800,
  },
  {
    id: "cl-003",
    name: "ColorBlend Hazel",
    category: "contacts",
    brand: "IrisArt",
    price: 5500,
    images: [
      "https://images.unsplash.com/photo-1577401132921-657754b207e9?w=600&q=80",
    ],
    description: "Natural-looking colored contact lenses in stunning hazel. Available with or without prescription power.",
    frameShape: "N/A",
    colorOptions: ["Hazel", "Blue", "Green", "Gray"],
    stock: 40,
    rating: 4.4,
    reviewCount: 89,
    gender: "Unisex",
    isNew: true,
    isBestseller: false,
    packSize: "2 lenses",
  },
  {
    id: "cl-004",
    name: "Toric Precision",
    category: "contacts",
    brand: "ClearVue",
    price: 6000,
    images: [
      "https://images.unsplash.com/photo-1577401132921-657754b207e9?w=600&q=80",
    ],
    description: "Toric lenses designed specifically for astigmatism correction. Stable rotation and crisp vision at all distances.",
    frameShape: "N/A",
    colorOptions: ["Clear"],
    stock: 50,
    rating: 4.8,
    reviewCount: 72,
    gender: "Unisex",
    isNew: false,
    isBestseller: false,
    packSize: "6 lenses",
    subscriptionPrice: 5200,
  },
] as const;

export const BLOG_POSTS = [
  {
    id: "blog-001",
    slug: "how-often-should-you-get-eye-exam",
    title: "How Often Should You Get an Eye Exam?",
    excerpt: "Regular eye exams are crucial for maintaining good vision and catching problems early. Here's what the experts recommend.",
    coverImage: "https://images.unsplash.com/photo-1551884170-09fb70a3a2ed?w=800&q=80",
    author: "Dr. Amina Osei",
    category: "Eye Health",
    publishedAt: "2025-03-15",
    readTime: "5 min read",
    content: `Regular eye examinations are one of the most important things you can do for your vision health. Yet many people only visit an eye doctor when they notice a problem. Here's why that approach can be risky.

## Why Regular Exams Matter

Many eye conditions develop gradually without noticeable symptoms. Glaucoma, for example, can steal your peripheral vision so slowly that you don't notice until significant damage has occurred. Regular exams catch these issues early when they're most treatable.

## Recommended Schedule

- **Children (6-17):** Annual exams, especially during school years
- **Adults (18-39):** Every 2-3 years if no risk factors
- **Adults (40-64):** Every 1-2 years
- **Seniors (65+):** Annual exams

## Risk Factors That Require More Frequent Visits

If you have diabetes, a family history of eye disease, high blood pressure, or work extensively with screens, you should have annual exams regardless of age.

## What Happens During an Exam?

A comprehensive eye exam includes visual acuity testing, refraction assessment, eye pressure measurement, and a thorough examination of your eye's internal structures. The entire process typically takes 30-60 minutes.

Book your next eye exam at any Jicho branch today — your eyes will thank you.`,
  },
  {
    id: "blog-002",
    slug: "choosing-right-frames-face-shape",
    title: "Choosing the Right Frames for Your Face Shape",
    excerpt: "Not sure which glasses suit you best? Our guide matches frame styles to face shapes for a flattering fit every time.",
    coverImage: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=800&q=80",
    author: "Style Team",
    category: "Fashion",
    publishedAt: "2025-02-28",
    readTime: "7 min read",
    content: `Finding the perfect pair of glasses is about more than just your prescription — it's about finding frames that complement your unique features.

## Identify Your Face Shape

Stand in front of a mirror and trace the outline of your face. Most faces fall into one of these categories:

### Round Faces
- **Best frames:** Angular and rectangular shapes add definition
- **Avoid:** Very round or small frames

### Square Faces
- **Best frames:** Round or oval frames soften strong jawlines
- **Avoid:** Sharp, angular frames that emphasize angles

### Oval Faces
- **Best frames:** Almost anything works! Lucky you
- **Avoid:** Frames that are too large for your features

### Heart-Shaped Faces
- **Best frames:** Bottom-heavy frames or rimless styles balance a wider forehead
- **Avoid:** Top-heavy or embellished frames

## Pro Tips

1. **Size matters:** Frames should be as wide as the widest part of your face
2. **Bridge fit:** The bridge should sit comfortably on your nose without pinching
3. **Color coordination:** Consider your skin tone and hair color
4. **Try before you buy:** Visit a Jicho branch for expert fitting advice

Our stylists at every Jicho branch are trained to help you find your perfect match.`,
  },
  {
    id: "blog-003",
    slug: "digital-eye-strain-tips",
    title: "5 Tips to Combat Digital Eye Strain",
    excerpt: "Spending hours on screens? Learn how to protect your eyes and reduce fatigue with these simple daily habits.",
    coverImage: "https://images.unsplash.com/photo-1555421689-491a97ff2040?w=800&q=80",
    author: "Dr. Daniel Mwangi",
    category: "Eye Health",
    publishedAt: "2025-04-10",
    readTime: "4 min read",
    content: `In our digital world, most of us spend 8+ hours a day staring at screens. Here's how to keep your eyes comfortable and healthy.

## 1. Follow the 20-20-20 Rule

Every 20 minutes, look at something 20 feet away for 20 seconds. This simple habit gives your focusing muscles a break and reduces strain.

## 2. Adjust Your Screen Settings

- Set brightness to match your surroundings
- Increase text size slightly
- Enable night mode or blue light filter in the evening
- Position your screen 20-26 inches from your eyes

## 3. Consider Blue Light Blocking Lenses

While research is ongoing, many patients report improved comfort with blue light filtering lenses, especially during evening screen use. Ask about our blue light lens options at any Jicho branch.

## 4. Stay Hydrated and Blink Often

We blink 66% less when looking at screens. Make a conscious effort to blink fully and regularly. Keep water nearby — hydration helps tear production.

## 5. Optimize Your Workspace

- Use indirect lighting to reduce glare
- Position screens to avoid window reflections  
- Consider a matte screen protector
- Keep your screen clean

If symptoms persist despite these changes, book a digital eye strain assessment at Jicho.`,
  },
  {
    id: "blog-004",
    slug: "kids-vision-school-readiness",
    title: "Is Your Child's Vision Ready for School?",
    excerpt: "80% of learning is visual. Make sure your child's eyes are ready for the classroom with these essential checks.",
    coverImage: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800&q=80",
    author: "Dr. Fatma Hassan",
    category: "Kids' Vision",
    publishedAt: "2025-01-20",
    readTime: "6 min read",
    content: `As a pediatric optometrist, I see many children struggling in school — not because of learning difficulties, but because of undetected vision problems.

## Warning Signs to Watch For

- Holding books very close to the face
- Frequent headaches after reading
- Squinting or tilting the head
- Losing place while reading
- Avoiding close work or reading
- One eye turning in or out

## When to Get Your Child's Eyes Checked

- **First exam:** 6 months old
- **Second exam:** 3 years old  
- **Before school:** 5-6 years old
- **Ongoing:** Every year during school years

## Beyond 20/20 Vision

A standard eye chart test only measures distance vision. Children also need:
- Near vision testing
- Eye coordination assessment
- Focusing ability evaluation
- Peripheral vision check

## Making Eye Exams Fun

At Jicho, we've designed our children's exams to be engaging and stress-free. We use picture charts, fun games, and kid-friendly language to make the experience positive.

Don't let vision problems hold your child back. Book a children's eye exam at Jicho today.`,
  },
  {
    id: "blog-005",
    slug: "sunglasses-uv-protection-guide",
    title: "Why UV Protection in Sunglasses Actually Matters",
    excerpt: "Not all sunglasses protect your eyes equally. Here's what to look for when choosing your next pair.",
    coverImage: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&q=80",
    author: "Dr. Omar Abdi",
    category: "Eye Health",
    publishedAt: "2025-05-05",
    readTime: "5 min read",
    content: `Dark lenses without UV protection can actually be worse for your eyes than wearing no sunglasses at all. Here's why quality matters.

## How UV Damages Your Eyes

Ultraviolet radiation from the sun can cause:
- **Cataracts:** The leading cause of blindness worldwide
- **Macular degeneration:** Permanent central vision loss
- **Photokeratitis:** Essentially sunburn of the cornea
- **Pterygium:** Growth on the eye's surface

## What to Look For

### UV400 Protection
This blocks 99-100% of UVA and UVB rays. All Jicho sunglasses meet this standard.

### Polarization
Reduces glare from reflective surfaces — essential for driving, water sports, and outdoor activities.

### Lens Color
- **Gray:** True color perception, best all-around
- **Brown/Amber:** Enhanced contrast, great for driving
- **Green:** Good contrast and color accuracy
- **Yellow:** Best for low-light conditions

## The Danger of Cheap Sunglasses

Dark lenses without UV protection cause your pupils to dilate, actually allowing MORE harmful UV light to enter your eyes than if you wore nothing at all.

Every pair of Jicho sunglasses comes with certified UV400 protection — because we believe quality eye protection shouldn't be a luxury.`,
  },
  {
    id: "blog-006",
    slug: "contact-lens-care-guide",
    title: "The Ultimate Contact Lens Care Guide",
    excerpt: "Proper lens care prevents infections and keeps your eyes healthy. Follow these essential dos and don'ts.",
    coverImage: "https://images.unsplash.com/photo-1577401132921-657754b207e9?w=600&q=80",
    author: "Dr. Grace Njeri",
    category: "Eye Health",
    publishedAt: "2025-04-25",
    readTime: "6 min read",
    content: `Contact lenses offer incredible convenience, but improper care can lead to serious eye infections. Follow these guidelines to keep your eyes safe.

## The Golden Rules

1. **Always wash hands** before handling lenses
2. **Never use water** to rinse or store lenses
3. **Replace on schedule** — don't stretch wearing time
4. **Use fresh solution** every time — never top off old solution

## Daily Routine

### Insertion
1. Wash and dry hands thoroughly
2. Check lens isn't inside-out (edges should curve up, not flare out)
3. Place on index finger and insert gently

### Removal
1. Wash hands
2. Look up and slide lens down with index finger
3. Pinch gently to remove

### Cleaning (for reusable lenses)
1. Place lens in palm
2. Apply multipurpose solution
3. Rub gently for 20 seconds on each side
4. Rinse with fresh solution
5. Store in clean case with fresh solution

## When to See a Doctor

Seek immediate care if you experience:
- Eye redness or pain
- Unusual discharge
- Blurred vision that doesn't clear
- Sensitivity to light

Visit any Jicho branch for a professional contact lens fitting and care instructions tailored to your specific lenses.`,
  },
] as const;

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Sarah Wanjiku",
    role: "Marketing Manager",
    content: "Jicho transformed my eyewear experience. The staff was incredibly knowledgeable, and I found frames that I actually love wearing every day. My eye exam was thorough and the doctor explained everything clearly.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
  },
  {
    id: 2,
    name: "Michael Otieno",
    role: "Software Engineer",
    content: "As someone who spends 10+ hours daily on screens, Jicho's blue light blocking lenses have been a game-changer. No more headaches after long coding sessions. Highly recommend their digital eye strain consultation.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
  },
  {
    id: 3,
    name: "Aisha Mohamed",
    role: "University Student",
    content: "I was nervous about wearing contacts for the first time, but Dr. Grace made the fitting process so easy and comfortable. She took time to teach me everything. The monthly lenses are so affordable too!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
  },
  {
    id: 4,
    name: "Peter Kamau",
    role: "Architect",
    content: "The Nairobi Classic frames are stunning — I get compliments everywhere I go. What impressed me most was the precision of my prescription. Best vision I've had in years. Worth every shilling.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80",
  },
  {
    id: 5,
    name: "Lucy Muthoni",
    role: "Teacher & Parent",
    content: "Dr. Fatma discovered my daughter needed glasses at age 6 — something we had no idea about. The children's exam was fun and stress-free. My daughter now loves school because she can actually see the board!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80",
  },
  {
    id: 6,
    name: "David Njoroge",
    role: "Business Owner",
    content: "I've been a Jicho customer for 3 years now. Consistent quality, fair prices, and the friendliest staff in Nairobi. The Westlands branch is always my first stop when I need new frames.",
    rating: 4,
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
  },
] as const;

export const FAQS = [
  {
    category: "Shopping",
    questions: [
      {
        q: "How do I know what frame size to choose?",
        a: "Each product page lists frame measurements (lens width, bridge width, temple length). Compare these with your current frames, or visit any Jicho branch for a professional fitting. We also offer a virtual try-on tool to help you visualize frames on your face.",
      },
      {
        q: "Can I order prescription lenses online?",
        a: "Yes! Add any frame to your cart, then enter your prescription details during checkout. If your prescription is older than 12 months, we recommend booking an updated eye exam first.",
      },
      {
        q: "What's your return policy?",
        a: "We offer a 30-day satisfaction guarantee on all eyewear. If you're not happy with your purchase, return it in original condition for a full refund or exchange. Prescription lenses made to your specifications are non-refundable but can be remade if there's an error.",
      },
      {
        q: "Do you ship outside Nairobi?",
        a: "Yes! We deliver nationwide within Kenya. Nairobi deliveries take 1-2 business days; other regions take 3-5 business days. Free shipping on orders over KSh 10,000.",
      },
    ],
  },
  {
    category: "Prescriptions",
    questions: [
      {
        q: "How long is my prescription valid?",
        a: "In Kenya, prescriptions are typically valid for 12-24 months. We recommend annual eye exams to keep your prescription current and monitor your eye health.",
      },
      {
        q: "Can I use a prescription from another provider?",
        a: "Absolutely. Just upload or bring your valid prescription when ordering. We accept prescriptions from any licensed optometrist or ophthalmologist.",
      },
      {
        q: "What types of lenses do you offer?",
        a: "We offer single vision, bifocal, progressive (no-line bifocal), photochromic (transition), blue light blocking, and polarized prescription lenses. Our opticians can recommend the best option for your needs.",
      },
    ],
  },
  {
    category: "Appointments",
    questions: [
      {
        q: "How do I book an eye exam?",
        a: "You can book online through our appointment page, call any branch directly, or walk in during business hours. Online booking lets you choose your preferred doctor, branch, and time slot.",
      },
      {
        q: "What should I bring to my appointment?",
        a: "Bring your current glasses or contact lenses, any previous prescriptions, your insurance card (if applicable), and a list of any medications you're taking. If you have specific concerns, jot them down so you don't forget.",
      },
      {
        q: "How long does an eye exam take?",
        a: "A comprehensive eye exam typically takes 30-45 minutes. If additional testing is needed (like retinal imaging), it may take up to 60 minutes. Children's exams may take slightly longer.",
      },
      {
        q: "Can I book for my child?",
        a: "Yes! Select 'Children\\'s Vision Care' as the service type when booking. Dr. Fatma Hassan specializes in pediatric eye care and makes the experience fun for young patients.",
      },
    ],
  },
  {
    category: "Returns & Warranty",
    questions: [
      {
        q: "What does your warranty cover?",
        a: "All Jicho frames come with a 1-year warranty against manufacturing defects. This covers frame breakage under normal use, lens coating defects, and hinge failures. It does not cover accidental damage, scratches from misuse, or lost eyewear.",
      },
      {
        q: "Can I get my frames adjusted for free?",
        a: "Yes! We offer complimentary frame adjustments and minor repairs at any Jicho branch, even if you didn't purchase your frames from us. It's part of our commitment to your comfort.",
      },
    ],
  },
] as const;

export const INSURANCE_PARTNERS = [
  "Jubilee Insurance",
  "Britam",
  "AAR Insurance",
  "CIC Insurance",
  "Madison Insurance",
  "UAP Old Mutual",
  "Resolution Insurance",
  "APA Insurance",
] as const;

export const STATS = [
  { label: "Happy Customers", value: 15000, suffix: "+" },
  { label: "Frames in Stock", value: 2500, suffix: "+" },
  { label: "Eye Exams Completed", value: 8000, suffix: "+" },
  { label: "Years of Service", value: 12, suffix: "" },
] as const;

export const TIME_SLOTS = [
  "8:00 AM", "8:30 AM", "9:00 AM", "9:30 AM",
  "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM",
  "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM",
  "4:00 PM", "4:30 PM", "5:00 PM", "5:30 PM",
] as const;
