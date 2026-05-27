import { PetOrProduct, ServiceDetail, ContactInfo } from './types';

export const CATEGORIES = [
  { id: 'all', label: 'All Items', icon: '✨' },
  { id: 'birds', label: 'Birds', icon: '🦜' },
  { id: 'puppies', label: 'Puppies', icon: '🐶' },
  { id: 'aquarium', label: 'Aquarium', icon: '🐠' },
  { id: 'petfood', label: 'Pet Food', icon: '🥩' },
  { id: 'accessories', label: 'Accessories', icon: '🎾' },
  { id: 'smallpets', label: 'Small Pets', icon: '🐹' },
  { id: 'medicines', label: 'Medicines', icon: '💊' }
];

export const CONTACT_DATA: ContactInfo = {
  phone: '+91 99429 19000',
  whatsappNumber: '+919942919000',
  email: 'info@exoticpetsworldpollachi.com',
  address: 'Kannaki Street, Mahalingapuram, Pollachi, Tamil Nadu 642002',
  hours: 'Mon - Sun: 10:00 AM - 8:30 PM',
  embedMapUrl: 'https://maps.google.com/maps?q=Kannaki%20Street,%20Mahalingapuram,%20Pollachi&t=&z=15&ie=UTF8&iwloc=&output=embed'
};

export const SERVICES: ServiceDetail[] = [
  {
    id: 'consultation',
    name: 'Pet Consultation',
    icon: 'medical_services',
    description: 'Expert health assessments, dietary planning, and general wellness checkups for all exotic pets, birds, and aquatics.',
    longDescription: 'Our certified exotic pet healthcare consultants evaluate structural, dietary, and behavioral wellness to help prevent common illnesses and support high vitality.',
    benefits: ['Personalized Nutrition Guide', 'Vital Metrics Log', 'Habitat Inspection Blueprint', 'Behavioral Tuning'],
    duration: '30-45 Mins',
    estimatedPrice: '₹499 onwards'
  },
  {
    id: 'grooming',
    name: 'Professional Grooming',
    icon: 'content_cut',
    description: 'Nail trimming, wing clipping, feather conditioning, beak trimming for birds, and organic medicated baths for puppies.',
    longDescription: 'Stress-free hygiene routines managed by trained handlers. We use premium non-toxic washes and specialized instruments for safe, aesthetic results.',
    benefits: ['Precision beak/nail reshaping', 'Infection inspection', 'Conditioning treatment', 'De-shedding massage'],
    duration: '45-90 Mins',
    estimatedPrice: '₹350 onwards'
  },
  {
    id: 'care-advice',
    name: 'Behavior & Care Training',
    icon: 'forum',
    description: 'Personalized guidance on naturalistic setup config, positive reinforcement socialization, and safe handling techniques.',
    longDescription: 'Ensure a deep, lifelong bond with your exotic addition. Minimize aggression, reduce screeches, and master premium interaction practices.',
    benefits: ['Step-by-step taming handbook', 'Enrichment game list', 'Aggression control keys', 'Tame testing guide'],
    duration: '60 Mins',
    estimatedPrice: 'Free with any purchase'
  },
  {
    id: 'tank-maintenance',
    name: 'Aquatic Ecosystem Services',
    icon: 'water_drop',
    description: 'Comprehensive cleaning, professional water quality balancing, filtration repair, and healthy flora setup design.',
    longDescription: 'Keep your freshwater, marine, or nano-reef ecosystem pristine. We verify nitrogen levels, perform vacuuming, and plant aquatic flora tailored to Angelfishes and Tetras.',
    benefits: ['Full Nitrate/Phosphate chemistry check', 'Substrate decontamination', 'Biological booster feed', 'Filter sterilizations'],
    duration: '1-3 Hours',
    estimatedPrice: '₹999 onwards'
  }
];

