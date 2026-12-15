// 'use client'
// import Link from 'next/link'
// import { useState } from 'react'

// import { StrapiService, StrapiServiceCategory, StrapiMainModule, StrapiServiceSubcategory } from '@/lib/strapi'

// export function Navbar({ 
//   mainModules = [],
//   categories = [],
//   subcategories = [],
//   services = []
// }: { 
//   mainModules?: StrapiMainModule[],
//   categories?: StrapiServiceCategory[],
//   subcategories?: StrapiServiceSubcategory[],
//   services?: StrapiService[] 
// }) {
//   const [open, setOpen] = useState(false)
//   const [activeMainModuleId, setActiveMainModuleId] = useState<number | null>(null)
//   const [activeCategoryId, setActiveCategoryId] = useState<number | null>(null)
//   const [activeSubcategoryId, setActiveSubcategoryId] = useState<number | null>(null)
//   const [activeServiceId, setActiveServiceId] = useState<number | null>(null)

//   // Fallback mock data if the Strapi database is empty (or blocked by 401 error)
//   const safeMainModules = mainModules.length > 0 ? mainModules : [{ id: 1, title: 'Mock Module' } as any];
//   const safeCategories = categories.length > 0 ? categories : [{ id: 1, mainModule: { id: 1 }, title: '1.2 Direct Tax Services' } as any];
//   const safeSubcategories = subcategories.length > 0 ? subcategories : [{ id: 1, category: { id: 1 }, title: '1.1.1 GST Services' } as any];
//   const safeServices = services.length > 0 ? services : [
//     { id: 1, subcategory: { id: 1 }, title: 'GST Registration & Filing', slug: 'gst-registration' } as any,
//     { id: 2, subcategory: { id: 1 }, title: 'Company Incorporation', slug: 'company-incorporation' } as any
//   ];

//   // 1. Resolve Active Main Module
//   const activeMainModule = safeMainModules.find(m => m.id === activeMainModuleId) || safeMainModules[0] || null;

//   // 2. Dynamically filter Categories that belong to the Active Main Module
//   const activeCategories = safeCategories.filter(c => c.mainModule?.id === activeMainModule?.id);
//   const activeCategory = activeCategories.find(c => c.id === activeCategoryId) || activeCategories[0] || null;

//   // 3. Dynamically filter Subcategories that belong to the Active Category
//   const activeSubcategories = safeSubcategories.filter(s => s.category?.id === activeCategory?.id);
//   const activeSubcategory = activeSubcategories.find(s => s.id === activeSubcategoryId) || activeSubcategories[0] || null;

//   // 4. Dynamically filter Services that belong to the Active Subcategory
//   const activeServices = safeServices.filter(s => s.subcategory?.id === activeSubcategory?.id);
//   const activeService = activeServices.find(s => s.id === activeServiceId) || activeServices[0] || null;

//   return (
//     <header className="fixed w-full top-0 z-50 bg-[#f8f9fa] border-b border-gray-200 shadow-sm">
//       <div className="max-w-[1400px] mx-auto py-3 flex items-center justify-between px-4 lg:px-8">

//         {/* Left: Logo */}
//         <div className="flex items-center">
//           <Link href="/" className="flex flex-col items-center">
//             <div className="text-brand-dark text-xl lg:text-[22px] font-serif leading-none tracking-wide flex items-center">
//               <span>RITESH</span>
//               <span className="relative flex items-center justify-center w-[20px] h-[24px] mx-[3px] -mt-[2px]">
//                 <svg viewBox="0 0 24 24" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
//                   <path d="M12 2 L3 22" stroke="#F19020" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
//                   <path d="M12 2 L21 22" stroke="#003B49" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
//                 </svg>
//               </span>
//               <span>RORA &</span>
//             </div>
//             <div className="text-brand-dark text-xl lg:text-[22px] font-serif leading-none tracking-wide mt-1.5">
//               ASSOCIATES
//             </div>
//             <div className="w-full h-[1px] bg-[#F19020] mt-2 mb-1.5 opacity-60"></div>
//             <div className="text-[#F19020] text-[9px] lg:text-[10px] tracking-[0.15em] uppercase font-medium">
//               Chartered Accountants
//             </div>
//           </Link>
//         </div>

//         {/* Mobile menu button */}
//         <button
//           className="lg:hidden text-brand-dark p-2 hover:bg-gray-200 rounded-md transition-colors ml-auto"
//           onClick={() => setOpen(!open)}
//           aria-label="Toggle menu"
//         >
//           <svg width="24" height="24" viewBox="0 0 24 24">
//             <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
//           </svg>
//         </button>

