import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { TESTIMONIALS, type TestimonialItem } from '../data/cadenceData';

type CategoryFilter = 'All' | TestimonialItem['category'];

const CATEGORIES: CategoryFilter[] = [
  'All',
  'Design Studios',
  'Product Teams',
  'Agencies',
];

export function TestimonialsSection() {
  const [filter, setFilter] = useState<CategoryFilter>('All');
  const [page, setPage] = useState(0);

  const filtered = useMemo(
    () =>
      filter === 'All'
        ? TESTIMONIALS
        : TESTIMONIALS.filter((t) => t.category === filter),
    [filter]
  );

  const pageSize = 3;
  const maxPage = Math.max(0, Math.ceil(filtered.length / pageSize) - 1);
  const currentPage = Math.min(page, maxPage);
  const visible = filtered.slice(
    currentPage * pageSize,
    currentPage * pageSize + pageSize
  );

  const handleFilterChange = (next: CategoryFilter) => {
    setFilter(next);
    setPage(0);
  };

  return (
    <section id="reviews" className="py-20 sm:py-28 bg-white">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-[600px]">
            <p className="text-[13px] font-semibold text-[#787880] mb-3">
              Customer Reviews
            </p>
            <h2 className="text-[32px] sm:text-[42px] font-bold tracking-[-0.035em] leading-[1.1] text-[#151517] text-balance">
              Teams ship calmer, faster, and on schedule.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1 p-1 bg-[#F4F4F0] rounded-full">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleFilterChange(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-[12px] font-medium transition-all whitespace-nowrap ${
                    filter === cat
                      ? 'bg-white text-[#151517] shadow-sm'
                      : 'text-[#57575e] hover:text-[#151517]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Review Cards */}
        <div className="mt-10 grid md:grid-cols-3 gap-6 items-stretch">
          {visible.map((item) => (
            <article
              key={item.id}
              className="rounded-[22px] bg-[#FCFCFA] border border-black/[0.07] p-7 flex flex-col justify-between transition-all hover:border-black/[0.16] hover:bg-white"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <div className="flex items-center gap-0.5" aria-label={`${item.rating} out of 5 stars`}>
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-[#151517] text-[#151517]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="text-[11px] font-medium text-[#787880]">
                    {item.platform}
                  </span>
                </div>

                <p className="text-[15px] leading-[1.65] text-[#242428]">
                  “{item.quote}”
                </p>

                <p className="mt-4 inline-block text-[12px] font-semibold text-[#151517] bg-[#F1FF8A] px-2.5 py-1 rounded-md">
                  {item.outcome}
                </p>
              </div>

              <div className="mt-7 pt-5 border-t border-black/[0.06] flex items-center gap-3">
                <span className="w-9 h-9 rounded-full bg-[#151517] text-[#EFFF73] text-[11px] font-bold inline-flex items-center justify-center shrink-0">
                  {item.initials}
                </span>
                <div className="min-w-0">
                  <p className="text-[13.5px] font-semibold text-[#151517] truncate">
                    {item.name}
                  </p>
                  <p className="text-[12px] text-[#787880] truncate">
                    {item.role} · {item.company}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Summary & Carousel Pagination */}
        <div className="mt-8 flex items-center justify-between gap-4">
          <p className="text-[13px] text-[#57575e] tabular-nums">
            <span className="font-semibold text-[#151517]">4.9 / 5</span> average across 280+ verified reviews
          </p>

          {maxPage > 0 && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPage((p) => (p === 0 ? maxPage : p - 1))}
                className="w-9 h-9 rounded-full border border-black/15 inline-flex items-center justify-center text-[#151517] hover:bg-[#151517] hover:text-white transition-colors"
                aria-label="Previous testimonials"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-[12px] font-mono tabular-nums text-[#787880] px-1">
                {currentPage + 1} / {maxPage + 1}
              </span>
              <button
                type="button"
                onClick={() => setPage((p) => (p === maxPage ? 0 : p + 1))}
                className="w-9 h-9 rounded-full border border-black/15 inline-flex items-center justify-center text-[#151517] hover:bg-[#151517] hover:text-white transition-colors"
                aria-label="Next testimonials"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
