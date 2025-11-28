
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { WebTemplate, DefaultCategories, AccessLevel, Inquiry, User, PricingPlan, CartItem, Order, Invoice, Page, ChatbotConfig, SiteSettings, Package, ToastMessage, CustomizationOptions, OrderItemDetails, CheckoutDetails, Review } from './types';
import { initializeChat } from './services/geminiService';
import { useLocalStorage } from './hooks/useLocalStorage';
import Home from './pages/Home';
import TemplateDetails from './pages/TemplateDetails';
import AdminDashboard from './pages/AdminDashboard';
import Wishlist from './pages/Wishlist';
import CustomizationWizard from './pages/CustomizationWizard';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import UserDashboard from './pages/UserDashboard';
import Auth from './pages/Auth';
import PublicLivePreview from './pages/PublicLivePreview';
import About from './pages/About';
import Contact from './pages/Contact';
import Blog from './pages/Blog';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import HowItWorks from './pages/HowItWorks';
import DynamicPage from './pages/DynamicPage';
import License from './pages/License';
import ChatBot from './components/ChatBot';
import ToastContainer from './components/Toast';
import { Layout, ShoppingCart, Shield, Heart, User as UserIcon, LogOut } from 'lucide-react';

// --- MOCK DATABASE INITIAL VALUES ---
// (Keeping all existing mock data like INITIAL_PACKAGES, INITIAL_TEMPLATES...)
const INITIAL_PACKAGES: Package[] = [
  {
    id: 'plan-basic',
    name: 'Template Only',
    description: 'Get the source code and standard license.',
    basePrice: 0,
    billingPeriod: 'one-time',
    features: [{name: 'Source Code', included: true}, {name: 'Documentation', included: true}, {name: '6 Months Support', included: true}],
    isRecommended: false,
    templatePriceKey: 'basePrice'
  },
  {
    id: 'plan-dev',
    name: 'Develop For Me',
    description: 'We install and customize it for you.',
    basePrice: 0,
    billingPeriod: 'one-time',
    features: [{name: 'Everything in Basic', included: true}, {name: 'Installation', included: true}, {name: 'Logo Customization', included: true}, {name: '1 Year Support', included: true}],
    isRecommended: true,
    templatePriceKey: 'devPrice'
  },
  {
    id: 'plan-pro',
    name: 'Fully Managed',
    description: 'Hosting, Maintenance, and AI included.',
    basePrice: 0,
    billingPeriod: 'yearly',
    features: [{name: 'Fully Developed Site', included: true}, {name: 'Premium Hosting', included: true}, {name: 'AI Chatbot', included: true}, {name: 'SEO Optimization', included: true}],
    isRecommended: false,
    templatePriceKey: 'fullServicePrice'
  }
];