//         {/* Middle: Search Bar (Desktop) */}
//         <div className="hidden lg:flex items-center flex-1 max-w-[400px] ml-12 xl:ml-20">
//           <div className="relative w-full">
//             <svg
//               width="18" height="18" viewBox="0 0 24 24"
//               className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
//             >
//               <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.5" fill="none" />
//               <path d="M20 20l-3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
//             </svg>
//             <input
//               type="text"
//               placeholder="Pages..."
//               className="w-full h-[42px] pl-12 pr-4 bg-transparent border border-gray-400 rounded-full text-sm text-brand-dark placeholder-gray-400 focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-shadow"
//             />
//           </div>
//         </div>

//         {/* Right: Nav Links (Desktop) */}
//         <nav className="hidden lg:flex items-center gap-5 xl:gap-8 ml-auto">
//           <Link href="/" className="text-slate-600 hover:text-brand-dark transition-colors text-[15px]">Home</Link>
//           <Link href="/about" className="text-slate-600 hover:text-brand-dark transition-colors text-[15px]">About</Link>

//           {/* Services Dropdown */}
//           <div className="relative group">
//             <Link href="/services" className="text-slate-600 group-hover:text-brand-dark transition-colors text-[15px] flex items-center gap-1 py-4">
//               Services
//               <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:rotate-180"><path d="M6 9l6 6 6-6" /></svg>
//             </Link>

//             <div className="absolute left-1/2 -translate-x-1/2 top-full w-[1100px] max-w-[95vw] bg-white border border-gray-100 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 translate-y-2 group-hover:translate-y-0 z-50">
//               <div className="flex h-[450px]">
//                 {/* Column 1: Main Modules */}
//                 <div className="w-1/4 bg-white border-r border-gray-100 flex flex-col pt-6">
//                   <div className="px-6 mb-4 text-[13px] font-bold text-gray-400 tracking-wider uppercase bg-gray-100 mx-4 py-2 rounded">
//                     MAIN MODULES
//                   </div>
//                   <div className="flex-1 overflow-y-auto pb-4">
//                     {safeMainModules.map((module, mIdx) => {
//                       const isActive = activeMainModule?.id === module.id;
//                       return (
//                         <div
//                           key={module.id || mIdx}
//                           onMouseEnter={() => {
//                             setActiveMainModuleId(module.id);
//                             setActiveCategoryId(null);
//                             setActiveSubcategoryId(null);
//                             setActiveServiceId(null);
//                           }}
//                           className={`mx-4 px-4 py-2.5 mb-1 cursor-pointer flex justify-between items-center rounded transition-colors duration-200 ${isActive ? 'bg-gray-800 text-white font-medium' : 'text-gray-700 hover:bg-gray-50'}`}
//                         >
//                           <span className="text-[14px] truncate pr-2">{module.title}</span>
//                           <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={`flex-shrink-0 transition-opacity ${isActive ? 'opacity-100' : 'opacity-0'}`}><path d="M9 18l6-6-6-6" /></svg>
//                         </div>
//                       )
//                     })}
//                   </div>
//                 </div>

//                 {/* Column 2: Categories */}
//                 <div className="w-1/4 bg-white border-r border-gray-100 flex flex-col pt-6">
//                   <div className="px-6 mb-4 text-[13px] font-bold text-gray-400 tracking-wider uppercase bg-gray-100 mx-4 py-2 rounded">
//                     CATEGORIES
//                   </div>
//                   <div className="flex-1 overflow-y-auto pb-4">
//                     {activeCategories.map((cat, cIdx) => {
//                       const isActive = activeCategory?.id === cat.id;
//                       return (
//                         <div
//                           key={cat.id || cIdx}
//                           onMouseEnter={() => {
//                             setActiveCategoryId(cat.id);
//                             setActiveSubcategoryId(null);
//                             setActiveServiceId(null);
//                           }}
//                           className={`mx-4 px-4 py-2.5 mb-1 cursor-pointer flex justify-between items-center rounded transition-colors duration-200 ${isActive ? 'bg-[#e53e3e] text-white font-medium' : 'text-gray-700 hover:bg-gray-50'}`}
//                         >
//                           <span className="text-[14px] truncate pr-2">{cat.title}</span>
//                           <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={`flex-shrink-0 transition-opacity ${isActive ? 'opacity-100' : 'opacity-0'}`}><path d="M9 18l6-6-6-6" /></svg>
//                         </div>
//                       )
//                     })}
//                     {activeCategories.length === 0 && (
//                       <div className="px-8 text-gray-400 text-sm italic">No categories</div>
//                     )}
//                   </div>
//                 </div>