export const PETS_AND_PRODUCTS: PetOrProduct[] = [
  {
    id: 'macaw-1',
    name: 'Blue & Gold Macaw Parrots',
    type: 'pet',
    category: 'birds',
    categoryLabel: 'Birds',
    description: 'Extensely colorful, intelligent, and hand-fed baby Macaws with exceptional talking capabilities.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB2iZzsG5xqNz0p5F1W_0mxy5iTFN4aq44ua0jTekBZTXLV1iGa8CUFcJHulsfQHfAsZeYbjNcK0wCfptxvdn8BFx83wq59y7zBoHqZ9IPPfmYV2HGS-DoUX5cN1siX0pCYsCcaRkO_ChEh9JseMtdG4Su365R-KxZVkVssfXz5B8Ld73BzANL_t6yiESG76KThbsizdhd48xvdJe4p7EsrpgqO8-UDIhoKP-8cNTq0syUv1F3I2yYipTV_mXbvzWy5nt28MDnR46U',
    price: '₹1,50,000+',
    isAvailable: true,
    features: ['Hand-tamed', 'Extremely friendly', 'Talking training started', 'DNA Certified'],
    specs: [
      { label: 'Origin', value: 'South America' },
      { label: 'Life Span', value: '50-60 Years' },
      { label: 'Age', value: '4 Months' },
      { label: 'Diet', value: 'Nuts, Seeds, Fruits & Pellets' }
    ]
  },
  {
    id: 'lovebirds-1',
    name: 'Premium Love Birds Pair',
    type: 'pet',
    category: 'birds',
    categoryLabel: 'Birds',
    description: 'Beautiful, active, and affectionate lovebird pairs with striking green, peach, and yellow mutations.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAssJNRw8LYxfvciJY0vkYep-mRtP_a3Zt1jHtaYsL6UkaTt-lqL6lvuPrNBZIyLvSEJorauMKqZxjSLKCd5DaNWyjuEjio8eekiMDt2Vxc5wr-f3WmYGcUk9Y5fQ_HWOW3bzMu8P4m8UdDqRPrfsq7fkhKi932n5BOXhRQ_R5okR3vK38wc5wvY9UgMmeZEXKLNKSh_TL1sQq_3hZzki3wzmk_AySN8EWh5WEHZhlHnVq9sXvEE1B9ZmkcL-udUC2WJ0XmfMel5gc',
    price: '₹1,200/pair',
    isAvailable: true,
    features: ['Healthy pair', 'Lush plumage', 'Active vocalization', 'Perfect for beginner bird owners'],
    specs: [
      { label: 'Pair Status', value: 'Established Pair' },
      { label: 'Mutation', value: 'Fischer / Peach-faced' },
      { label: 'Social Speed', value: 'Fast Adapters' }
    ]
  },
  {
    id: 'puppy-golden',
    name: 'Elite Show-Class Golden Retriever',
    type: 'pet',
    category: 'puppies',
    categoryLabel: 'Puppies',
    description: 'Championship-lineage Golden Retriever puppies. Extremely friendly, playful, and outstanding head structure.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDJSMLGsDn_WU_RqrORGhZcv2geOPohrZVZle-X7sx738rYSpcZwfkHsgaAA2EjyLXr3RuY-oEZatmKkDy2BX0XDlkDByOUgnA0DcE3zGWePTJgMZ3GTIcLEvmD2rsDBf8ujiTvQ2V0Zt-lspMqOA4KADqYlrHdgfk6KxP5nADJ-7frCSUOTLIsN0hLTm2yOoyQWQLmueiOvCM5KlTaTghPL5hVkbbZz0iZXsx9bdqV1OvT-Mo1sB3dmt0FFC-kEcVg2_bWQ53rq7Q',
    price: '₹22,000+',
    isAvailable: true,
    features: ['KCI Registered Option', 'Microchipped', 'First Vaccination Done', 'Dewormed strictly'],
    specs: [
      { label: 'Breed Integrity', value: 'Heavy Bone Structure' },
      { label: 'Coat', value: 'Rich Golden Double Coat' },
      { label: 'Gender', value: 'Male & Female Available' }
    ]
  },
  {
    id: 'puppy-dachshund',
    name: 'Sausage Dachshund Miniature',
    type: 'pet',
    category: 'puppies',
    categoryLabel: 'Puppies',
    description: 'Sleek, short-legged miniature Dachshund puppies with highly alert minds and vibrant tan-black markings.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBlVpWTQKnYg_H0_j09qUV1kEATguTfU-AXAg3_CPNlaeVbnrDxunZVdtTK1WMt1ZK_TpnjmWCNGN0PyUP4fbiyEOoqvXkyzI-CUBPg8_uG1oLnh7pmiayJ3rs6Sl7FgKzr7wA7xyzUcyqCwFwg2t8myJdtLVJMqN7ZDkS8FGEuT_eB18uJikJUZsQCTFbqf_VBLl1GpbziKP4vGFKFrObfTzCLL8y0wvPsl2VSpTb5rIEbbfKOaVU5o-Kj2Hl6POvyW3DsZ9SzgGA',
    price: '₹9,500',
    isAvailable: true,
    features: ['Super active', 'Potty initial-trained', 'Pure breed standards', 'Excellent watch characteristics'],
    specs: [
      { label: 'Breed Class', value: 'Miniature Short-hair' },
      { label: 'Color Pattern', value: 'Black & Tan Solid markings' },
      { label: 'Age', value: '55 Days' }
    ]
  },
  {
    id: 'fish-angelfish',
    name: 'Pearl Platinum Angelfish',
    type: 'pet',
    category: 'aquarium',
    categoryLabel: 'Aquarium',
    description: 'Graceful platinum and striped angelfish with long trailing fins, presenting a majestically peaceful aura in your biological aquarium.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAPpdQVGJcMGug_a-N3saKQqRVbwZ8TFG6N1nrrR8naJ-rFM9hDqKFMeZnjgp1pmyY8ZJ2f08F9Pj7v3eXOQDM9LTgxbzWjh2c5bu6mtYwPSNRk2HZbIA5mCM5DJ8bTvFchqOJCx2Tk7-hdKCftoE0SKyZ0CzlzIL7AbwoGVh5bwVjsNgtVDLcsalRQFGPYbQzAt8peZl82bsydQyEqNV1LRnZBbkLE0zZE9fdgpHWWgIoIEpcr-io39tsWzxPAJLC3t6z1IgisaaI',
    price: '₹180/pair',
    isAvailable: true,
    features: ['Active swimmers', 'Disease-resistant breed', 'Stunning fin verticality', 'Well-quarantined beforehand'],
    specs: [
      { label: 'Water Temp', value: '24°C - 28°C' },
      { label: 'pH Range', value: '6.5 - 7.5' },
      { label: 'Feed Choice', value: 'Flakes & Freeze-dried blocks' }
    ]
  },
  {
    id: 'fish-neontetra',
    name: 'Glow Iridescent Neon Tetra School',
    type: 'pet',
    category: 'aquarium',
    categoryLabel: 'Aquarium',
    description: 'Schooling community tank star feature. Emits brilliant iridescent blue-red neon stripes under aquarium LED setups.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDHgiX-2KmaPSODI9q7-tgCegrT9nSTUKnPos9fmfrNjrFrKLQBTBdRP_cJfKK8WB1eVnMQ2seopeb8NleWbc0Wz_B-hZxHRRZlMo8sYgAwXfMuzKXFmHvRCXFbwfQI1aV4FJIy2DWkVrbgRdeuj85YntxRKw0U-Pa9oKoj_A3Mw4IFA4Ony6U0k0kU2NI_7Xk2rygf-6mil2EMnkUyr_Aog4Mat2lFx9Kip3kKWzT-nIA0Z18AYCpNi1dJT-jMf0ea0AAmctQlkk4',
    price: '₹350/set of 10',
    isAvailable: true,
    features: ['Densely schooling', 'Super active', 'Ideal for aquascaped tanks', 'Highly compatible with shrimp'],
    specs: [
      { label: 'Minimum School', value: '6-8 Tetras' },
      { label: 'Care Difficulty', value: 'Easy' },
      { label: 'MaxSize', value: '1.5 Inches' }
    ]
  },
  {
    id: 'hamster-syrian',
    name: 'Chubby Golden Syrian Hamster',
    type: 'pet',
    category: 'smallpets',
    categoryLabel: 'Small Pets',
    description: 'Fluffy, curious, and easily sociable hamsters. They love running on exercise wheels and collecting tunnel bedding.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBc2WoOieEfpSnAoOTyBc1uugsYTpUkERE6R_cYa9gwSB9xr4pTgnUjwjQC-vtPIlMIafn4r1oJZbm5yE5khLc2Ql40WZlZE9_YY2DKiQ27f_hk9B0RIKt5Xt0HTS2WQMBQkUYIxLqh7e_X3Pr5_eB8IWQZ4ylj25IhFj386WqwmBKBp47pylMyooKof6qavyoJ5JJHpeXQRDd23zYWM4irQTA6lCyk7DrMuCoRM7YG5YniXLV8h0uvWtZD9RtxIkFAjCwJn1sBGW0',
    price: '₹600',
    isAvailable: true,
    features: ['Kid-friendly handling soft speed', 'Perfect standalone pet', 'Bred in super-clean systems', 'Nocturnal active fun'],
    specs: [
      { label: 'Cage Size Min', value: '24" x 12"' },
      { label: 'Lifespan', value: '2-3 Years' },
      { label: 'Coat Pattern', value: 'Warm Amber Golden Satin' }
    ]
  },
  {
    id: 'food-dog-premium',
    name: 'Exotic Organic Blend Premium Dog Food',
    type: 'product',
    category: 'petfood',
    categoryLabel: 'Pet Food',
    description: 'High-protein grain-free nutrition formula for all dog breeds, supporting robust muscle mass and shiny coat growth.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDTNcUuzzx-5FHBvLHhnLb-7j-k9xIjL8IzoXFBiTfG-yZGuOYcSovvaWIl64jKkv9LnO-BHyw6TYKB8lr7gsB57PVr8lD0GtZUjsLMctxByfwuqhqhcqOSSxus79FIFnFSvBZErvtreMB6IRh-T2_R7RxUdS_ZlYuDpS1OOgmc-CRToLzRZTPUIpTcS8bQgO9hxol06bFJ1xLwigEkeIN-dB7j_lxzYwRc-Yohe4e3PwIpmR_gjZK9a7tDyOJN0WWNnHwXx9h2oSA',
    price: '₹1,450 / 3kg Bag',
    isAvailable: true,
    features: ['Grain-free formula', 'Rich in Omega 3 & 6', 'Improves digestion', 'No artificial colors'],
    specs: [
      { label: 'Flavour Profile', value: 'Real Chicken and Sweet Potato' },
      { label: 'Age Group', value: 'Puppy & Adult' },
      { label: 'Net Weight', value: '3 KG' }
    ]
  },
  {
    id: 'food-cat-premium',
    name: 'Fortified Core Nutrition Premium Cat Food',
    type: 'product',
    category: 'petfood',
    categoryLabel: 'Pet Food',
    description: 'Delicious real seafood recipe with key taurine extracts for premium eye, cardiac, and urinary tract wellness.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDkA_AsM4DOZ5sve14ziYhR3rUeOV9uRH4jkj6IYoVptxllwFVmTEW1oa61-UmpKeVXssjtBoHsDtTa0ih4Nh6imc8p5LvZDOH9s_5bsPZreq5Tut2FyNszG80fLiWztwKbKIaBzp2tsOSjwvwxMcTSFWPS7rT3FlaH0dZfDTZtAhI4-32AbU33vHLYPDdL2ChlEaeAsSS6PolVCrB0fn8dLiAZ4PaPK_Ytq7Rue9OdLgEtMQATo9u8DECkeFXTBK1sULa5-J9x9Nw',
    price: '₹1,200 / 2kg Bag',
    isAvailable: true,
    features: ['Real Salmon & Tuna', 'Hairball control tech', 'Taurine enriched', 'Extremely tasty for picky cats'],
    specs: [
      { label: 'Urinary Health', value: 'Controlled pH levels' },
      { label: 'Life Phase', value: 'All Cat Life Stages' },
      { label: 'Net Weight', value: '2 KG' }
    ]
  },
  {
    id: 'accessory-dog-collar',
    name: 'Rugged Stitch Handcrafted Leather Dog Collar',
    type: 'product',
    category: 'accessories',
    categoryLabel: 'Accessories',
    description: 'Ultra-tough scarlet red genuine leather collar with rust-proof solid metal d-rings and heavy-duty buckles.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB6ieF_cjMHC1NS1mCJBb-7CrUwH-l8K5QX1dKTifVBY6N4gezxh9lyh0hTbtOM98J3eYR_--HW4uv3D2p1lbi-hg5clFV5BjojVT1U2q4eIpds7M0UhMfMnkq2nTosWtMfUVQtdMtR_vHDEprT1Yljf0cO67KOJD3jhzjYDUW6aC3HR9Lj0YYbUG1RvsruCo8ZZUJukXP4QiqtU-AaQtL1R4IqE3hR6N-gBcQdDuphlu5kcEqMEr7pgMfZwovWUVSkWxgsVNdoSuk',
    price: '₹590',
    isAvailable: true,
    features: ['Genuine heavy-grain leather', 'Double-stitched durability', 'Adjustable size', 'Name tag clip built-in'],
    specs: [
      { label: 'Color', value: 'Crimson Scarlet' },
      { label: 'Width Size', value: '1.2 Inches thick' },
      { label: 'Fitting Range', value: '14" to 22" Neck circumference' }
    ]
  },
  {
    id: 'accessory-toy-rope',
    name: 'Heavy cotton multi-knot rope toy',
    type: 'product',
    category: 'accessories',
    categoryLabel: 'Accessories',
    description: 'Perfect interactive dental flossing tug toy, tightly braided with non-toxic cotton and multi-colored threads for hours of dog playtime.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBeNwFUPu63chf4P_mueSoulBMoweF7U0ImX2sQUN7GXkNdJo2Yc4rO_f35NDDjZSmMsD0dlhmd06iBXIWArJMeVOEC0rNP34o_iT5yxWm9d5PukVcVVS5gunk2sR5HUf4hGsqAaFYeQKWmC8pA5g2F4vCuOjp1u4L1SXuliXeNoiqkFmWT7X-ls5gW-uaU1D3SaMHxPq3GdaKLTJ9i7N7_nx-RdTRVwZNEvVXUZhmKWVPRjd9rbnR7Pc_NxQC2JVqPBArJeYPzXuU',
    price: '₹220',
    isAvailable: true,
    features: ['100% Raw Cotton', 'Gently massages gums/teeth', 'Machine washable', 'Extreme chew threshold'],
    specs: [
      { label: 'Length', value: '18 Inches' },
      { label: 'Knots', value: '3 Heavy Solid Knots' },
      { label: 'Toxicity', value: 'Chemical & Lead Free' }
    ]
  },
  {
    id: 'accessory-playstand',
    name: 'Multi-Perch Enrichment Play Gym',
    type: 'product',
    category: 'accessories',
    categoryLabel: 'Accessories',
    description: 'Interactive natural pinewood play stand with dynamic steps, ladders, dangling bells, and stainless steel feeding bowls.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB4uioLMRI1XjgyfM01Lymrb-fq61ONjoq0AzjdlD-a090AwFXNa3bZIJpS-OlEhDvj9oBrBTnL4fqWn40uJ-dtv3SIW5Chebbl5OQBqAkBPeZ-0kjFlwmQkSJrmU5O9edbXj_hLxIukXHmfbgUC_loMj_McgpZme-yT6oEdKNz53ocV63iPaN5lkL-PaQHZFSIexWBpJP4WsLIuknoVhSXpIWw0K8G2ACiHw2RkOXdNcZMXbXFWNXeIwFJ6Xy_W0jTes86VgsK1uw',
    price: '₹1,850',
    isAvailable: true,
    features: ['Chemical-free natural Pinewood', 'Provides great mental exercise', 'Removable bottom waste tray', 'Integrated treat bowl holders'],
    specs: [
      { label: 'Dimensions', value: '16"L x 12"W x 18"H' },
      { label: 'Appropriate for', value: 'Cockatiels, Conures, Lovebirds, Budgies' },
      { label: 'Mount Style', value: 'Tabletop standalone design' }
    ]
  },
  {
    id: 'medicine-vitamins',
    name: 'SuperAvian Fortified Vitamin & Mineral Drops',
    type: 'product',
    category: 'medicines',
    categoryLabel: 'Medicines',
    description: 'Essential liquid multivitamin drops to mix in drinking water, supporting spectacular feather growth, defense systems, and bright plumage coloring.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCin5XofHEreDzrNuqdSK7rY5GvS9xOxeqWbHMLfJeo1kglqG9QPLWJ11eDS97_JULjphYjZKwUP7mySq-GZvqPM0fnvj52LkrHf5a61KaHwrCX-V6jl8m5x7PnNd5g_-UfPZb3cz3Opm5mQ1-wGSEX_LnUgjGwW1XjS58UYEk0rcP6Xm1dPocNRdpKNL3_x_MtW9o591pusFH1pKmw3vxzkH342Id0o4wUPnPbNlHDtu0-AKU7bbLVXb9aHPlSrxnGT52d1hPScGU',
    price: '₹280',
    isAvailable: true,
    features: ['High concentration drops', 'Supplies Vit A, D3, E, and B-Complex', 'Enhances egg-laying robustness', 'Counters molt stress'],
    specs: [
      { label: 'Volume', value: '30ml Dropper Bottle' },
      { label: 'Serving Scale', value: '3 drops per 50ml water' },
      { label: 'Target Pets', value: 'All cage birds & ornamentals' }
    ]
  },
  {
    id: 'medicine-dewormer',
    name: 'VetGuard Canine Deworming Tablets',
    type: 'product',
    category: 'medicines',
    categoryLabel: 'Medicines',
    description: 'A veterinarian-trusted broad-spectrum wormer designed to eradicate tapeworms, roundworms, hookworms, and whipworms efficiently in dogs.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBWIH5E-Fb0Gx7q6O_YqX8_z7MQSfyR6rHrT0av7XneLLWRf-0TQv6JzEiVbfxxaKjM9cnm5RsSk7CX8_NzQwdSWNb7h5y9QWldHkG7xGPRLpF3GKbaIw3I3FITej0VaTQtVnFWha2LCwtYfT05PV-3raIImwCB_KVlshICqXY_mIqkV84QBne8Exo2TnT80EGhDHyqPmwaRF_jJmSlVJZGqY58_lL3eM024EFzjrBn8nh2iGw2dJtLi6cvZy2H4Gglot6yJ9yJnhg',
    price: '₹450 / 4 Tabs Pack',
    isAvailable: true,
    features: ['Single-dose clinically proven', 'Pill score marks for correct weighing', 'Highly digestible for sensitive bellies', 'Keeps puppies sound & fat'],
    specs: [
      { label: 'Active Ingredients', value: 'Praziquantel & Pyrantel Pamoate' },
      { label: 'Dose Formula', value: '1 Tab per 10kg body weight' },
      { label: 'Pack Count', value: '4 Scored Tablets' }
    ]
  }
];
