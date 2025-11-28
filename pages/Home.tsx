
import React, { useState, useEffect, useRef } from 'react';
import { WebTemplate } from '../types';
import TemplateCard from '../components/TemplateCard';
import { Search, ChevronDown, X, Check, Filter } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface HomeProps {
  templates: WebTemplate[];
  categories: string[];
  wishlist: string[];
  onToggleWishlist: (id: string) => void;
}

const FilterDropdown = ({ 
  label, 
  type, 
  options, 
  filters,
  handleFilterChange,
  activeDropdown,
  setActiveDropdown,
  setFilters,
  renderOption 
}: { 
  label: string, 
  type: string, 
  options: string[] | any[], 
  filters: any,
  handleFilterChange: (type: string, value: any) => void,
  activeDropdown: string | null,
  setActiveDropdown: (type: string | null) => void,
  setFilters: any,
  renderOption?: (opt: any, isSelected: boolean) => React.ReactNode 
}) => {
  const isActive = activeDropdown === type;
  const selectedCount = Array.isArray(filters[type]) ? filters[type].length : (filters[type] ? 1 : 0);

  return (
    <div className="relative">
      <button
        onClick={() => setActiveDropdown(isActive ? null : type)}
        className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-medium transition-all whitespace-nowrap bg-white text-black ${
          isActive || selectedCount > 0
            ? 'border-indigo-600 text-indigo-700 bg-indigo-50' 
            : 'border-slate-300 text-slate-700 hover:border-slate-400'
        }`}
      >
        {label}
        {selectedCount > 0 && type !== 'priceRange' && (
          <span className="bg-indigo-600 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full">
            {selectedCount}
          </span>
        )}
        <ChevronDown size={16} className={`transition-transform ${isActive ? 'rotate-180' : ''}`} />
      </button>

      {isActive && (
        <div className="absolute top-full mt-2 left-0 w-64 bg-white rounded-xl shadow-xl border border-slate-200 z-[100] p-2 animate-in fade-in zoom-in-95 duration-200">
          <div className="max-h-64 overflow-y-auto custom-scrollbar p-1">
            {options.map((option, idx) => {
              const isSelected = Array.isArray(filters[type]) 
                ? filters[type].includes(option)
                : filters[type] === option;
                
              return (
                <div 
                  key={idx} 
                  onClick={() => handleFilterChange(type, option)}
                  className="cursor-pointer"
                >
                  {renderOption ? renderOption(option, isSelected) : (
                    <div className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors ${isSelected ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-slate-700 hover:bg-slate-50'}`}>
                      <span>{option}</span>
                      {isSelected && <Check size={14} />}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <div className="border-t border-slate-100 mt-2 pt-2 flex justify-end">
            <button 
              onClick={() => setFilters((prev: any) => ({ ...prev, [type]: Array.isArray(prev[type]) ? [] : null }))}
              className="text-xs text-slate-500 hover:text-red-500 px-2 py-1"
            >
              Clear
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const Home: React.FC<HomeProps> = ({ templates, categories, wishlist, onToggleWishlist }) => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    categories: [] as string[],
    technologies: [] as string[],
    features: [] as string[],
    colors: [] as string[],
    priceRange: null as string | null, // 'Under $30', '$30 - $60', '$60+'
    minRating: null as number | null
  });
  
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const SLIDE_DURATION = 6000;
  
  const heroSlides = [
    {
      id: 1,
      category: "E-COMMERCE",
      title: "Lumina Fashion Store",
      subtitle: "Next-gen shopping experience with React 18",
      meta: "Next.js • Stripe • Tailwind",
      image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop",
      link: "/?category=E-Commerce"
    },
    {
      id: 2,
      category: "SAAS DASHBOARD",
      title: "Nexus Admin Kit",
      subtitle: "Complete analytics suite for enterprise",
      meta: "Material UI • Recharts • Dark Mode",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
      link: "/?category=SaaS"
    },
    {
      id: 3,
      category: "PORTFOLIO",
      title: "Vertex Creative",
      subtitle: "Showcase your work in stunning detail",
      meta: "GSAP Animations • WebGL • 3D",
      image: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2000&auto=format&fit=crop",
      link: "/?category=Portfolio"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, SLIDE_DURATION);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const allTechnologies = Array.from(new Set(templates.flatMap(t => [t.technologies.framework, ...t.technologies.dependencies]))) as string[];
  const allFeatures = Array.from(new Set(templates.flatMap(t => t.features || []))) as string[];
  const allColors = Array.from(new Set(templates.flatMap(t => t.colors || []))) as string[];
  const priceRanges = ['Under $30', '$30 - $60', '$60+'];
  const ratings = [4, 4.5, 4.8];

  const handleFilterChange = (type: string, value: any) => {
    setFilters((prev: any) => {
      if (type === 'priceRange' || type === 'minRating') {
        return { ...prev, [type]: prev[type] === value ? null : value };
      }
      const current = prev[type as keyof typeof filters] as string[];
      const updated = current.includes(value)
        ? current.filter((item: string) => item !== value)
        : [...current, value];
      return { ...prev, [type]: updated };
    });
  };

  const filteredTemplates = templates.filter(t => {
    const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          t.shortDescription.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = filters.categories.length === 0 || filters.categories.includes(t.category);
    const matchesTech = filters.technologies.length === 0 || 
                        filters.technologies.includes(t.technologies.framework) ||
                        t.technologies.dependencies.some(tech => filters.technologies.includes(tech));

    const matchesFeatures = filters.features.length === 0 || (t.features && t.features.some(feat => filters.features.includes(feat)));
    const matchesColor = filters.colors.length === 0 || (t.colors && t.colors.some(col => filters.colors.includes(col)));

    let matchesPrice = true;
    if (filters.priceRange) {
      if (filters.priceRange === 'Under $30') matchesPrice = t.pricing.basePrice < 30;
      else if (filters.priceRange === '$30 - $60') matchesPrice = t.pricing.basePrice >= 30 && t.pricing.basePrice <= 60;
      else if (filters.priceRange === '$60+') matchesPrice = t.pricing.basePrice > 60;
    }

    let matchesRating = true;
    if (filters.minRating) {
      matchesRating = t.rating >= filters.minRating;
    }

    return matchesSearch && matchesCategory && matchesTech && matchesFeatures && matchesColor && matchesPrice && matchesRating;
  });

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Cinematic Hero Slider */}
      <div className="relative h-[85vh] min-h-[600px] bg-black text-white overflow-hidden top-0">
        {heroSlides.map((slide, index) => (
          <div 
            key={slide.id}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100 z-10 scale-100' : 'opacity-0 z-0 scale-105'
            }`}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent z-10"></div>
            <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 z-20 flex flex-col justify-center px-6 lg:px-20 pb-32">
              <div className="max-w-4xl animate-in fade-in slide-in-from-left-10 duration-700">
                <span className="bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded tracking-widest uppercase mb-4 inline-block">{slide.category}</span>
                <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-4 tracking-tight">{slide.title}</h1>
                <p className="text-xl md:text-2xl text-slate-300 font-light mb-10 max-w-2xl">{slide.subtitle}</p>
                <button onClick={() => navigate(slide.link)} className="bg-indigo-600 hover:bg-indigo-700 text-white px-10 py-4 rounded-full font-bold text-sm tracking-wider uppercase transition-all shadow-lg">Explore Template</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Filter Toolbar */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 mb-8" ref={dropdownRef}>
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            <div className="relative w-full lg:w-80 flex-shrink-0">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
               <input 
                 type="text" 
                 placeholder="Search..." 
                 value={searchQuery}
                 onChange={(e) => setSearchQuery(e.target.value)}
                 className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none bg-slate-50 text-black"
               />
            </div>

            <div className="flex items-center gap-2 w-full flex-wrap lg:flex-nowrap">
              <div className="flex items-center gap-2 text-sm text-slate-500 mr-2 whitespace-nowrap hidden xl:flex">
                <Filter size={16} /> Filters:
              </div>

              <FilterDropdown 
                label="Categories" 
                type="categories" 
                options={categories} 
                filters={filters}
                handleFilterChange={handleFilterChange}
                activeDropdown={activeDropdown}
                setActiveDropdown={setActiveDropdown}
                setFilters={setFilters}
              />

              <FilterDropdown 
                label="Price" 
                type="priceRange" 
                options={priceRanges} 
                filters={filters}
                handleFilterChange={handleFilterChange}
                activeDropdown={activeDropdown}
                setActiveDropdown={setActiveDropdown}
                setFilters={setFilters}
              />

              <FilterDropdown 
                label="Rating" 
                type="minRating" 
                options={ratings} 
                filters={filters}
                handleFilterChange={handleFilterChange}
                activeDropdown={activeDropdown}
                setActiveDropdown={setActiveDropdown}
                setFilters={setFilters}
                renderOption={(rating, isSelected) => (
                   <div className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${isSelected ? 'bg-indigo-50 text-indigo-700' : 'hover:bg-slate-50'}`}>
                     <span>{rating}+ Stars</span>
                   </div>
                )}
              />

              <FilterDropdown 
                label="Tech" 
                type="technologies" 
                options={allTechnologies} 
                filters={filters}
                handleFilterChange={handleFilterChange}
                activeDropdown={activeDropdown}
                setActiveDropdown={setActiveDropdown}
                setFilters={setFilters}
              />

              <FilterDropdown 
                label="Features" 
                type="features" 
                options={allFeatures} 
                filters={filters}
                handleFilterChange={handleFilterChange}
                activeDropdown={activeDropdown}
                setActiveDropdown={setActiveDropdown}
                setFilters={setFilters}
              />

              <FilterDropdown 
                label="Colors" 
                type="colors" 
                options={allColors}
                filters={filters}
                handleFilterChange={handleFilterChange}
                activeDropdown={activeDropdown}
                setActiveDropdown={setActiveDropdown}
                setFilters={setFilters}
                renderOption={(color, isSelected) => (
                  <div className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${isSelected ? 'bg-indigo-50' : 'hover:bg-slate-50'}`}>
                    <div className="w-4 h-4 rounded-full border border-slate-200" style={{ backgroundColor: color }}></div>
                    <span className="capitalize">{color}</span>
                    {isSelected && <Check size={14} className="ml-auto text-indigo-600" />}
                  </div>
                )}
              />

              {(filters.categories.length > 0 || filters.technologies.length > 0 || filters.features.length > 0 || filters.colors.length > 0 || filters.priceRange || filters.minRating || searchQuery) && (
                <button 
                  onClick={() => {
                    setFilters({ categories: [], technologies: [], features: [], colors: [], priceRange: null, minRating: null });
                    setSearchQuery('');
                  }}
                  className="flex items-center gap-1 text-sm text-slate-500 hover:text-red-600 transition-colors ml-auto whitespace-nowrap"
                >
                  <X size={16} /> Clear
                </button>
              )}
            </div>
          </div>
        </div>

        {filteredTemplates.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 pb-12">
            {filteredTemplates.map((template) => (
              <TemplateCard 
                key={template.id} 
                template={template} 
                isWishlisted={wishlist.includes(template.id)}
                onToggleWishlist={onToggleWishlist}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-xl border border-slate-200">
            <h3 className="text-xl font-bold text-slate-800">No results found</h3>
            <p className="text-slate-500">Try adjusting your filters.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