//                 {/* Column 3: Subcategories */}
//                 <div className="w-1/4 bg-white border-r border-gray-100 flex flex-col pt-6">
//                   <div className="px-6 mb-4 text-[13px] font-bold text-gray-400 tracking-wider uppercase bg-gray-100 mx-4 py-2 rounded">
//                     SUBCATEGORIES
//                   </div>
//                   <div className="flex-1 overflow-y-auto pb-4">
//                     {activeSubcategories.map((sub, sIdx) => {
//                       const isActive = activeSubcategory?.id === sub.id;
//                       return (
//                         <div
//                           key={sub.id || sIdx}
//                           onMouseEnter={() => {
//                             setActiveSubcategoryId(sub.id);
//                             setActiveServiceId(null);
//                           }}
//                           className={`mx-4 px-4 py-2.5 mb-1 cursor-pointer flex justify-between items-center rounded transition-colors duration-200 ${isActive ? 'bg-[#e53e3e] text-white font-medium' : 'text-gray-700 hover:bg-gray-50'}`}
//                         >
//                           <span className="text-[14px] truncate pr-2">{sub.title}</span>
//                           <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={`flex-shrink-0 transition-opacity ${isActive ? 'opacity-100' : 'opacity-0'}`}><path d="M9 18l6-6-6-6" /></svg>
//                         </div>
//                       )
//                     })}
//                     {activeSubcategories.length === 0 && (
//                       <div className="px-8 text-gray-400 text-sm italic">No subcategories</div>
//                     )}
//                   </div>
//                 </div>

//                 {/* Column 4: Services */}
//                 <div className="w-1/4 bg-white flex flex-col pt-6">
//                   <div className="px-6 mb-4 text-[13px] font-bold text-gray-400 tracking-wider uppercase bg-gray-100 mx-4 py-2 rounded">
//                     SERVICES
//                   </div>
//                   <div className="flex-1 overflow-y-auto pb-4">
//                     {activeServices.map((srv, sIdx) => {
//                       const isActive = activeService?.id === srv.id;
//                       return (
//                         <div
//                           key={srv.id || sIdx}
//                           onMouseEnter={() => setActiveServiceId(srv.id)}
//                           className={`mx-4 px-4 py-2.5 mb-1 cursor-pointer flex justify-between items-center rounded transition-all duration-200 ${isActive ? 'bg-[#f28e2b] text-white font-medium border border-black shadow-[2px_2px_0px_rgba(0,0,0,1)]' : 'text-gray-700 hover:bg-gray-50'}`}
//                         >
//                           <Link href={`/services/${srv.slug}`} className="w-full text-[14px] truncate block">
//                             {srv.title}
//                           </Link>
//                         </div>
//                       )
//                     })}
//                     {activeServices.length === 0 && (
//                       <div className="px-8 text-gray-400 text-sm italic">No services</div>
//                     )}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>

//       <Link href="/blog" className="text-slate-600 hover:text-brand-dark transition-colors text-[15px]">Blog</Link>
//           <Link href="/pricing" className="text-slate-600 hover:text-brand-dark transition-colors text-[15px]">Pricing</Link>
//           <Link href="/careers" className="text-slate-600 hover:text-brand-dark transition-colors text-[15px]">Careers</Link>
//           <Link href="/contact" className="text-slate-600 hover:text-brand-dark transition-colors text-[15px]">Contact</Link>
//         </nav>
//       </div>

//       {/* Mobile Menu */}
//       {open && (
//         <div className="lg:hidden bg-[#f8f9fa] border-t border-gray-200 py-4 px-4 flex flex-col gap-4 shadow-lg absolute w-full left-0">
//           <div className="relative w-full">
//             <svg
//               width="18" height="18" viewBox="0 0 24 24"
//               className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
//             >
//               <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.5" fill="none" />
//               <path d="M20 20l-3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
//             </svg>
//             <input
//               type="text"
//               placeholder="Pages..."
//               className="w-full h-10 pl-12 pr-4 bg-transparent border border-gray-400 rounded-full text-sm text-brand-dark placeholder-gray-400 focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange"
//             />
//           </div>
//           <Link href="/" className="text-slate-600 hover:text-brand-dark transition-colors px-2 py-1 font-medium" onClick={() => setOpen(false)}>Home</Link>
//           <Link href="/about" className="text-slate-600 hover:text-brand-dark transition-colors px-2 py-1 font-medium" onClick={() => setOpen(false)}>About</Link>

