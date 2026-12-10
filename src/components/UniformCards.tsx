import React, { useState } from 'react';
import { ArrowUpRight, Download } from 'lucide-react';
import type { BlogPost, DownloadItem, ProductItem, ProductVariant } from '../data/catalog';
import { formatMMK } from '../data/catalog';
import { MediaCover } from './MediaCover';
import { TiltCard } from './TiltCard';

interface ProductCardProps {
  product: ProductItem;
  onSelect: (product: ProductItem) => void;
  onAddToCart?: (product: ProductItem, variant: ProductVariant, quantity: number) => void;
  compact?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelect,
  onAddToCart,
  compact = false,
}) => {
  const [justAdded, setJustAdded] = useState(false);

  const lowestVariant = product.variants.reduce(
    (min, cur) => (cur.price < min.price ? cur : min),
    product.variants[0]
  );

  const handleAddClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (onAddToCart) {
      onAddToCart(product, lowestVariant, 1);
      setJustAdded(true);
      window.setTimeout(() => setJustAdded(false), 1300);
    } else {
      onSelect(product);
    }
  };

  return (
    <TiltCard
      onClick={() => onSelect(product)}
      ariaLabel={`View ${product.name}`}
    >
      {/* Uniform 4:3 Media Frame */}
      <div className="aspect-[4/3] w-full shrink-0 overflow-hidden border-b border-slate-100">
        <MediaCover visual={product.visual} alt={product.name} />
      </div>

      {/* Uniform Body */}
      <div className={`flex flex-col flex-1 ${compact ? 'p-2.5 sm:p-3' : 'p-3 sm:p-3.5'}`}>
        {/* Clean Unboxed Metadata */}
        <div
          className={`flex items-center gap-1.5 font-medium text-slate-500 truncate ${
            compact ? 'text-[10px]' : 'text-[11px]'
          }`}
        >
          <span className="text-sky-700 font-semibold truncate">{product.category}</span>
          <span aria-hidden="true">·</span>
          <span className="truncate">{product.licenseType}</span>
        </div>

        {/* Fixed 2-Line Title Slot for Uniform Card Height */}
        <h3
          className={`mt-1 font-display font-semibold text-slate-900 leading-snug line-clamp-2 group-hover:text-indigo-700 transition-colors ${
            compact
              ? 'text-xs sm:text-[13px] min-h-[2.1rem] mb-2'
              : 'text-[13px] sm:text-[14.5px] min-h-[2.45rem] sm:min-h-[2.65rem]'
          }`}
        >
          {product.name}
        </h3>

        {/* Single-Line Spec */}
        {!compact && (
          <p className="mt-1 mb-3 text-[11px] sm:text-xs text-slate-500 line-clamp-1">
            {product.shortSpec}
          </p>
        )}

        {/* Uniform Footer Bar — Side-by-Side Bold Black Price & Compact Tactile 3D Glow Chip */}
        <div
          className={`mt-auto border-t border-slate-100 flex items-end justify-between gap-1.5 ${
            compact ? 'pt-2' : 'pt-2.5'
          }`}
        >
          <div className="min-w-0">
            {!compact && (
              <div className="text-[10px] text-slate-400 leading-none mb-0.5">
                {product.variants.length > 1 ? 'From' : 'Price'}
              </div>
            )}
            <div
              className={`font-mono tabular-nums font-bold text-black truncate ${
                compact ? 'text-[11px] sm:text-[12px]' : 'text-[12px] sm:text-[13.5px]'
              }`}
            >
              {formatMMK(lowestVariant.price)}
            </div>
          </div>

          <button
            type="button"
            onClick={handleAddClick}
            className={`btn-neon-chip btn-neon-chip-active inline-flex items-center justify-center rounded-lg font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
              compact ? 'px-1.5 py-1 text-[9.5px]' : 'px-2 py-1 text-[10px] sm:text-[10.5px]'
            }`}
          >
            {justAdded ? 'Added' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </TiltCard>
  );
};

