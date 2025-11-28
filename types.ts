
export enum DefaultCategories {
  ECOMMERCE = 'E-Commerce',
  BUSINESS = 'Business',
  PORTFOLIO = 'Portfolio',
  BLOG = 'Blog',
  EDUCATION = 'Education',
  SAAS = 'SaaS',
  ADMIN = 'Admin & Dashboard',
  BOOTSTRAP = 'Bootstrap 5',
  MATERIAL = 'Material UI',
  TAILWIND = 'Tailwind CSS',
  LANDING = 'Landing Pages',
}

export enum AccessLevel {
  USER = 'USER',
  ADMIN = 'ADMIN',
}

export interface PricingPlan {
  id: string;
  name: string;
  price: number;
  period?: string; // e.g., "per year"
  features: string[];
  isRecommended?: boolean;
}

// --- NEW ADVANCED INTERFACES ---

export type TemplateStatus = 'Draft' | 'Review' | 'Approval' | 'Published' | 'Archived';

export interface FileAttachment {
  name: string;
  url: string;
  type: 'Documentation' | 'Source' | 'Other';
  uploadedAt?: string;
}

export interface TemplateFile {
  name: string;
  size: number;
  type: string; // 'html' | 'css' | 'js' | 'image' | 'folder'
  path: string;
  uploadedAt: string;
}

export interface MediaConfig {
  mainPreviewUrl: string;
  screenshots: string[];
  liveDemoUrl: string;
  videoUrl?: string;
  fileAttachments?: FileAttachment[];
}

export interface TechnicalSpecs {
  framework: string; // e.g., 'React', 'Vue'
  version?: string;
  compatibility: string[]; // e.g., ['Chrome', 'Firefox']
  dependencies: string[]; // e.g., ['Tailwind', 'Framer Motion']
  requiredPlugins?: string[];
  fileStructure?: string; // JSON string or text description
}

export interface PackageInclusions {
  basic: string[];
  dev: string[];
  full: string[];
}

export interface PricingConfig {
  basePrice: number;
  devPrice: number;
  fullServicePrice: number;
  currency: string;
  isOnSale?: boolean;
  salePrice?: number;
  packageInclusions?: PackageInclusions;
}

export interface SEOConfig {
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  ogImage?: string;
  canonicalUrl?: string;
}

export interface AdvancedConfig {
  customCss?: string;
  customJs?: string;
  accessControl?: string[]; // Roles that can access: 'USER', 'ADMIN', 'GUEST'
  relatedTemplates?: string[]; // IDs of related templates
}

export interface WorkflowEvent {
  id: string;
  stage: TemplateStatus;
  actor: string;
  comment: string;
  timestamp: string;
  isEscalation?: boolean;
}

export interface Review {
  id: string;
  user: string;
  rating: number; // 1-5
  comment: string;
  date: string;
  verifiedPurchase: boolean;
}

export interface WebTemplate {
  id: string;
  title: string;
  slug: string;
  category: string;
  
  // Content
  shortDescription: string;
  fullDescription: string; // HTML/Markdown support
  features: string[];
  colors: string[]; // Primary palette

  // Advanced Configurations
  status: TemplateStatus;
  featured: boolean;
  media: MediaConfig;
  technologies: TechnicalSpecs;
  pricing: PricingConfig;
  seo: SEOConfig;
  advanced?: AdvancedConfig;
  workflowHistory: WorkflowEvent[];
  files?: TemplateFile[];

  // Metrics
  sales: number;
  rating: number;
  reviews?: Review[]; // New field
  createdDate: string;
  updatedDate: string;
}

// --- PACKAGE MANAGEMENT TYPES ---
export interface PackageFeature {
  name: string;
  included: boolean;
}

export interface Package {
  id: string;
  name: string;
  description: string;
  basePrice: number; // Fallback price if not mapped to template
  billingPeriod: 'one-time' | 'monthly' | 'yearly';
  features: PackageFeature[];
  isRecommended: boolean;
  // If set, this package uses the template's specific price field
  templatePriceKey?: 'basePrice' | 'devPrice' | 'fullServicePrice';
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: AccessLevel;
  wishlist: string[];
  status: 'Active' | 'Inactive';
  registeredDate: string;
}

export interface Inquiry {
  id: string;
  userEmail: string;
  message: string;
  date: string;
  status: 'Pending' | 'Resolved';
}

export interface CustomizationOptions {
  logo: string | null;
  colors: { name: string; primary: string; secondary: string };
  font: { name: string; value: string };
}

export interface CartItem {
  templateId: string; // Changed from full object to ID to save storage
  planId: string; // Refers to Package.id
  customization?: CustomizationOptions;
}

// Detailed Item for Order History (snapshot of purchase)
export interface OrderItemDetails {
  templateId: string;
  templateName: string;
  planName: string;
  price: number;
  customization?: CustomizationOptions;
}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  items: OrderItemDetails[];
  totalAmount: number;
  status: 'Pending' | 'Processing' | 'Completed' | 'Refunded';
  date: string;
  paymentMethod?: string;
  
  // Communication & Deliverables
  adminNotes?: string;
  deliverables?: FileAttachment[];
}

// Type used in checkout process
export interface CheckoutDetails {
  customerName: string;
  email: string;
  amount: number;
  items: CartItem[];
}

export interface Invoice {
  id: string;
  orderId: string;
  customerName: string;
  amount: number;
  issueDate: string;
  dueDate: string;
  status: 'Paid' | 'Unpaid' | 'Overdue';
}

export interface Page {
  id: string;
  title: string;
  slug: string;
  status: 'Published' | 'Draft';
  lastUpdated: string;
  content: string; // HTML or JSON
}

export interface ChatbotConfig {
  apiKey: string;
  model: string;
  temperature: number;
  systemPrompt: string;
  isActive: boolean;
}

export interface SiteSettings {
  siteName: string;
  supportEmail: string;
  currency: string;
  paymentGateway: 'Stripe' | 'PayPal';
  maintenanceMode: boolean;
  smtpHost?: string;
  smtpPort?: number;
  smtpUser?: string;
  smtpPassword?: string;
  smtpEncryption?: string;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}