//           <div className="flex flex-col">
//             <Link href="/services" className="text-slate-600 hover:text-brand-dark transition-colors px-2 py-1 font-medium" onClick={() => setOpen(false)}>Services</Link>
//             <div className="pl-4 flex flex-col gap-2 mt-2 border-l-2 border-gray-200 ml-3">
//               {displayServices.map((service, idx) => (
//                 <Link
//                   key={idx}
//                   href={service.href}
//                   className="text-slate-500 hover:text-[#F19020] transition-colors text-[14px] py-1"
//                   onClick={() => setOpen(false)}
//                 >
//                   {service.title}
//                 </Link>
//               ))}
//             </div>
//           </div>

//           <Link href="/blog" className="text-slate-600 hover:text-brand-dark transition-colors px-2 py-1 font-medium" onClick={() => setOpen(false)}>Blog</Link>
//           <Link href="/pricing" className="text-slate-600 hover:text-brand-dark transition-colors px-2 py-1 font-medium" onClick={() => setOpen(false)}>Pricing</Link>
//           <Link href="/careers" className="text-slate-600 hover:text-brand-dark transition-colors px-2 py-1 font-medium" onClick={() => setOpen(false)}>Careers</Link>
//           <Link href="/contact" className="text-slate-600 hover:text-brand-dark transition-colors px-2 py-1 font-medium" onClick={() => setOpen(false)}>Contact</Link>
//         </div>
//       )}
//     </header>
//   )
// }
'use client'
import Link from 'next/link'
import { useState, useEffect } from 'react'

import { StrapiService, StrapiServiceCategory, StrapiMainModule, StrapiServiceSubcategory, StrapiBlogPost, StrapiHeader, getStrapiMedia } from '@/lib/strapi'
import { DesktopPracticeNav, MobileServicesSlideNav } from '@/components/PracticeMegaNav'
import { HIDE_ARTICLES, isArticleNavLink } from '@/lib/hideArticles'
import { HIDE_BLOGS, isBlogNavLink } from '@/lib/hideBlogs'