interface DownloadCardProps {
  item: DownloadItem;
  onSelect: (item: DownloadItem) => void;
}

export const DownloadCard: React.FC<DownloadCardProps> = ({ item, onSelect }) => {
  return (
    <TiltCard
      onClick={() => onSelect(item)}
      ariaLabel={`View download details for ${item.title}`}
    >
      {/* Identical 4:3 Media Frame */}
      <div className="aspect-[4/3] w-full shrink-0 overflow-hidden border-b border-slate-100">
        <MediaCover visual={item.visual} alt={item.title} />
      </div>

      {/* Identical Uniform Body */}
      <div className="flex flex-col flex-1 p-3 sm:p-3.5">
        <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500 truncate">
          <span className="text-indigo-700 font-semibold truncate">{item.category}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono truncate">{item.version}</span>
        </div>

        <h3 className="mt-1.5 font-display text-[13px] sm:text-[14.5px] font-semibold text-slate-900 leading-snug line-clamp-2 min-h-[2.45rem] sm:min-h-[2.65rem] group-hover:text-indigo-700 transition-colors">
          {item.title}
        </h3>

        <p className="mt-1 mb-3 text-[11px] sm:text-xs text-slate-500 line-clamp-1">
          {item.osSupport} · {item.shortSpec}
        </p>

        <div className="mt-auto pt-3 border-t border-slate-100 flex items-end justify-between gap-2">
          <div className="min-w-0">
            <div className="text-[10px] text-slate-400 leading-none mb-0.5">
              Package Size
            </div>
            <div className="font-mono tabular-nums text-[12px] sm:text-[13px] font-semibold text-slate-800 truncate">
              {item.fileSize}
            </div>
          </div>
          <span className="btn-neon-3d inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-lg text-[11px] font-semibold whitespace-nowrap shrink-0">
            <Download className="w-3 h-3" strokeWidth={2.3} />
            Get
          </span>
        </div>
      </div>
    </TiltCard>
  );
};

interface BlogCardProps {
  post: BlogPost;
  onSelect: (post: BlogPost) => void;
}

export const BlogCard: React.FC<BlogCardProps> = ({ post, onSelect }) => {
  return (
    <TiltCard
      onClick={() => onSelect(post)}
      ariaLabel={`Read article ${post.title}`}
    >
      {/* Identical 4:3 Media Frame */}
      <div className="aspect-[4/3] w-full shrink-0 overflow-hidden border-b border-slate-100">
        <MediaCover visual={post.visual} alt={post.title} />
      </div>

      {/* Identical Uniform Body */}
      <div className="flex flex-col flex-1 p-3 sm:p-3.5">
        <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500 truncate">
          <span className="text-purple-700 font-semibold truncate">{post.category}</span>
          <span aria-hidden="true">·</span>
          <span className="truncate">{post.readTime}</span>
        </div>

        <h3 className="mt-1.5 font-display text-[13px] sm:text-[14.5px] font-semibold text-slate-900 leading-snug line-clamp-2 min-h-[2.45rem] sm:min-h-[2.65rem] group-hover:text-indigo-700 transition-colors">
          {post.title}
        </h3>

        <p className="mt-1 mb-3 text-[11px] sm:text-xs text-slate-500 line-clamp-1">
          {post.excerpt}
        </p>

        <div className="mt-auto pt-3 border-t border-slate-100 flex items-end justify-between gap-2">
          <div className="min-w-0">
            <div className="text-[10px] text-slate-400 leading-none mb-0.5">
              Published
            </div>
            <div className="font-mono tabular-nums text-[12px] sm:text-[13px] font-medium text-slate-700 truncate">
              {post.publishedAt}
            </div>
          </div>
          <span className="btn-neon-outline inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold whitespace-nowrap shrink-0">
            Read
            <ArrowUpRight className="w-3 h-3" strokeWidth={2.2} />
          </span>
        </div>
      </div>
    </TiltCard>
  );
};
