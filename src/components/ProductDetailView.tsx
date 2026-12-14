import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  ChevronDown,
  Minus,
  Plus,
  ShoppingBag,
  X,
  Zap,
} from 'lucide-react';
import type { ProductItem, ProductVariant } from '../data/catalog';
import { formatMMK } from '../data/catalog';
import { MediaCover } from './MediaCover';
import { ProductCard } from './UniformCards';

interface ProductDetailViewProps {
  product: ProductItem;
  relatedProducts: ProductItem[];
  onBack: () => void;
  onSelectProduct: (product: ProductItem) => void;
  onAddToCart: (product: ProductItem, variant: ProductVariant, quantity: number) => void;
  onBuyNow: (product: ProductItem, variant: ProductVariant, quantity: number) => void;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  product,
  relatedProducts,
  onBack,
  onSelectProduct,
  onAddToCart,
  onBuyNow,
}) => {
  const [selectedVariantId, setSelectedVariantId] = useState(product.variants[0].id);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    setSelectedVariantId(product.variants[0].id);
    setQuantity(1);
    setJustAdded(false);
  }, [product.id, product.variants]);

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];

  const totalPrice = activeVariant.price * quantity;

  const handleAdd = () => {
    onAddToCart(product, activeVariant, quantity);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-16 pt-6 pb-24 lg:pb-16">
      {/* Top Back / Close Action Bar & Breadcrumb */}
      <div className="flex items-center justify-between gap-3 mb-6">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onBack}
            className="btn-neon-outline inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>Back</span>
          </button>
          <div className="hidden sm:flex items-center gap-2 text-xs sm:text-sm text-slate-500 min-w-0">
            <span className="shrink-0">{product.category}</span>
            <span aria-hidden="true">/</span>
            <span className="text-slate-900 font-semibold truncate">{product.name}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={onBack}
          aria-label="Close product detail"
          title="Close"
          className="btn-neon-outline inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl shrink-0 cursor-pointer"
        >
          <X className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
      </div>

      {/* Main Clean 2-Column Product Detail: Single Image Left + Title & Detail Content Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-start">
        {/* Left: Single Clean Product Image in Bright Studio Frame */}
        <div className="lg:col-span-5 lg:sticky lg:top-24">
          <div className="rounded-3xl liquid-glass-panel overflow-hidden">
            <div className="aspect-[4/3] w-full bg-white">
              <MediaCover visual={product.visual} alt={product.name} size="detail" />
            </div>
          </div>
        </div>

        {/* Right: Title, Price & Clean Detail Content */}
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-3xl liquid-glass-panel p-6 sm:p-8">
            {/* Unboxed Metadata Line */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
              <span className="text-blue-600 font-semibold">{product.category}</span>
              <span aria-hidden="true">·</span>
              <span>{product.licenseType}</span>
              <span aria-hidden="true">·</span>
              <span className="text-emerald-600 font-semibold">
                {product.inStock ? 'In Stock' : 'Pre-order'}
              </span>
            </div>

            {/* Product Title */}
            <h1 className="mt-2.5 font-display headline-balance text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
              {product.name}
            </h1>

            {/* Price Display */}
            <div className="mt-4 pb-5 border-b border-slate-100 flex items-baseline">
              <span className="font-price text-3xl sm:text-4xl text-slate-900">
                {formatMMK(activeVariant.price)}
              </span>
            </div>

            {/* Optional Plan Choice Selector (Shown Only for Multi-Plan Products) */}
            {product.variants.length > 1 && (
              <div className="mt-5 pb-5 border-b border-slate-100">
                <label
                  htmlFor={`plan-select-${product.id}`}
                  className="block text-xs font-bold text-slate-700 mb-2.5"
                >
                  Choose Plan
                </label>

                {product.planSelectorStyle === 'dropdown' ? (
                  <div>
                    <div className="relative">
                      <select
                        id={`plan-select-${product.id}`}
                        value={activeVariant.id}
                        onChange={(e) => setSelectedVariantId(e.target.value)}
                        className="w-full appearance-none rounded-xl border border-slate-200 bg-[#f8fafc] pl-4 pr-11 py-3.5 text-sm font-bold text-slate-900 shadow-xs focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all cursor-pointer"
                      >
                        {product.variants.map((variant) => (
                          <option
                            key={variant.id}
                            value={variant.id}
                            className="bg-white text-slate-900"
                          >
                            {variant.label} — {formatMMK(variant.price)}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        className="w-4 h-4 text-blue-600 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2"
                        strokeWidth={2.4}
                      />
                    </div>
                    <p className="mt-2 text-xs text-slate-500">
                      {activeVariant.sublabel}
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {product.variants.map((variant) => {
                      const isSelected = variant.id === activeVariant.id;
                      return (
                        <button
                          key={variant.id}
                          type="button"
                          onClick={() => setSelectedVariantId(variant.id)}
                          className={`text-left px-4 py-3 rounded-xl cursor-pointer transition-all ${
                            isSelected
                              ? 'bg-blue-50/90 border border-blue-500 ring-2 ring-blue-500/15 shadow-xs'
                              : 'bg-[#f8fafc] border border-slate-200 hover:border-blue-300 hover:bg-blue-50/40'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`font-display text-sm font-bold ${
                                isSelected ? 'text-blue-700' : 'text-slate-900'
                              }`}
                            >
                              {variant.label}
                            </span>
                            <span
                              className={`font-price text-xs sm:text-sm ${
                                isSelected ? 'text-blue-700' : 'text-slate-900'
                              }`}
                            >
                              {formatMMK(variant.price)}
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-500 mt-0.5">
                            {variant.sublabel}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* Detail Content — Top 2 Justified Paragraphs + 5 Concise Product Details */}
            <div className="mt-5 space-y-5">
              <div className="space-y-3.5 text-sm sm:text-[15px] text-slate-700 leading-[1.8] text-justify">
                {product.descriptionParagraphs && product.descriptionParagraphs.length >= 2 ? (
                  <>
                    <p>{product.descriptionParagraphs[0]}</p>
                    <p>{product.descriptionParagraphs[1]}</p>
                  </>
                ) : (
                  <>
                    <p>{product.summary}</p>
                    <p>{product.myanmarNote}</p>
                  </>
                )}
              </div>

              {/* 5 Concise Product Details */}
              <div className="pt-4 border-t border-slate-100">
                <h2 className="font-display text-sm font-bold text-slate-900 mb-3">
                  Product Details
                </h2>
                <ul className="space-y-2">
                  {product.highlights.slice(0, 5).map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Quantity + Primary & Secondary CTAs */}
            <div className="mt-7 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <div className="inline-flex items-center justify-between sm:justify-start rounded-xl border border-slate-200 bg-[#f8fafc] p-1 shrink-0">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-10 h-10 rounded-lg flex items-center justify-center text-slate-600 hover:bg-white hover:text-slate-900 hover:shadow-xs transition-all cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center font-mono tabular-nums font-bold text-slate-900">
                  {quantity}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  className="w-10 h-10 rounded-lg flex items-center justify-center text-slate-600 hover:bg-white hover:text-slate-900 hover:shadow-xs transition-all cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => onBuyNow(product, activeVariant, quantity)}
                className="btn-neon-3d flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold whitespace-nowrap cursor-pointer"
              >
                <Zap className="w-4 h-4" strokeWidth={2.2} />
                Buy Now · {formatMMK(totalPrice)}
              </button>

              <button
                type="button"
                onClick={handleAdd}
                className="btn-neon-outline inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold whitespace-nowrap cursor-pointer"
              >
                {justAdded ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-600" strokeWidth={2.4} />
                    Added
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" strokeWidth={2.1} />
                    Add to Cart
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Smaller Compact Related Products Row */}
      <section className="mt-12 pt-8 border-t border-slate-200/80">
        <div className="mb-4">
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
            Related Products
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            More official licenses and creative tools from KS Tech Digital Store
          </p>
        </div>

        <div className="max-w-5xl grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {relatedProducts.slice(0, 5).map((rel) => (
            <ProductCard
              key={rel.id}
              product={rel}
              onSelect={onSelectProduct}
              onAddToCart={onAddToCart}
              compact
            />
          ))}
        </div>
      </section>

      {/* Compact Mobile Sticky White Glass Buy Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 liquid-glass-header border-t border-slate-200 border-b-0 px-4 py-2.5 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="text-[11px] text-slate-500 truncate">{product.name}</div>
          <div className="font-price text-base text-slate-900">
            {formatMMK(totalPrice)}
          </div>
        </div>
        <button
          type="button"
          onClick={() => onBuyNow(product, activeVariant, quantity)}
          className="btn-neon-3d px-5 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
        >
          Buy Now
        </button>
      </div>
    </div>
  );
};
