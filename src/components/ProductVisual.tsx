import React from 'react';
import { Gem, Sparkles } from 'lucide-react';
import { resolveAssetPath } from '../utils/assetPath';
import type { Article, VisualType } from '../utils/storeLogic';

interface ProductVisualProps {
  visualType: VisualType;
  image?: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export const ProductVisual: React.FC<ProductVisualProps> = ({
  image,
  alt,
  className = '',
  priority = false,
}) => {
  if (image) {
    return (
      <img
        src={resolveAssetPath(image)}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`w-full h-full flex flex-col items-center justify-center bg-[#F4F6FA] text-[#C9A14A] ${className}`}
    >
      <Gem className="w-10 h-10" strokeWidth={1.5} />
      <span className="mt-1.5 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#0B1F3A]/45">
        SHOUCKA
      </span>
    </div>
  );
};

interface ArticleVisualProps {
  article: Article;
  className?: string;
}

export const ArticleVisual: React.FC<ArticleVisualProps> = ({ article, className = '' }) => {
  if (article.image) {
    return (
      <img
        src={resolveAssetPath(article.image)}
        alt={article.title}
        loading="lazy"
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={article.title}
      className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#F4F6FA] to-[#E6ECF5] text-[#0B1F3A] ${className}`}
    >
      <Sparkles className="w-9 h-9 text-[#C9A14A]" strokeWidth={1.6} />
      <span className="mt-2 text-xs font-bold">{article.category}</span>
    </div>
  );
};
