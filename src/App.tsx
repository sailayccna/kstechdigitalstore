import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, Search, X } from 'lucide-react';
import {
  BLOG_CATEGORIES,
  BLOGS,
  DOWNLOAD_CATEGORIES,
  DOWNLOADS,
  PRODUCT_CATEGORIES,
  PRODUCTS,
} from './data/catalog';
import type {
  BlogPost,
  DownloadItem,
  ProductItem,
  ProductVariant,
  SectionTab,
} from './data/catalog';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BlogCard, DownloadCard, ProductCard } from './components/UniformCards';
import { ProductDetailView } from './components/ProductDetailView';
import { DownloadDetailView } from './components/DownloadDetailView';
import { BlogDetailView } from './components/BlogDetailView';
import { CartDrawer, CheckoutModal } from './components/CartAndCheckout';
import type { CartItem } from './components/CartAndCheckout';
import { SkyGeometricBackdrop } from './components/SkyGeometricBackdrop';

const CART_STORAGE_KEY = 'novakey_cart_v1';
const INITIAL_PRODUCT_ROWS = 5;
const PRODUCT_ROWS_STEP = 3;

function getProductGridColumns(): number {
  if (typeof window === 'undefined') return 5;
  if (window.innerWidth >= 1024) return 5;
  if (window.innerWidth >= 768) return 3;
  return 2;
}

interface StoredCartRow {
  productId: string;
  variantId: string;
  quantity: number;
}

interface AppHistoryState {
  __ksTechNav: true;
  tab: SectionTab;
  productCategory: string;
  productId: string | null;
  downloadId: string | null;
  blogId: string | null;
  overlay: 'none' | 'cart' | 'checkout';
}

function loadInitialCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as StoredCartRow[];
    if (!Array.isArray(parsed)) return [];
    const hydrated: CartItem[] = [];
    for (const row of parsed) {
      const product = PRODUCTS.find((p) => p.id === row.productId);
      const variant = product?.variants.find((v) => v.id === row.variantId);
      if (product && variant && row.quantity > 0) {
        hydrated.push({
          key: `${product.id}::${variant.id}`,
          product,
          variant,
          quantity: Math.min(20, Math.floor(row.quantity)),
        });
      }
    }
    return hydrated;
  } catch {
    return [];
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<SectionTab>('products');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [selectedDownload, setSelectedDownload] = useState<DownloadItem | null>(null);
  const [selectedBlog, setSelectedBlog] = useState<BlogPost | null>(null);

  // Filter & Search States
  const [productCategory, setProductCategory] = useState<string>('All');
  const [downloadCategory, setDownloadCategory] = useState<string>('All');
  const [blogCategory, setBlogCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [gridColumns, setGridColumns] = useState<number>(getProductGridColumns);
  const [visibleProductRows, setVisibleProductRows] = useState<number>(INITIAL_PRODUCT_ROWS);

  // Cart & Checkout States
  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [checkoutItems, setCheckoutItems] = useState<CartItem[] | null>(null);
  const [isDirectBuyCheckout, setIsDirectBuyCheckout] = useState(false);

  const catalogAnchorRef = useRef<HTMLDivElement>(null);
  const savedScrollYRef = useRef<Record<SectionTab, number>>({
    products: 0,
    downloads: 0,
    blogs: 0,
  });
  const pendingScrollRestoreRef = useRef<number | null>(null);
  const pendingScrollToCatalogRef = useRef<boolean>(false);
  const activeDetailIdRef = useRef<string | null>(null);
  activeDetailIdRef.current =
    selectedProduct?.id ?? selectedDownload?.id ?? selectedBlog?.id ?? null;

  const pushHistoryState = (
    state: Omit<AppHistoryState, '__ksTechNav'>,
    replace = false
  ) => {
    if (typeof window === 'undefined') return;
    const payload: AppHistoryState = { __ksTechNav: true, ...state };
    try {
      if (replace) {
        window.history.replaceState(payload, '');
      } else {
        window.history.pushState(payload, '');
      }
    } catch {
      // Ignore history API restrictions if any
    }
  };

  useEffect(() => {
    if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    pushHistoryState(
      {
        tab: 'products',
        productCategory: 'All',
        productId: null,
        downloadId: null,
        blogId: null,
        overlay: 'none',
      },
      true
    );

    const handlePopState = (event: PopStateEvent) => {
      const state = event.state as AppHistoryState | null;
      const targetTab: SectionTab = state?.__ksTechNav ? state.tab : 'products';
      const targetCategory = state?.__ksTechNav ? state.productCategory : 'All';
      const targetProduct =
        state?.__ksTechNav && state.productId
          ? PRODUCTS.find((p) => p.id === state.productId) ?? null
          : null;
      const targetDownload =
        state?.__ksTechNav && state.downloadId
          ? DOWNLOADS.find((d) => d.id === state.downloadId) ?? null
          : null;
      const targetBlog =
        state?.__ksTechNav && state.blogId
          ? BLOGS.find((b) => b.id === state.blogId) ?? null
          : null;
      const targetOverlay = state?.__ksTechNav ? state.overlay : 'none';

      const previousDetailId = activeDetailIdRef.current;
      const nextDetailId =
        targetProduct?.id ?? targetDownload?.id ?? targetBlog?.id ?? null;

      setActiveTab(targetTab);
      setProductCategory(targetCategory);
      setSelectedProduct(targetProduct);
      setSelectedDownload(targetDownload);
      setSelectedBlog(targetBlog);
      setIsCartOpen(targetOverlay === 'cart');
      if (targetOverlay !== 'checkout') {
        setCheckoutItems(null);
      }

      if (previousDetailId && !nextDetailId) {
        pendingScrollRestoreRef.current = savedScrollYRef.current[targetTab] ?? 0;
      } else if (nextDetailId && nextDetailId !== previousDetailId) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    try {
      const compact: StoredCartRow[] = cart.map((item) => ({
        productId: item.product.id,
        variantId: item.variant.id,
        quantity: item.quantity,
      }));
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(compact));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    const handleResize = () => {
      setGridColumns(getProductGridColumns());
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    setVisibleProductRows(INITIAL_PRODUCT_ROWS);
  }, [productCategory, searchQuery]);

  const totalCartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewTransitionReady = () => {
    if (pendingScrollToCatalogRef.current) {
      pendingScrollToCatalogRef.current = false;
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          catalogAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });
      return;
    }

    if (pendingScrollRestoreRef.current !== null) {
      const targetY = pendingScrollRestoreRef.current;
      pendingScrollRestoreRef.current = null;
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          window.scrollTo({ top: targetY, behavior: 'auto' });
        });
      });
    }
  };

  const handleSelectTab = (tab: SectionTab) => {
    pendingScrollRestoreRef.current = null;
    pendingScrollToCatalogRef.current = false;
    setActiveTab(tab);
    setSelectedProduct(null);
    setSelectedDownload(null);
    setSelectedBlog(null);
    setSearchQuery('');
    pushHistoryState({
      tab,
      productCategory,
      productId: null,
      downloadId: null,
      blogId: null,
      overlay: 'none',
    });
    scrollToTop();
  };

  const handleSelectProductCategory = (category: string) => {
    const isAlreadyOnProductsList =
      activeTab === 'products' &&
      !selectedProduct &&
      !selectedDownload &&
      !selectedBlog;

    pendingScrollRestoreRef.current = null;
    setActiveTab('products');
    setProductCategory(category);
    setSelectedProduct(null);
    setSelectedDownload(null);
    setSelectedBlog(null);
    setSearchQuery('');
    pushHistoryState({
      tab: 'products',
      productCategory: category,
      productId: null,
      downloadId: null,
      blogId: null,
      overlay: 'none',
    });

    if (isAlreadyOnProductsList) {
      window.requestAnimationFrame(() => {
        catalogAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    } else {
      pendingScrollToCatalogRef.current = true;
    }
  };

  const handleOpenProduct = (product: ProductItem) => {
    if (!selectedProduct && !selectedDownload && !selectedBlog) {
      savedScrollYRef.current.products = window.scrollY;
    }
    pendingScrollRestoreRef.current = null;
    pendingScrollToCatalogRef.current = false;
    setActiveTab('products');
    setSelectedProduct(product);
    setSelectedDownload(null);
    setSelectedBlog(null);
    pushHistoryState({
      tab: 'products',
      productCategory,
      productId: product.id,
      downloadId: null,
      blogId: null,
      overlay: 'none',
    });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleOpenDownload = (item: DownloadItem) => {
    if (!selectedProduct && !selectedDownload && !selectedBlog) {
      savedScrollYRef.current.downloads = window.scrollY;
    }
    pendingScrollRestoreRef.current = null;
    pendingScrollToCatalogRef.current = false;
    setActiveTab('downloads');
    setSelectedDownload(item);
    setSelectedProduct(null);
    setSelectedBlog(null);
    pushHistoryState({
      tab: 'downloads',
      productCategory,
      productId: null,
      downloadId: item.id,
      blogId: null,
      overlay: 'none',
    });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleOpenBlog = (post: BlogPost) => {
    if (!selectedProduct && !selectedDownload && !selectedBlog) {
      savedScrollYRef.current.blogs = window.scrollY;
    }
    pendingScrollRestoreRef.current = null;
    pendingScrollToCatalogRef.current = false;
    setActiveTab('blogs');
    setSelectedBlog(post);
    setSelectedProduct(null);
    setSelectedDownload(null);
    pushHistoryState({
      tab: 'blogs',
      productCategory,
      productId: null,
      downloadId: null,
      blogId: post.id,
      overlay: 'none',
    });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleExitDetail = (tab: SectionTab) => {
    const currentState = window.history.state as AppHistoryState | null;
    if (
      currentState?.__ksTechNav &&
      (currentState.productId || currentState.downloadId || currentState.blogId)
    ) {
      window.history.back();
      return;
    }
    pendingScrollRestoreRef.current = savedScrollYRef.current[tab] ?? 0;
    setSelectedProduct(null);
    setSelectedDownload(null);
    setSelectedBlog(null);
    pushHistoryState(
      {
        tab,
        productCategory,
        productId: null,
        downloadId: null,
        blogId: null,
        overlay: 'none',
      },
      true
    );
  };

  const handleAddToCart = (product: ProductItem, variant: ProductVariant, quantity: number) => {
    const key = `${product.id}::${variant.id}`;
    setCart((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key ? { ...i, quantity: Math.min(20, i.quantity + quantity) } : i
        );
      }
      return [...prev, { key, product, variant, quantity }];
    });
  };

  const handleOpenCart = () => {
    setIsCartOpen(true);
    pushHistoryState({
      tab: activeTab,
      productCategory,
      productId: selectedProduct?.id ?? null,
      downloadId: selectedDownload?.id ?? null,
      blogId: selectedBlog?.id ?? null,
      overlay: 'cart',
    });
  };

  const handleCloseCart = () => {
    const currentState = window.history.state as AppHistoryState | null;
    if (currentState?.__ksTechNav && currentState.overlay === 'cart') {
      window.history.back();
      return;
    }
    setIsCartOpen(false);
  };

  const handleBuyNow = (product: ProductItem, variant: ProductVariant, quantity: number) => {
    setCheckoutItems([
      {
        key: `${product.id}::${variant.id}`,
        product,
        variant,
        quantity,
      },
    ]);
    setIsDirectBuyCheckout(true);
    pushHistoryState({
      tab: activeTab,
      productCategory,
      productId: selectedProduct?.id ?? null,
      downloadId: selectedDownload?.id ?? null,
      blogId: selectedBlog?.id ?? null,
      overlay: 'checkout',
    });
  };

  const handleUpdateCartQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: Math.min(20, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handleProceedCartCheckout = () => {
    setIsCartOpen(false);
    setCheckoutItems(cart);
    setIsDirectBuyCheckout(false);
    const currentState = window.history.state as AppHistoryState | null;
    pushHistoryState(
      {
        tab: activeTab,
        productCategory,
        productId: selectedProduct?.id ?? null,
        downloadId: selectedDownload?.id ?? null,
        blogId: selectedBlog?.id ?? null,
        overlay: 'checkout',
      },
      currentState?.overlay === 'cart'
    );
  };

  const handleCloseCheckout = () => {
    const currentState = window.history.state as AppHistoryState | null;
    if (currentState?.__ksTechNav && currentState.overlay === 'checkout') {
      window.history.back();
      return;
    }
    setCheckoutItems(null);
  };

  const handleOrderComplete = (shouldClearCart: boolean) => {
    if (shouldClearCart) {
      setCart([]);
    }
  };

  // Filtered Collections
  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchesCat = productCategory === 'All' || p.category === productCategory;
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.shortSpec.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [productCategory, searchQuery]);

  const visibleProductLimit = visibleProductRows * gridColumns;
  const visibleProducts = useMemo(
    () => filteredProducts.slice(0, visibleProductLimit),
    [filteredProducts, visibleProductLimit]
  );
  const hasMoreProducts = filteredProducts.length > visibleProductLimit;

  const filteredDownloads = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DOWNLOADS.filter((d) => {
      const matchesCat = downloadCategory === 'All' || d.category === downloadCategory;
      const matchesQuery =
        !q ||
        d.title.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q) ||
        d.osSupport.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [downloadCategory, searchQuery]);

  const filteredBlogs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BLOGS.filter((b) => {
      const matchesCat = blogCategory === 'All' || b.category === blogCategory;
      const matchesQuery =
        !q ||
        b.title.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q) ||
        b.excerpt.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [blogCategory, searchQuery]);

  const viewKey = selectedProduct
    ? `product-${selectedProduct.id}`
    : selectedDownload
      ? `download-${selectedDownload.id}`
      : selectedBlog
        ? `blog-${selectedBlog.id}`
        : `tab-${activeTab}`;

  const relatedProducts = useMemo(() => {
    if (!selectedProduct) return [];
    const sameCategory = PRODUCTS.filter(
      (p) => p.id !== selectedProduct.id && p.category === selectedProduct.category
    );
    const others = PRODUCTS.filter(
      (p) => p.id !== selectedProduct.id && p.category !== selectedProduct.category
    );
    return [...sameCategory, ...others].slice(0, 5);
  }, [selectedProduct]);

  const relatedDownloads = useMemo(() => {
    if (!selectedDownload) return [];
    return DOWNLOADS.filter((d) => d.id !== selectedDownload.id).slice(0, 5);
  }, [selectedDownload]);

  const relatedBlogs = useMemo(() => {
    if (!selectedBlog) return [];
    return BLOGS.filter((b) => b.id !== selectedBlog.id).slice(0, 5);
  }, [selectedBlog]);

  return (
    <div className="relative isolate min-h-screen flex flex-col neon-light-canvas text-slate-900">
      <SkyGeometricBackdrop />
      {/* Top 3-Zone Navigation */}
      <Navbar
        activeTab={activeTab}
        activeProductCategory={productCategory}
        productCategories={PRODUCT_CATEGORIES}
        cartCount={totalCartCount}
        onSelectTab={handleSelectTab}
        onSelectProductCategory={handleSelectProductCategory}
        onOpenCart={handleOpenCart}
      />

      {/* Main Content Area with Smooth Transitions */}
      <main className="flex-1">
        <AnimatePresence mode="wait" onExitComplete={handleViewTransitionReady}>
          <motion.div
            key={viewKey}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* 1. Dedicated Product Detail View */}
            {selectedProduct ? (
              <ProductDetailView
                product={selectedProduct}
                relatedProducts={relatedProducts}
                onBack={() => handleExitDetail('products')}
                onSelectProduct={handleOpenProduct}
                onAddToCart={handleAddToCart}
                onBuyNow={handleBuyNow}
              />
            ) : selectedDownload ? (
              /* 2. Dedicated Download Detail View */
              <DownloadDetailView
                item={selectedDownload}
                relatedDownloads={relatedDownloads}
                onBack={() => handleExitDetail('downloads')}
                onSelectDownload={handleOpenDownload}
              />
            ) : selectedBlog ? (
              /* 3. Dedicated Blog Reader View */
              <BlogDetailView
                post={selectedBlog}
                relatedPosts={relatedBlogs}
                onBack={() => handleExitDetail('blogs')}
                onSelectPost={handleOpenBlog}
              />
            ) : activeTab === 'products' ? (
              /* 4. ALL PRODUCTS VIEW */
              <div>
                <HeroSection
                  onExploreProducts={() =>
                    catalogAnchorRef.current?.scrollIntoView({ behavior: 'smooth' })
                  }
                  onNavigateTab={handleSelectTab}
                  onSelectProductById={(productId) => {
                    const match = PRODUCTS.find((p) => p.id === productId);
                    if (match) handleOpenProduct(match);
                  }}
                />

                <section
                  ref={catalogAnchorRef}
                  className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-16 pt-4 pb-16"
                >
                  {/* Section Header + Search */}
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
                    <div>
                      <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                        All Products
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-700 mt-1">
                        Official software licenses, AI retouching credits, plugins &amp; creator hardware
                      </p>
                    </div>

                    <div className="relative w-full md:w-72">
                      <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search software, AI tools..."
                        aria-label="Search products"
                        className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-white border border-slate-200/90 shadow-2xs text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                      />
                      {searchQuery && (
                        <button
                          type="button"
                          onClick={() => setSearchQuery('')}
                          aria-label="Clear search"
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-800 cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Interactive Category Filter Bar */}
                  <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-5 no-scrollbar">
                    {PRODUCT_CATEGORIES.map((category) => {
                      const active = productCategory === category;
                      return (
                        <button
                          key={category}
                          type="button"
                          onClick={() => {
                            setProductCategory(category);
                            pushHistoryState(
                              {
                                tab: 'products',
                                productCategory: category,
                                productId: null,
                                downloadId: null,
                                blogId: null,
                                overlay: 'none',
                              },
                              true
                            );
                          }}
                          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                            active ? 'btn-neon-chip btn-neon-chip-active' : 'btn-neon-chip'
                          }`}
                        >
                          {category}
                        </button>
                      );
                    })}
                  </div>

                  {/* Uniform 5 (PC) / 3 (Tablet) / 2 (Phone) Grid */}
                  {filteredProducts.length > 0 ? (
                    <>
                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-5">
                        {visibleProducts.map((product) => (
                          <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                            className="h-full"
                          >
                            <ProductCard
                              product={product}
                              onSelect={handleOpenProduct}
                              onAddToCart={handleAddToCart}
                            />
                          </motion.div>
                        ))}
                      </div>

                      {hasMoreProducts && (
                        <div className="mt-8 flex justify-center">
                          <button
                            type="button"
                            onClick={() =>
                              setVisibleProductRows((prev) => prev + PRODUCT_ROWS_STEP)
                            }
                            className="btn-neon-3d px-6 py-3 rounded-2xl text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
                          >
                            <span>Show more Products</span>
                            <ChevronDown className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="rounded-3xl bg-white border border-slate-200/80 shadow-xs p-10 text-center">
                      <div className="font-display text-base font-bold text-slate-900">
                        No matching products found
                      </div>
                      <p className="text-xs sm:text-sm text-slate-500 mt-1">
                        Try clearing your search or switching back to All categories.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setProductCategory('All');
                          setSearchQuery('');
                        }}
                        className="btn-neon-outline mt-4 px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer"
                      >
                        Reset Filters
                      </button>
                    </div>
                  )}
                </section>
              </div>
            ) : activeTab === 'downloads' ? (
              /* 5. DOWNLOAD CENTER VIEW */
              <section className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-16 pt-8 pb-16">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
                  <div>
                    <div className="text-xs font-semibold text-blue-700 mb-1">
                      Clean Verified Installers · SHA-256 Checked
                    </div>
                    <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                      Download Center
                    </h1>
                    <p className="text-xs sm:text-sm text-slate-700 mt-1">
                      Official desktop clients, AI plugin installers, presets, LUTs, and Myanmar Unicode creator packs
                    </p>
                  </div>

                  <div className="relative w-full md:w-72">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search installers, presets..."
                      aria-label="Search downloads"
                      className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-white border border-slate-200/90 shadow-2xs text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="Clear search"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-800 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Download Category Filters */}
                <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-5 no-scrollbar">
                  {DOWNLOAD_CATEGORIES.map((category) => {
                    const active = downloadCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => setDownloadCategory(category)}
                        className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                          active ? 'btn-neon-chip btn-neon-chip-active' : 'btn-neon-chip'
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>

                {/* Uniform 5 (PC) / 3 (Tablet) / 2 (Phone) Grid */}
                {filteredDownloads.length > 0 ? (
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-5">
                    {filteredDownloads.map((item) => (
                      <DownloadCard
                        key={item.id}
                        item={item}
                        onSelect={handleOpenDownload}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="rounded-3xl bg-white border border-slate-200/80 shadow-xs p-10 text-center">
                    <div className="font-display text-base font-bold text-slate-900">
                      No matching downloads found
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setDownloadCategory('All');
                        setSearchQuery('');
                      }}
                      className="btn-neon-outline mt-4 px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer"
                    >
                      Reset Filters
                    </button>
                  </div>
                )}
              </section>
            ) : (
              /* 6. BLOGS VIEW */
              <section className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-16 pt-8 pb-16">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
                  <div>
                    <div className="text-xs font-semibold text-indigo-700 mb-1">
                      Tutorials · Activation Walkthroughs · Studio Workflows
                    </div>
                    <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                      Creator Blogs &amp; Guides
                    </h1>
                    <p className="text-xs sm:text-sm text-slate-700 mt-1">
                      Practical guides for software activation, AI photo retouching, video color grading, and workstation setup
                    </p>
                  </div>

                  <div className="relative w-full md:w-72">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search guides, tips..."
                      aria-label="Search blog posts"
                      className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-white border border-slate-200/90 shadow-2xs text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="Clear search"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-800 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Blog Category Filters */}
                <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-5 no-scrollbar">
                  {BLOG_CATEGORIES.map((category) => {
                    const active = blogCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => setBlogCategory(category)}
                        className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                          active ? 'btn-neon-chip btn-neon-chip-active' : 'btn-neon-chip'
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>

                {/* Uniform 5 (PC) / 3 (Tablet) / 2 (Phone) Grid */}
                {filteredBlogs.length > 0 ? (
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-5">
                    {filteredBlogs.map((post) => (
                      <BlogCard key={post.id} post={post} onSelect={handleOpenBlog} />
                    ))}
                  </div>
                ) : (
                  <div className="rounded-3xl bg-white border border-slate-200/80 shadow-xs p-10 text-center">
                    <div className="font-display text-base font-bold text-slate-900">
                      No matching blog posts found
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setBlogCategory('All');
                        setSearchQuery('');
                      }}
                      className="btn-neon-outline mt-4 px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer"
                    >
                      Reset Filters
                    </button>
                  </div>
                )}
              </section>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Clean Bright White Footer */}
      <footer className="bg-white border-t border-slate-200/90 mt-auto">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-16 py-10 grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2 text-lg font-extrabold text-slate-900">
              <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-600 to-sky-500 text-white flex items-center justify-center shadow-sm">
                <span className="text-[11px] font-extrabold tracking-tight leading-none">KS</span>
              </span>
              <span className="font-display">
                KS <span className="text-neon-gradient">Tech</span> Digital Store
              </span>
            </div>
            <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed max-w-sm">
              Trusted Myanmar digital software &amp; AI license storefront. Official
              activations, clean installers, and daily support.
            </p>
          </div>

          <div className="md:col-span-3">
            <div className="text-sm sm:text-base font-bold text-slate-900 mb-3">Navigation</div>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
              <li>
                <button
                  type="button"
                  onClick={() => handleSelectTab('products')}
                  className="hover:text-blue-600 transition-colors cursor-pointer"
                >
                  All Products
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleSelectTab('downloads')}
                  className="hover:text-blue-600 transition-colors cursor-pointer"
                >
                  Download Center
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleSelectTab('blogs')}
                  className="hover:text-blue-600 transition-colors cursor-pointer"
                >
                  Creator Blogs
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="text-sm sm:text-base font-bold text-slate-900 mb-3">Support</div>
            <div className="space-y-1.5 text-xs sm:text-sm text-slate-600">
              <div>Daily Support: 9:00 AM – 10:00 PM (MMT)</div>
              <div>Payments: KBZPay · WavePay · AYA Pay · Banking</div>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-200/80 py-4 px-5 sm:px-8 lg:px-14 xl:px-16 max-w-[1280px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>© 2026 KS Tech Digital Store. All rights reserved.</span>
          <span>Official Software Licenses · Instant Digital Fulfillment</span>
        </div>
      </footer>

      {/* Slide-Over Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={handleCloseCart}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={handleProceedCartCheckout}
      />

      {/* Express Order Checkout Modal */}
      <CheckoutModal
        isOpen={Boolean(checkoutItems && checkoutItems.length > 0)}
        items={checkoutItems ?? []}
        isDirectBuy={isDirectBuyCheckout}
        onClose={handleCloseCheckout}
        onOrderComplete={handleOrderComplete}
      />
    </div>
  );
}
