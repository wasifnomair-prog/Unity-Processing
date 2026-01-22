import { Droplets, Scissors, FlaskConical } from 'lucide-react';
import { Stat, Capability, Product, Tab } from './types';

export const STATS: Stat[] = [
  { id: '1', value: '30+', label: 'Years Experience' },
  { id: '2', value: '50M+', label: 'Meters Annually' },
  { id: '3', value: '40+', label: 'Countries Served' },
  { id: '4', value: '99.8%', label: 'Quality Rating' },
];

export const CAPABILITIES: Capability[] = [
  {
    id: 'dyeing',
    title: 'Dyeing & Finishing',
    description: 'State-of-the-art continuous dyeing ranges ensuring vibrant, consistent color fastness across millions of meters.',
    imageUrl: 'https://i.postimg.cc/5NcryMK9/textiledyeingmachine.jpg', 
    Icon: Droplets,
  },
  {
    id: 'cutting',
    title: 'Precision Cutting',
    description: 'Automated laser cutting systems delivering millimeter-precision for complex patterns and high-volume consistency.',
    imageUrl: 'https://images.unsplash.com/photo-1738162837330-9257f938463c?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    Icon: Scissors,
  },
  {
    id: 'testing',
    title: 'Quality Lab Testing',
    description: 'In-house ISO certified laboratories testing for shrinkage, tensile strength, and color matching.',
    imageUrl: 'https://images.unsplash.com/photo-1707934517789-bfba682a5c31?q=80&w=1167&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    Icon: FlaskConical,
  },
];

export const PRODUCT_TABS: Tab[] = [
  { id: 'bed-linen', label: 'Bed Linen' },
  { id: 'kitchen-linen', label: 'Kitchen Linen' },
  { id: 'towels', label: 'Towels' },
  { id: 'dyeing-processing', label: 'Dyeing' },
  { id: 'cutting', label: 'Cutting' },
];

export const PRODUCTS: Record<string, Product> = {
  'bed-linen': {
    id: 'p1',
    category: 'Bed Linen',
    title: 'Luxury Hotel Collection',
    description: 'Engineered for the world’s finest hotels, our bed linen collection combines durability with an ultra-soft hand feel. Utilizing advanced weaving techniques to ensure breathability and longevity.',
    materials: '100% Giza Egyptian Cotton & Superior Pima Blends',
    rangeTags: ['Fitted Sheets', 'Flat Sheets', 'Duvet Covers', 'Pillowcases'],
    specs: [
      { id: 's1', text: '100% Long-Staple Cotton' },
      { id: 's2', text: 'OEKO-TEX Standard 100 Certified' },
      { id: 's3', text: '200 - 1000 Thread Count Options' },
      { id: 's4', text: 'Mercerized Easy-Care Finish' },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1617325247661-675ab4b64ae2?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  'kitchen-linen': {
    id: 'p2',
    category: 'Kitchen Linen',
    title: 'Premium Kitchen & Table Linen',
    description: 'Durable, high-absorbency textiles designed for professional and home kitchens. Our kitchen range combines functionality with elegant design, featuring heat-resistant and stain-release finishes.',
    materials: '100% Cotton & Poly-Cotton Blends',
    rangeTags: ['Aprons', 'Tea Towels', 'Oven Mitts', 'Tablecloths'],
    specs: [
      { id: 's1', text: '100% Cotton & Poly-Cotton Blends' },
      { id: 's2', text: 'Vat Dyed for Bleach Resistance' },
      { id: 's3', text: 'Reinforced Stitching for Longevity' },
      { id: 's4', text: 'GSM range: 180 - 250' },
    ],
    imageUrl: 'https://i.postimg.cc/wxNJqKsm/RHS-Spring-Floral-Ulster-Weavers-product-range.jpg',
  },
  'towels': {
    id: 'p3',
    category: 'Towels',
    title: 'Spa & Wellness Soft-Touch',
    description: 'Plush, high-GSM towels designed for maximum absorption and softness. Our unique twisting process creates a voluminous pile that remains soft wash after wash.',
    materials: '100% Turkish Cotton & Bamboo Blends',
    rangeTags: ['Bath Towels', 'Hand Towels', 'Bath Mats', 'Robes'],
    specs: [
      { id: 's1', text: '600 - 900 GSM Weight' },
      { id: 's2', text: 'Zero-Twist Yarn Technology' },
      { id: 's3', text: 'Anti-Microbial Treatment Available' },
      { id: 's4', text: 'Quick-Dry Weave Construction' },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1523471826770-c437b4636fe6?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  'dyeing-processing': {
    id: 'p4',
    category: 'Dyeing',
    title: 'Industrial Scale Fabric Dyeing',
    description: 'State-of-the-art continuous and batch dyeing solutions for a wide range of fabrics. We specialize in high-color fastness and eco-friendly processing for global apparel and home textile brands.',
    materials: 'Cotton, Polyester, Viscose, Tencel & Blends',
    rangeTags: ['Continuous Dyeing', 'Jet Dyeing', 'Pad Batch', 'Finishing'],
    specs: [
      { id: 's1', text: 'Reactive, Vat, and Disperse Dyeing' },
      { id: 's2', text: 'OEKO-TEX Standard 100 Compliant' },
      { id: 's3', text: 'Automated Color Matching (DataColor Technology)' },
      { id: 's4', text: 'Daily Capacity: 100,000+ Meters' },
    ],
    imageUrl: 'https://i.postimg.cc/MTcmydKQ/1.jpg',
  },
  'cutting': {
    id: 'p5',
    category: 'Precision Cutting',
    title: 'Precision Automated Cutting Services',
    description: 'Utilizing advanced CAD/CAM technology and automated laser cutting systems to ensure 100% accuracy in pattern grading and fabric utilization. Our cutting facility is optimized for high-volume production with minimal wastage.',
    materials: 'Woven, Knits, Non-Woven & Technical Fabrics',
    rangeTags: ['Computerized Nesting', 'Laser Cutting', 'Die Cutting', 'Pattern Grading'],
    specs: [
      { id: 's1', text: 'Computerized Pattern Nesting' },
      { id: 's2', text: 'Zero-Defect Precision' },
      { id: 's3', text: 'Capacity for 50k+ pieces/day' },
      { id: 's4', text: 'Multi-layer fabric cutting' },
    ],
    imageUrl: 'https://i.postimg.cc/wTS5ph2K/download.jpg',
  },
};