export function Navbar({
  mainModules = [],
  categories = [],
  subcategories = [],
  services = [],
  blogs = [],
  header = null
}: {
  mainModules?: StrapiMainModule[],
  categories?: StrapiServiceCategory[],
  subcategories?: StrapiServiceSubcategory[],
  services?: StrapiService[],
  blogs?: StrapiBlogPost[],
  header?: StrapiHeader | null
}) {
  const [open, setOpen] = useState(false)

  // ── Search State ──────────────────────────────────────────────────────────
  const [searchQuery, setSearchQuery] = useState('')
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isSearchFocused, setIsSearchFocused] = useState(false)

  useEffect(() => {
    if (!isSearchOpen) return
    const focusTimer = window.setTimeout(() => {
      document.querySelector<HTMLInputElement>('[data-search-input]')?.focus()
    }, 0)
    const onPointerDown = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      if (target?.closest('[data-search-ui]')) return
      setIsSearchOpen(false)
      setIsSearchFocused(false)
      setSearchQuery('')
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsSearchOpen(false)
        setIsSearchFocused(false)
        setSearchQuery('')
      }
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(focusTimer)
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [isSearchOpen])

  const closeSearch = () => {
    setIsSearchOpen(false)
    setIsSearchFocused(false)
    setSearchQuery('')
  }

  const openSearch = () => {
    setOpen(false)
    setIsSearchOpen(true)
    setIsSearchFocused(true)
  }

  // ── Mobile services slide state ───────────────────────────────────────────
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)

  const closeMobileMenu = () => {
    setOpen(false)
    setMobileServicesOpen(false)
  }

  const safeMainModules = mainModules
  const safeCategories = categories
  const safeSubcategories = subcategories
  const safeServices = services

  // ── Process header links to include FAQ ──────────────────────────────────
  const processedNavLinks = (() => {
    if (!header?.navLinks || header.navLinks.length === 0) return null
    let links = [...header.navLinks]
    if (HIDE_BLOGS) {
      links = links.filter(l => !isBlogNavLink(l.label, l.url))
    }
    if (HIDE_ARTICLES) {
      links = links.filter(l => !isArticleNavLink(l.label, l.url))
    }
    // Replace Pricing with Insights in the main menu
    links = links.map(l => {
      const label = (l.label || '').toLowerCase()
      const url = (l.url || '').toLowerCase()
      if (label === 'pricing' || url.includes('/pricing')) {
        return { ...l, label: 'Insights', url: '/insights' }
      }
      return l
    })
    const hasInsights = links.some(l => l.url === '/insights' || (l.label || '').toLowerCase() === 'insights')
    if (!hasInsights) {
      const careersIdx = links.findIndex(l => (l.label || '').toLowerCase() === 'careers' || (l.url || '').includes('/careers'))
      const insightsLink = { id: 998, label: 'Insights', url: '/insights' }
      if (careersIdx !== -1) links.splice(careersIdx, 0, insightsLink)
      else links.push(insightsLink)
    }
    if (!HIDE_ARTICLES) {
      const hasArticles = links.some(l => l.url === '/articles' || (l.label || '').toLowerCase() === 'articles')
      if (!hasArticles) {
        const insightsIdx = links.findIndex(l => l.url === '/insights' || (l.label || '').toLowerCase() === 'insights')
        const articlesLink = { id: 997, label: 'Articles', url: '/articles' }
        if (insightsIdx !== -1) links.splice(insightsIdx + 1, 0, articlesLink)
        else links.push(articlesLink)
      }
    }
    const hasFaq = links.some(l => l.url === '/faq' || l.label.toLowerCase() === 'faq')
    if (!hasFaq) {
      const contactIdx = links.findIndex(l => l.label.toLowerCase() === 'contact')
      if (contactIdx !== -1) {
        links.splice(contactIdx, 0, { id: 999, label: 'FAQ', url: '/faq' })
      } else {
        links.push({ id: 999, label: 'FAQ', url: '/faq' })
      }
    }
    return links
  })()

  // ── Search Logic ──────────────────────────────────────────────────────────
  const filteredServices = searchQuery.trim() === '' ? [] : safeServices.filter(s => s.title.toLowerCase().includes(searchQuery.toLowerCase()))
  const filteredBlogs =
    HIDE_BLOGS || searchQuery.trim() === ''
      ? []
      : blogs.filter(b => b.title.toLowerCase().includes(searchQuery.toLowerCase()))
  const hasSearchResults = filteredServices.length > 0 || filteredBlogs.length > 0

  return (
    <header className="fixed w-full top-0 z-[60] bg-[#ffffff] border-b border-gray-200 shadow-sm has-[.services-menu.is-open]:border-b-white has-[.services-menu.is-open]:shadow-none">
      <div className="relative max-w-[1400px] mx-auto py-2 sm:py-3 flex items-center justify-between px-4 lg:px-8">

        {/* Logo */}
        <div className="flex items-center">
          <Link href="/" className="flex flex-col items-center">
            {header?.logo?.url ? (
              <img src={getStrapiMedia(header.logo.url) || "/logo.webp"} alt="Ritesh Arora & Associates" width={180} height={80} className="h-12 sm:h-16 lg:h-20 w-auto max-w-[180px] sm:max-w-none" decoding="async" />
            ) : (
              <img src="/logo.webp" alt="Ritesh Arora & Associates" width={180} height={80} className="h-12 sm:h-16 lg:h-20 w-auto max-w-[180px] sm:max-w-none" decoding="async" />
            )}
          </Link>
        </div>

        {/* Mobile: search icon + menu button */}
        <div className="lg:hidden flex items-center gap-1 ml-auto" data-search-ui>
          <button
            type="button"
            className="text-brand-dark p-2 hover:bg-gray-100 rounded-md transition-colors"
            onClick={() => (isSearchOpen ? closeSearch() : openSearch())}
            aria-label={isSearchOpen ? 'Close search' : 'Open search'}
            aria-expanded={isSearchOpen}
          >
            {isSearchOpen ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M6 18L18 6M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.75" />
                <path d="M20 20l-3-3" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
              </svg>
            )}
          </button>
          <img
            src="/images/ca-india.webp"
            alt="CA India"
            width={64}
            height={32}
            className="h-8 w-auto object-contain mx-1"
            decoding="async"
          />
          <button
            className="text-brand-dark p-2 hover:bg-gray-100 rounded-md transition-colors"
            onClick={() => {
              closeSearch()
              if (open) closeMobileMenu()
              else setOpen(true)
            }}
            aria-label="Toggle menu"
          >
            {open ? (
              <svg width="24" height="24" viewBox="0 0 24 24">
                <path d="M6 18L18 6M6 6l12 12" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24">
                <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>

        {/* Desktop: Nav links + search — secondary links keep width so opening search does not shift the menu */}
        <div className="hidden lg:flex items-center self-stretch ml-auto gap-3 xl:gap-5 2xl:gap-6">
          <nav className="flex items-center self-stretch gap-3 xl:gap-6 2xl:gap-8">
            {(() => {
              const links = processedNavLinks && processedNavLinks.length > 0
                ? processedNavLinks
                : [
                    { id: 1, label: 'Home', url: '/' },
                    { id: 2, label: 'About', url: '/about' },
                    { id: 3, label: 'Services', url: '/services' },
                    { id: 4, label: 'Insights', url: '/insights' },
                    ...(!HIDE_ARTICLES ? [{ id: 5, label: 'Articles', url: '/articles' }] : []),
                    ...(!HIDE_BLOGS ? [{ id: 6, label: 'Blog', url: '/blog' }] : []),
                    { id: 7, label: 'Careers', url: '/careers' },
                    { id: 8, label: 'FAQ', url: '/faq' },
                    { id: 9, label: 'Contact', url: '/contact' },
                  ]
              const isPrimary = (label: string) => {
                const l = label.toLowerCase()
                return l === 'home' || l === 'about' || l === 'services'
              }
              const primary = links.filter(l => isPrimary(l.label || ''))
              const secondary = links.filter(l => !isPrimary(l.label || ''))

              const renderLink = (link: { id?: number; label: string; url: string }, idx: number, keyPrefix: string) => {
                if ((link.label || '').toLowerCase() === 'insights') {
                  return <DesktopInsightsNav key={`${keyPrefix}-${idx}`} href={link.url} label={link.label} />
                }
                if ((link.label || '').toLowerCase() === 'services') {
                  return (
                    <DesktopPracticeNav
                      key={`${keyPrefix}-${idx}`}
                      modules={safeMainModules}
                      categories={safeCategories}
                      subcategories={safeSubcategories}
                      services={safeServices}
                    />
                  )
                }
                return (
                  <Link
                    key={`${keyPrefix}-${idx}`}
                    href={link.url}
                    className="text-slate-600 hover:text-brand-dark transition-colors text-[14px] xl:text-[15px] whitespace-nowrap"
                  >
                    {link.label}
                  </Link>
                )
              }

              return (
                <>
                  {primary.map((link, idx) => renderLink(link, idx, 'prim'))}
                  <div className="relative flex items-center self-stretch gap-3 xl:gap-6 2xl:gap-8 min-h-[42px]">
                    <div
                      className={`flex items-center gap-3 xl:gap-6 2xl:gap-8 ${
                        isSearchOpen ? 'invisible pointer-events-none' : ''
                      }`}
                      aria-hidden={isSearchOpen || undefined}
                    >
                      {secondary.map((link, idx) => renderLink(link, idx, 'sec'))}
                    </div>

                    {isSearchOpen && (
                      <div className="absolute inset-0 z-20 flex items-center bg-white" data-search-ui>
                        <div className="relative w-full">
                          <div className="relative rounded-full bg-white border border-gray-300 overflow-hidden">
                            <svg width="18" height="18" viewBox="0 0 24 24" className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none z-10">
                              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.5" fill="none" />
                              <path d="M20 20l-3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                            </svg>
                            <input
                              data-search-input
                              type="text"
                              placeholder="Search pages..."
                              value={searchQuery}
                              onChange={(e) => setSearchQuery(e.target.value)}
                              onFocus={() => setIsSearchFocused(true)}
                              className="w-full h-[42px] pl-12 pr-4 bg-white text-sm text-brand-dark placeholder-gray-400 focus:outline-none"
                            />
                          </div>

                          {isSearchFocused && searchQuery.trim() !== '' && (
                            <div
                              className="absolute left-0 right-0 top-full mt-2 bg-white border border-gray-100 shadow-xl rounded-xl max-h-[400px] overflow-y-auto p-2 z-[70]"
                              onMouseDown={(e) => e.preventDefault()}
                            >
                              {filteredServices.length > 0 && (
                                <div className="mb-3">
                                  <div className="px-3 py-1.5 text-[11px] font-bold text-gray-400 tracking-wider uppercase">Services</div>
                                  {filteredServices.map(srv => (
                                    <Link
                                      key={`srv-${srv.id}`}
                                      href={`/services/${srv.slug}`}
                                      onClick={closeSearch}
                                      className="block px-3 py-2 text-[14px] text-gray-700 hover:bg-orange-50 hover:text-brand-orange rounded-md transition-colors"
                                    >
                                      {srv.title}
                                    </Link>
                                  ))}
                                </div>
                              )}
                              {filteredBlogs.length > 0 && (
                                <div className="mb-3">
                                  <div className="px-3 py-1.5 text-[11px] font-bold text-gray-400 tracking-wider uppercase">Blogs</div>
                                  {filteredBlogs.map(blog => (
                                    <Link
                                      key={`blog-${blog.id}`}
                                      href={`/blog/${blog.slug}`}
                                      onClick={closeSearch}
                                      className="block px-3 py-2 text-[14px] text-gray-700 hover:bg-orange-50 hover:text-brand-orange rounded-md transition-colors"
                                    >
                                      {blog.title}
                                    </Link>
                                  ))}
                                </div>
                              )}
                              {!hasSearchResults && (
                                <div className="px-3 py-4 text-sm text-gray-500 text-center">No results found</div>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </>
              )
            })()}
          </nav>

          <div className="relative flex items-center gap-2 xl:gap-3 shrink-0" data-search-ui>
            <button
              type="button"
              onClick={() => (isSearchOpen ? closeSearch() : openSearch())}
              className={`p-2.5 rounded-full transition-colors ${
                isSearchOpen
                  ? 'bg-brand-orange/10 text-brand-orange'
                  : 'text-slate-600 hover:bg-gray-100 hover:text-brand-dark'
              }`}
              aria-label={isSearchOpen ? 'Close search' : 'Open search'}
              aria-expanded={isSearchOpen}
            >
              {isSearchOpen ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M6 18L18 6M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.75" />
                  <path d="M20 20l-3-3" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
                </svg>
              )}
            </button>
            <img
              src="/images/ca-india.webp"
              alt="CA India"
              width={80}
              height={56}
              className="h-10 w-auto object-contain"
              decoding="async"
            />
          </div>
        </div>
      </div>

      {/* Mobile search panel */}
      {isSearchOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white px-4 py-3 shadow-sm" data-search-ui>
          <div className="relative">
            <svg width="18" height="18" viewBox="0 0 24 24" className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.5" fill="none" />
              <path d="M20 20l-3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <input
              data-search-input
              type="text"
              placeholder="Search pages..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-11 pl-12 pr-4 bg-transparent border border-gray-300 rounded-full text-sm text-brand-dark placeholder-gray-400 focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange"
            />
          </div>
          {searchQuery.trim() !== '' && (
            <div className="mt-3 bg-white border border-gray-100 rounded-lg p-2 shadow-sm max-h-[300px] overflow-y-auto">
              {filteredServices.length > 0 && (
                <div className="mb-2">
                  <div className="px-2 py-1 text-[11px] font-bold text-gray-400 uppercase tracking-wider">Services</div>
                  {filteredServices.map(srv => (
                    <Link
                      key={`m-top-srv-${srv.id}`}
                      href={`/services/${srv.slug}`}
                      onClick={closeSearch}
                      className="block px-2 py-2 text-[14px] text-gray-700 hover:bg-orange-50 hover:text-brand-orange rounded-md"
                    >
                      {srv.title}
                    </Link>
                  ))}
                </div>
              )}
              {filteredBlogs.length > 0 && (
                <div className="mb-2">
                  <div className="px-2 py-1 text-[11px] font-bold text-gray-400 uppercase tracking-wider">Blogs</div>
                  {filteredBlogs.map(blog => (
                    <Link
                      key={`m-top-blog-${blog.id}`}
                      href={`/blog/${blog.slug}`}
                      onClick={closeSearch}
                      className="block px-2 py-2 text-[14px] text-gray-700 hover:bg-orange-50 hover:text-brand-orange rounded-md"
                    >
                      {blog.title}
                    </Link>
                  ))}
                </div>
              )}
              {!hasSearchResults && (
                <div className="px-2 py-3 text-sm text-gray-500 text-center">No results found</div>
              )}
            </div>
          )}
        </div>
      )}

      {/* ── Mobile menu ──────────────────────────────────────────────────────── */}
      {open && (
        <div className="lg:hidden bg-[#f8f9fa] border-t border-gray-200 shadow-lg absolute w-full left-0 overflow-hidden">
          <div
            className="flex w-[200%] transition-transform duration-300 ease-out"
            style={{ transform: mobileServicesOpen ? 'translateX(-50%)' : 'translateX(0)' }}
          >
            {/* Main nav panel */}
            <div className="w-1/2 shrink-0 max-h-[80vh] overflow-y-auto">
              <div className="px-4 py-4 flex flex-col gap-1">
                {processedNavLinks && processedNavLinks.length > 0 ? (
                  processedNavLinks.map((link, idx) => {
                    if (link.label.toLowerCase() === 'services') {
                      return (
                        <MobileServicesNavTrigger
                          key={`m-nav-${idx}`}
                          onOpen={() => setMobileServicesOpen(true)}
                        />
                      )
                    }
                    if (link.label.toLowerCase() === 'insights') {
                      return (
                        <MobileInsightsNav key={`m-nav-${idx}`} href={link.url} label={link.label} onClick={closeMobileMenu} />
                      )
                    }
                    return (
                      <MobileNavLink key={`m-nav-${idx}`} href={link.url} label={link.label} onClick={closeMobileMenu} />
                    )
                  })
                ) : (
                  <>
                    <MobileNavLink href="/" label="Home" onClick={closeMobileMenu} />
                    <MobileNavLink href="/about" label="About" onClick={closeMobileMenu} />
                    <MobileServicesNavTrigger onOpen={() => setMobileServicesOpen(true)} />
                    {!HIDE_BLOGS && (
                      <MobileNavLink href="/blog" label="Blog" onClick={closeMobileMenu} />
                    )}
                    <MobileInsightsNav href="/insights" label="Insights" onClick={closeMobileMenu} />
                    {!HIDE_ARTICLES && (
                      <MobileNavLink href="/articles" label="Articles" onClick={closeMobileMenu} />
                    )}
                    <MobileNavLink href="/careers" label="Careers" onClick={closeMobileMenu} />
                    <MobileNavLink href="/faq" label="FAQ" onClick={closeMobileMenu} />
                    <MobileNavLink href="/contact" label="Contact" onClick={closeMobileMenu} />
                  </>
                )}
              </div>
            </div>

            {/* Services slide panel */}
            <div className="w-1/2 shrink-0 max-h-[80vh] overflow-hidden">
              <MobileServicesSlideNav
                modules={safeMainModules}
                categories={safeCategories}
                subcategories={safeSubcategories}
                services={safeServices}
                onBack={() => setMobileServicesOpen(false)}
                onClose={closeMobileMenu}
              />
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

const INSIGHTS_SUB_LINKS = [
  { label: 'Newsletter', url: '/newsletter' },
  ...(!HIDE_BLOGS ? [{ label: 'Blog', url: '/blog' }] : []),
]

function DesktopInsightsNav({ href, label }: { href: string; label: string }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div
      className="relative self-stretch flex items-center"
      onMouseEnter={() => setMenuOpen(true)}
      onMouseLeave={() => setMenuOpen(false)}
      onFocus={() => setMenuOpen(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setMenuOpen(false)
      }}
    >
      <Link
        href={href}
        onClick={() => setMenuOpen(false)}
        aria-haspopup="menu"
        aria-expanded={menuOpen}
        className={`flex h-full items-center gap-1 text-[14px] xl:text-[15px] whitespace-nowrap transition-colors ${menuOpen ? 'text-brand-dark' : 'text-slate-600 hover:text-brand-dark'}`}
      >
        {label}
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform ${menuOpen ? 'rotate-180' : ''}`}><path d="M6 9l6 6 6-6" /></svg>
      </Link>
      {menuOpen && (
        <div className="absolute left-1/2 top-full z-[70] -translate-x-1/2 pt-2" role="menu">
          <div className="min-w-[180px] rounded-xl border border-gray-100 bg-white p-2 shadow-xl">
            {INSIGHTS_SUB_LINKS.map((item) => (
              <Link
                key={item.url}
                href={item.url}
                role="menuitem"
                onClick={() => setMenuOpen(false)}
                className="block rounded-md px-3 py-2 text-[14px] text-gray-700 transition-colors hover:bg-orange-50 hover:text-brand-orange"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function MobileInsightsNav({ href, label, onClick }: { href: string; label: string; onClick: () => void }) {
  return (
    <>
      <MobileNavLink href={href} label={label} onClick={onClick} />
      {INSIGHTS_SUB_LINKS.map((item) => (
        <Link
          key={item.url}
          href={item.url}
          onClick={onClick}
          className="block py-2.5 pl-6 pr-2 text-[14px] text-slate-500 hover:text-brand-dark border-b border-gray-100 transition-colors"
        >
          {item.label}
        </Link>
      ))}
    </>
  )
}

function MobileNavLink({ href, label, onClick }: { href: string; label: string; onClick: () => void }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="block px-2 py-3 text-[15px] font-medium text-slate-600 hover:text-brand-dark border-b border-gray-100 transition-colors"
    >
      {label}
    </Link>
  )
}

function MobileServicesNavTrigger({ onOpen }: { onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="w-full flex items-center justify-between px-2 py-3 text-[15px] font-medium text-slate-600 hover:text-brand-dark border-b border-gray-100 transition-colors"
    >
      <span>Services</span>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400">
        <path d="M9 18l6-6-6-6" />
      </svg>
    </button>
  )
}