const INITIAL_TEMPLATES: WebTemplate[] = [
  {
    id: '1',
    title: 'Lumina E-Commerce',
    slug: 'lumina-ecommerce',
    category: DefaultCategories.ECOMMERCE,
    shortDescription: 'A high-conversion, fast e-commerce template for modern brands.',
    fullDescription: 'Lumina is a versatile e-commerce template designed to drive sales. It features a fully responsive design, integrated shopping cart, product filtering, and a seamless checkout experience. Built with React and Next.js, it offers superior performance and SEO benefits.',
    status: 'Published',
    featured: true,
    colors: ['#4f46e5', '#1e293b'],
    features: ['Dark Mode', 'SEO Optimized', 'Payment Gateway', 'Product Filters'],
    sales: 1240,
    rating: 4.9,
    createdDate: '2023-01-15',
    updatedDate: '2023-10-20',
    media: {
      mainPreviewUrl: 'https://picsum.photos/800/600?random=1',
      screenshots: ['https://picsum.photos/800/600?random=101', 'https://picsum.photos/800/600?random=102'],
      liveDemoUrl: 'https://example.com/demo/lumina',
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      fileAttachments: [
        { name: 'Documentation.pdf', url: '#', type: 'Documentation' }
      ]
    },
    technologies: {
      framework: 'React',
      version: '18.0',
      compatibility: ['Chrome', 'Firefox', 'Safari', 'Edge'],
      dependencies: ['Next.js', 'Stripe', 'Tailwind CSS', 'Framer Motion'],
      requiredPlugins: ['Node.js >= 16'],
      fileStructure: 'src/\n  components/\n  pages/\n  styles/\npublic/\npackage.json'
    },
    pricing: {
      basePrice: 29,
      devPrice: 59,
      fullServicePrice: 150,
      currency: 'USD',
      packageInclusions: {
        basic: ['Source Code', 'Documentation'],
        dev: ['Installation', 'Basic Customization'],
        full: ['Hosting', 'Maintenance', 'AI Bot']
      }
    },
    seo: {
      metaTitle: 'Lumina - Premium E-Commerce React Template',
      metaDescription: 'Boost your sales with Lumina.',
      keywords: ['ecommerce', 'react', 'template', 'shop'],
      ogImage: 'https://picsum.photos/800/600?random=1',
      canonicalUrl: 'https://templatenest.com/templates/lumina-ecommerce'
    },
    advanced: {
      customCss: '',
      customJs: '',
      accessControl: ['USER', 'ADMIN', 'GUEST'],
      relatedTemplates: ['2', '3']
    },
    workflowHistory: [
      { id: 'ev1', stage: 'Draft', actor: 'System', comment: 'Template created', timestamp: '2023-01-15' },
      { id: 'ev2', stage: 'Published', actor: 'Admin User', comment: 'Approved for launch', timestamp: '2023-01-16' }
    ],
    files: [
      { name: 'index.html', size: 1024, type: 'html', path: '/src/index.html', uploadedAt: '2023-01-15' },
      { name: 'style.css', size: 2048, type: 'css', path: '/src/style.css', uploadedAt: '2023-01-15' }
    ]
  },
  {
    id: '2',
    title: 'Vertex Portfolio',
    slug: 'vertex-portfolio',
    category: DefaultCategories.PORTFOLIO,
    shortDescription: 'Minimalist portfolio for creative professionals.',
    fullDescription: 'Showcase your work with stunning grid layouts and animations. Vertex is designed for photographers, designers, and artists who want a portfolio that stands out.',
    status: 'Published',
    featured: false,
    colors: ['#000000', '#ffffff'],
    features: ['Animations', 'Gallery', 'Contact Form', 'Masonry Layout'],
    sales: 850,
    rating: 4.7,
    createdDate: '2023-02-10',
    updatedDate: '2023-09-05',
    media: {
      mainPreviewUrl: 'https://picsum.photos/800/600?random=2',
      screenshots: ['https://picsum.photos/800/600?random=103'],
      liveDemoUrl: '#'
    },
    technologies: {
      framework: 'Vue.js',
      version: '3.0',
      compatibility: ['Chrome', 'Firefox', 'Safari'],
      dependencies: ['Tailwind CSS', 'GSAP']
    },
    pricing: {
      basePrice: 29,
      devPrice: 59,
      fullServicePrice: 150,
      currency: 'USD'
    },
    seo: {
      metaTitle: 'Vertex - Creative Portfolio Template',
      metaDescription: 'Best portfolio template for creatives.',
      keywords: ['portfolio', 'creative', 'vue']
    },
    advanced: {
      accessControl: ['USER', 'ADMIN', 'GUEST']
    },
    workflowHistory: [],
    files: []
  },
  {
    id: '3',
    title: 'Nexus SaaS Dashboard',
    slug: 'nexus-saas',
    category: DefaultCategories.SAAS,
    shortDescription: 'Complete admin dashboard kit with charts and auth pages.',
    fullDescription: 'Nexus provides a comprehensive suite of UI components for building robust SaaS applications. Includes authentication flows, data tables, charts, and user management screens.',
    status: 'Published',
    featured: true,
    colors: ['#3b82f6', '#f3f4f6'],
    features: ['Authentication', 'Charts', 'Data Tables', 'Dark Mode'],
    sales: 2100,
    rating: 4.8,
    createdDate: '2023-03-01',
    updatedDate: '2023-10-15',
    media: {
      mainPreviewUrl: 'https://picsum.photos/800/600?random=3',
      screenshots: [],
      liveDemoUrl: '#'
    },
    technologies: {
      framework: 'React',
      version: '18',
      compatibility: ['All Modern Browsers'],
      dependencies: ['Recharts', 'Firebase', 'MUI']
    },
    pricing: {
      basePrice: 39,
      devPrice: 79,
      fullServicePrice: 199,
      currency: 'USD'
    },
    seo: {
      metaTitle: 'Nexus - SaaS Dashboard Kit',
      metaDescription: 'Accelerate your SaaS development.',
      keywords: ['dashboard', 'admin', 'saas']
    },
    advanced: {
      accessControl: ['USER', 'ADMIN', 'GUEST']
    },
    workflowHistory: [],
    files: []
  },
  {
    id: '4',
    title: 'EduPro Learning',
    slug: 'edupro-lms',
    category: DefaultCategories.EDUCATION,
    shortDescription: 'LMS template for online courses and schools.',
    fullDescription: 'Build your online school with EduPro. Features include video course player, student progress tracking, quizzes, and instructor dashboards.',
    status: 'Published',
    featured: false,
    colors: ['#10b981', '#ffffff'],
    features: ['Video Player', 'User Profiles', 'Quiz System', 'Certificates'],
    sales: 540,
    rating: 4.6,
    createdDate: '2023-04-12',
    updatedDate: '2023-08-20',
    media: {
      mainPreviewUrl: 'https://picsum.photos/800/600?random=4',
      screenshots: [],
      liveDemoUrl: '#'
    },
    technologies: {
      framework: 'React',
      version: '18',
      compatibility: ['Chrome', 'Safari'],
      dependencies: ['Node.js', 'MongoDB', 'Express']
    },
    pricing: {
      basePrice: 35,
      devPrice: 75,
      fullServicePrice: 160,
      currency: 'USD'
    },
    seo: {
      metaTitle: 'EduPro - Online Learning Platform Template',
      metaDescription: 'Launch your online course today.',
      keywords: ['education', 'lms', 'course']
    },
    workflowHistory: [],
    files: []
  },
  {
    id: '5',
    title: 'Corporate Rise',
    slug: 'corporate-rise',
    category: DefaultCategories.BUSINESS,
    shortDescription: 'Professional business theme for agencies.',
    fullDescription: 'Establish trust with Corporate Rise. A clean, professional design tailored for law firms, consultancies, and corporate agencies.',
    status: 'Published',
    featured: false,
    colors: ['#1e3a8a', '#fbbf24'],
    features: ['Blog Support', 'SEO Optimized', 'Newsletter', 'Service Pages'],
    sales: 900,
    rating: 4.5,
    createdDate: '2023-05-05',
    updatedDate: '2023-09-10',
    media: {
      mainPreviewUrl: 'https://picsum.photos/800/600?random=5',
      screenshots: [],
      liveDemoUrl: '#'
    },
    technologies: {
      framework: 'HTML5',
      compatibility: ['IE11', 'Chrome', 'Firefox'],
      dependencies: ['Sass', 'Bootstrap 5', 'jQuery']
    },
    pricing: {
      basePrice: 25,
      devPrice: 50,
      fullServicePrice: 130,
      currency: 'USD'
    },
    seo: {
      metaTitle: 'Corporate Rise - Business Template',
      metaDescription: 'Professional corporate website template.',
      keywords: ['business', 'corporate', 'agency']
    },
    workflowHistory: [],
    files: []
  },
  {
    id: '6',
    title: 'BlogStream',
    slug: 'blogstream',
    category: DefaultCategories.BLOG,
    shortDescription: 'Clean and readable blog template.',
    fullDescription: 'A content-first blog template focusing on readability and typography. Includes category filtering, author archives, and related posts.',
    status: 'Draft',
    featured: false,
    colors: ['#ec4899', '#fdf2f8'],
    features: ['SEO Optimized', 'Newsletter', 'Dark Mode', 'Reading Time'],
    sales: 420,
    rating: 4.8,
    createdDate: '2023-06-15',
    updatedDate: '2023-06-15',
    media: {
      mainPreviewUrl: 'https://picsum.photos/800/600?random=6',
      screenshots: [],
      liveDemoUrl: '#'
    },
    technologies: {
      framework: 'Next.js',
      version: '13',
      compatibility: ['Modern Browsers'],
      dependencies: ['Tailwind CSS', 'Markdown']
    },
    pricing: {
      basePrice: 19,
      devPrice: 49,
      fullServicePrice: 120,
      currency: 'USD'
    },
    seo: {
      metaTitle: 'BlogStream - Personal Blog Theme',
      metaDescription: 'Start your blog in minutes.',
      keywords: ['blog', 'writing', 'minimal']
    },
    workflowHistory: [
      { id: 'w1', stage: 'Draft', actor: 'Designer', comment: 'Initial draft created', timestamp: '2023-06-15' }
    ],
    files: []
  },
  {
    id: '7',
    title: 'AdminPro v5',
    slug: 'adminpro-v5',
    category: DefaultCategories.ADMIN,
    shortDescription: 'Comprehensive admin dashboard template.',
    fullDescription: 'The ultimate admin template. Comes with 100+ components, 5 dashboard layouts, and multiple color themes.',
    status: 'Published',
    featured: true,
    colors: ['#1976d2', '#424242'],
    features: ['RTL Support', 'Multi-Language', 'Charts', 'Kanban Board'],
    sales: 1500,
    rating: 4.9,
    createdDate: '2023-01-01',
    updatedDate: '2023-11-01',
    media: {
      mainPreviewUrl: 'https://picsum.photos/800/600?random=7',
      screenshots: [],
      liveDemoUrl: '#'
    },
    technologies: {
      framework: 'React',
      version: '18',
      compatibility: ['Chrome', 'Edge'],
      dependencies: ['Material UI', 'Redux']
    },
    pricing: {
      basePrice: 45,
      devPrice: 85,
      fullServicePrice: 180,
      currency: 'USD'
    },
    seo: {
      metaTitle: 'AdminPro - Material UI Dashboard',
      metaDescription: 'Best selling admin template.',
      keywords: ['admin', 'dashboard', 'mui']
    },
    workflowHistory: [],
    files: []
  },
  {
    id: '8',
    title: 'StartUp Landing',
    slug: 'startup-landing',
    category: DefaultCategories.LANDING,
    shortDescription: 'High converting landing page for apps.',
    fullDescription: 'Launch your product with style. This landing page template is optimized for conversion with clear CTAs, pricing tables, and testimonial sections.',
    status: 'Published',
    featured: false,
    colors: ['#6366f1', '#111827'],
    features: ['Fast Loading', 'A/B Testing Ready', 'Scroll Animations', 'Pricing Tables'],
    sales: 3000,
    rating: 4.6,
    createdDate: '2023-07-20',
    updatedDate: '2023-10-01',
    media: {
      mainPreviewUrl: 'https://picsum.photos/800/600?random=8',
      screenshots: [],
      liveDemoUrl: '#'
    },
    technologies: {
      framework: 'HTML',
      compatibility: ['All Browsers'],
      dependencies: ['Tailwind CSS', 'Alpine.js']
    },
    pricing: {
      basePrice: 15,
      devPrice: 35,
      fullServicePrice: 100,
      currency: 'USD'
    },
    seo: {
      metaTitle: 'StartUp - App Landing Page',
      metaDescription: 'High conversion landing page.',
      keywords: ['landing page', 'startup', 'app']
    },
    workflowHistory: [],
    files: []
  }
];

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const AppContent: React.FC = () => {
  // Persistence using custom hook
  const [templates, setTemplates] = useLocalStorage<WebTemplate[]>('templates', INITIAL_TEMPLATES);
  const [packages, setPackages] = useLocalStorage<Package[]>('packages', INITIAL_PACKAGES);
  const [categories, setCategories] = useLocalStorage<string[]>('categories', Object.values(DefaultCategories));
  const [inquiries, setInquiries] = useLocalStorage<Inquiry[]>('inquiries', [
    { id: '101', userEmail: 'john@example.com', message: 'Do you offer installation for WordPress?', date: '2023-10-25', status: 'Pending' },
  ]);
  const [orders, setOrders] = useLocalStorage<Order[]>('orders', []);
  const [invoices, setInvoices] = useLocalStorage<Invoice[]>('invoices', []);
  const [pages, setPages] = useLocalStorage<Page[]>('pages', [
    { id: 'pg1', title: 'Privacy Policy', slug: 'privacy', status: 'Published', lastUpdated: '2023-09-15', content: '<h1>Privacy Policy</h1><p>We value your privacy...</p>' },
    { id: 'pg2', title: 'Terms of Service', slug: 'terms', status: 'Published', lastUpdated: '2023-09-15', content: '<h1>Terms of Service</h1><p>By using this site...</p>' },
  ]);
  const [cart, setCart] = useLocalStorage<CartItem[]>('cart', []);
  const [savedItems, setSavedItems] = useLocalStorage<CartItem[]>('savedItems', []);
  const [users, setUsers] = useLocalStorage<User[]>('users', [
    { id: 'u1', name: 'Demo User', email: 'user@demo.com', role: AccessLevel.USER, wishlist: [], status: 'Active', registeredDate: '2023-01-01', phone: '123-456-7890' },
    { id: 'u2', name: 'Admin User', email: 'admin@demo.com', role: AccessLevel.ADMIN, wishlist: [], status: 'Active', registeredDate: '2023-01-01', phone: '987-654-3210' },
    { id: 'u3', name: 'System Admin', email: 'admin@templatehub.com', role: AccessLevel.ADMIN, wishlist: [], status: 'Active', registeredDate: '2023-01-01', phone: '555-555-5555' },
    { id: 'u4', name: 'Valued Customer', email: 'customer@templatehub.com', role: AccessLevel.USER, wishlist: [], status: 'Active', registeredDate: '2023-11-01', phone: '111-222-3333' }
  ]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  
  // NEW: Reviews state
  const [reviews, setReviews] = useLocalStorage<Record<string, Review[]>>('reviews', {});

  // Notifications
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast = (type: 'success' | 'error' | 'info', message: string) => {
    const id = Date.now().toString();
    setToasts(prev => [...prev, { id, type, message }]);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Listen for storage errors
  useEffect(() => {
    const handleStorageError = (e: any) => {
      showToast('error', `Storage full! Could not save data for '${e.detail}'. Please try removing some items or uploading smaller images.`);
    };
    window.addEventListener('storage-error', handleStorageError);
    return () => window.removeEventListener('storage-error', handleStorageError);
  }, []);

  // Settings
  const [chatbotConfig, setChatbotConfig] = useLocalStorage<ChatbotConfig>('chatbotConfig', {
    apiKey: '',
    model: 'gemini-2.5-flash',
    temperature: 0.7,
    systemPrompt: 'You are a helpful assistant.',
    isActive: true
  });
  const [siteSettings, setSiteSettings] = useLocalStorage<SiteSettings>('siteSettings', {
    siteName: 'TemplateNest',
    supportEmail: 'support@templatenest.com',
    currency: 'USD',
    paymentGateway: 'Stripe',
    maintenanceMode: false,
    smtpHost: '',
    smtpPort: 587,
    smtpUser: '',
    smtpPassword: '',
    smtpEncryption: 'TLS'
  });

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    initializeChat(templates);
  }, [templates]);

  // Auth restore
  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) setCurrentUser(JSON.parse(savedUser));
  }, []);

  const handleLogin = (email: string, password?: string) => {
    const user = users.find(u => u.email === email);
    
    if (email === 'admin@templatehub.com') {
      if (password !== 'admin123') {
        showToast('error', 'Invalid password for admin account.');
        return;
      }
    }

    if (email === 'customer@templatehub.com') {
      if (password !== 'customer123') {
        showToast('error', 'Invalid password for customer account.');
        return;
      }
    }

    if (user) {
      setCurrentUser(user);
      localStorage.setItem('currentUser', JSON.stringify(user));
      showToast('success', `Welcome back, ${user.name}!`);
      navigate('/');
    } else {
      showToast('error', 'User not found. Please sign up or use demo credentials.');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
    showToast('info', 'Logged out successfully');
    navigate('/');
  };

  const updateUserProfile = (updatedUser: User) => {
    setUsers(users.map(u => u.id === updatedUser.id ? updatedUser : u));
    setCurrentUser(updatedUser);
    localStorage.setItem('currentUser', JSON.stringify(updatedUser));
    showToast('success', 'Profile updated successfully');
  };

  const addUser = (newUser: User) => {
    setUsers([...users, newUser]);
    showToast('success', 'User created successfully');
  };

  // Handlers
  const addToCart = (template: WebTemplate, plan: PricingPlan, customization?: CustomizationOptions) => {
    setCart([...cart, { templateId: template.id, planId: plan.id, customization }]);
    showToast('success', `${template.title} added to cart!`);
  };

  const removeFromCart = (index: number) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
    showToast('info', 'Item removed from cart');
  };

  const saveForLater = (index: number) => {
    const item = cart[index];
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
    setSavedItems([...savedItems, item]);
    showToast('success', 'Item saved for later');
  };

  const moveToCart = (index: number) => {
    const item = savedItems[index];
    const newSaved = [...savedItems];
    newSaved.splice(index, 1);
    setSavedItems(newSaved);
    setCart([...cart, item]);
    showToast('success', 'Moved back to cart');
  };

  const removeFromSaved = (index: number) => {
    const newSaved = [...savedItems];
    newSaved.splice(index, 1);
    setSavedItems(newSaved);
    showToast('info', 'Item removed from wishlist');
  };

  const placeOrder = (orderDetails: CheckoutDetails) => {
    // Map cart items (templateId reference) to full OrderItemDetails including customizations
    const orderItems: OrderItemDetails[] = orderDetails.items.map((i: CartItem) => {
      const t = templates.find(temp => temp.id === i.templateId);
      const p = packages.find(pkg => pkg.id === i.planId);
      
      let price = 0;
      if (t && p) {
         if (p.templatePriceKey && t.pricing[p.templatePriceKey]) {
            price = t.pricing[p.templatePriceKey];
         } else {
            price = p.basePrice;
         }
      }

      return {
        templateId: i.templateId,
        templateName: t ? t.title : 'Unknown Template',
        planName: p ? p.name : 'Unknown Plan',
        price: price,
        customization: i.customization
      };
    });

    const newOrder: Order = {
      id: `ORD-${Date.now()}`,
      customerId: currentUser ? currentUser.id : 'guest',
      customerName: orderDetails.customerName,
      customerEmail: orderDetails.email,
      items: orderItems,
      totalAmount: orderDetails.amount,
      status: 'Processing', // Start as processing so admin can see it
      date: new Date().toISOString().split('T')[0],
      paymentMethod: 'Credit Card',
      adminNotes: '',
      deliverables: []
    };

    const newInvoice: Invoice = {
      id: `INV-${Date.now()}`,
      orderId: newOrder.id,
      customerName: newOrder.customerName,
      amount: newOrder.totalAmount,
      issueDate: newOrder.date,
      dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      status: 'Paid'
    };

    setOrders([newOrder, ...orders]);
    setInvoices([newInvoice, ...invoices]);
    setCart([]);
    showToast('success', 'Order placed successfully! Check your email.');
  };

  const toggleWishlist = (templateId: string) => {
    if (!currentUser) return showToast('error', 'Please login to use wishlist');
    const exists = currentUser.wishlist.includes(templateId);
    const newWishlist = exists 
      ? currentUser.wishlist.filter(id => id !== templateId)
      : [...currentUser.wishlist, templateId];
    
    const updatedUser = { ...currentUser, wishlist: newWishlist };
    setCurrentUser(updatedUser);
    setUsers(users.map(u => u.id === updatedUser.id ? updatedUser : u));
    localStorage.setItem('currentUser', JSON.stringify(updatedUser));
    showToast(exists ? 'info' : 'success', exists ? 'Removed from wishlist' : 'Added to wishlist');
  };

  const handleAddReview = (templateId: string, review: Omit<Review, 'id' | 'date' | 'verifiedPurchase'>) => {
    const newReview: Review = {
      ...review,
      id: `rev-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      verifiedPurchase: true // Mock verified
    };
    
    setReviews(prev => ({
      ...prev,
      [templateId]: [...(prev[templateId] || []), newReview]
    }));
    
    showToast('success', 'Review submitted successfully!');
  };

  // Admin Handlers
  const updateTemplate = (updated: WebTemplate) => {
    setTemplates(templates.map(t => t.id === updated.id ? updated : t));
    showToast('success', 'Template updated');
  };

  const addTemplate = (newTemplate: WebTemplate) => {
    setTemplates([...templates, newTemplate]);
    showToast('success', 'Template created');
  }

  const deleteTemplate = (id: string) => {
    setTemplates(templates.filter(t => t.id !== id));
    showToast('info', 'Template deleted');
  };

  const updateCategory = (newCategories: string[]) => {
    setCategories(newCategories);
    showToast('success', 'Categories updated');
  };

  const updateUser = (updated: User) => {
    setUsers(users.map(u => u.id === updated.id ? updated : u));
    showToast('success', 'User updated');
  };

  const deleteUser = (id: string) => {
    setUsers(users.filter(u => u.id !== id));
    showToast('info', 'User deleted');
  };

  const updateOrder = (updated: Order) => {
    const isCompleted = updated.status === 'Completed' && orders.find(o => o.id === updated.id)?.status !== 'Completed';
    const hasNewNotes = updated.adminNotes && updated.adminNotes !== orders.find(o => o.id === updated.id)?.adminNotes;

    if (isCompleted || hasNewNotes) {
      showToast('success', `Email notification sent to client: ${updated.customerEmail}`);
    }

    setOrders(orders.map(o => o.id === updated.id ? updated : o));
    showToast('success', 'Order updated');
  };

  const updateInvoice = (updated: Invoice) => {
    setInvoices(invoices.map(i => i.id === updated.id ? updated : i));
    showToast('success', 'Invoice updated');
  };

  const updatePage = (updated: Page) => {
    setPages(pages.map(p => p.id === updated.id ? updated : p));
    showToast('success', 'Page updated');
  };

  const addPage = (newPage: Page) => {
    setPages([...pages, newPage]);
    showToast('success', 'Page created');
  };

  const deletePage = (id: string) => {
    setPages(pages.filter(p => p.id !== id));
    showToast('info', 'Page deleted');
  };

  const addPackage = (pkg: Package) => {
    setPackages([...packages, pkg]);
    showToast('success', 'Package added');
  };

  const updatePackage = (updated: Package) => {
    setPackages(packages.map(p => p.id === updated.id ? updated : p));
    showToast('success', 'Package updated');
  };

  const deletePackage = (id: string) => {
    setPackages(packages.filter(p => p.id !== id));
    showToast('info', 'Package deleted');
  };

  return (
    <div className="flex flex-col min-h-screen font-sans text-slate-900">
      <ScrollToTop />
      <ToastContainer toasts={toasts} removeToast={removeToast} />
      
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-16 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-indigo-700">
            <Layout className="fill-current" />
            <span>{siteSettings.siteName}</span>
          </Link>

          <div className="flex items-center gap-6">
            <Link to="/" className="text-slate-600 hover:text-indigo-600 font-medium hidden md:block">Marketplace</Link>
            <Link to="/about" className="text-slate-600 hover:text-indigo-600 font-medium hidden md:block">About</Link>
            <Link to="/services" className="text-slate-600 hover:text-indigo-600 font-medium hidden md:block">Services</Link>
            
            {currentUser && (
               <Link to="/wishlist" className="relative text-slate-600 hover:text-indigo-600">
                 <Heart size={22} className={currentUser.wishlist.length > 0 ? "fill-red-500 text-red-500" : ""} />
               </Link>
            )}
            <Link to="/cart" className="relative text-slate-600 hover:text-indigo-600">
              <ShoppingCart size={22} />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold">
                  {cart.length}
                </span>
              )}
            </Link>
            
            <div className="h-6 w-px bg-slate-300 mx-2 hidden md:block"></div>

            {currentUser ? (
              <div className="flex items-center gap-4">
                 {currentUser.role === AccessLevel.ADMIN && (
                   <Link to="/admin" className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold transition-colors bg-indigo-100 text-indigo-700">
                      <Shield size={14} /> Admin
                   </Link>
                 )}
                 <Link to="/dashboard" className="flex items-center gap-2 text-sm text-slate-700 font-medium hover:text-indigo-600">
                    <UserIcon size={18} /> Hi, {currentUser.name.split(' ')[0]}
                 </Link>
                 <button onClick={handleLogout} className="text-slate-400 hover:text-slate-600">
                    <LogOut size={18} />
                 </button>
              </div>
            ) : (
              <Link to="/auth" className="bg-indigo-600 text-white px-5 py-2 rounded-full font-medium text-sm hover:bg-indigo-700 transition">
                Sign In
              </Link>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow pt-16">
        <Routes>
          <Route path="/" element={
            <Home 
              templates={templates} 
              categories={categories}
              wishlist={currentUser?.wishlist || []}
              onToggleWishlist={toggleWishlist}
            />
          } />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/auth" element={<Auth onLogin={handleLogin} />} />
          <Route path="/page/:slug" element={<DynamicPage pages={pages} />} />
          <Route path="/license" element={<License />} />
          <Route path="/cart" element={
            <Cart 
              cart={cart} 
              removeFromCart={removeFromCart} 
              savedItems={savedItems}
              saveForLater={saveForLater}
              moveToCart={moveToCart}
              removeFromSaved={removeFromSaved}
              packages={packages}
              templates={templates} 
            />
          } />
          <Route path="/checkout" element={
            <Checkout 
              cart={cart} 
              onPlaceOrder={placeOrder} 
              packages={packages} 
              templates={templates} 
            />
          } />
          <Route path="/dashboard" element={
            currentUser ? <UserDashboard user={currentUser} orders={orders} onUpdateProfile={updateUserProfile} /> : <Auth onLogin={handleLogin} />
          } />
          <Route path="/wishlist" element={
            <Wishlist 
              templates={templates} 
              wishlist={currentUser?.wishlist || []} 
              onToggleWishlist={toggleWishlist} 
            />
          } />
          <Route path="/template/:id" element={
            <TemplateDetails 
              templates={templates} 
              packages={packages}
              addToCart={addToCart} 
              wishlist={currentUser?.wishlist || []}
              onToggleWishlist={toggleWishlist}
              reviews={reviews}
              onAddReview={handleAddReview}
            />
          } />
          <Route path="/customize/:id" element={
            <CustomizationWizard 
              templates={templates} 
              packages={packages}
              addToCart={addToCart} 
            />
          } />
          <Route path="/live-preview/:id" element={
            <PublicLivePreview 
              templates={templates} 
              addToCart={addToCart}
            />
          } />
          <Route path="/admin" element={
            currentUser?.role === AccessLevel.ADMIN 
              ? <AdminDashboard 
                  templates={templates} 
                  categories={categories}
                  users={users}
                  orders={orders}
                  invoices={invoices}
                  inquiries={inquiries} 
                  pages={pages}
                  packages={packages}
                  chatbotConfig={chatbotConfig}
                  siteSettings={siteSettings}
                  updateTemplate={updateTemplate} 
                  addTemplate={addTemplate}
                  deleteTemplate={deleteTemplate} 
                  updateCategory={updateCategory}
                  updateUser={updateUser}
                  deleteUser={deleteUser}
                  addUser={addUser}
                  updateOrder={updateOrder}
                  updateInvoice={updateInvoice}
                  updatePage={updatePage}
                  addPage={addPage}
                  deletePage={deletePage}
                  addPackage={addPackage}
                  updatePackage={updatePackage}
                  deletePackage={deletePackage}
                  setChatbotConfig={setChatbotConfig}
                  setSiteSettings={setSiteSettings}
                />
              : <div className="p-20 text-center text-red-500 font-bold">Access Denied.</div>
          } />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-white text-lg font-bold mb-4 flex items-center gap-2">
              <Layout size={20} /> {siteSettings.siteName}
            </h3>
            <p className="text-sm">Empowering developers and businesses with premium, scalable web solutions since 2024.</p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Marketplace</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-white">All Templates</Link></li>
              <li><Link to="/?category=E-Commerce" className="hover:text-white">E-Commerce</Link></li>
              <li><Link to="/?category=SaaS" className="hover:text-white">SaaS Kits</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/services" className="hover:text-white">Custom Development</Link></li>
              <li><Link to="/services" className="hover:text-white">Managed Hosting</Link></li>
              <li><Link to="/services" className="hover:text-white">AI Integration</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="hover:text-white">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
              <li><Link to="/blog" className="hover:text-white">Blog</Link></li>
              <li><Link to="/license" className="hover:text-white">License</Link></li>
              {pages.filter(p => p.status === 'Published').map(p => (
                <li key={p.id}>
                  <Link to={`/page/${p.slug}`} className="hover:text-white">{p.title}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-slate-800 text-center text-xs">
          © 2024 {siteSettings.siteName} Inc. All rights reserved.
        </div>
      </footer>

      {/* Floating ChatBot - Only show if not in admin */}
      {location.pathname !== '/admin' && <ChatBot />}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <AppContent />
    </HashRouter>
  );
};

export default App;
