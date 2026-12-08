import {useState, useMemo, type FormEvent} from 'react';
import {Star, Plus, X} from 'lucide-react';
import {
  BUSINESS_INFO,
  INITIAL_REVIEWS,
  type GoogleReview,
} from '../data/serviceData';

type ReviewFilter = 'all' | 'with_text' | 'five_star' | 'critical';

const LOCAL_REVIEWS_KEY = 'atak_oto_local_reviews_v1';

function loadLocalReviews(): GoogleReview[] {
  try {
    const raw = window.localStorage.getItem(LOCAL_REVIEWS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function ReviewsSection() {
  const [localReviews, setLocalReviews] = useState<GoogleReview[]>(() =>
    loadLocalReviews(),
  );
  const [filter, setFilter] = useState<ReviewFilter>('all');
  const [showAll, setShowAll] = useState(false);
  const [isComposerOpen, setIsComposerOpen] = useState(false);

  const [authorName, setAuthorName] = useState('');
  const [ratingInput, setRatingInput] = useState(5);
  const [commentInput, setCommentInput] = useState('');
  const [formError, setFormError] = useState('');

  const allReviews = useMemo(
    () => [...localReviews, ...INITIAL_REVIEWS],
    [localReviews],
  );

  const ratingStats = useMemo(() => {
    const counts = {5: 0, 4: 0, 3: 0, 2: 0, 1: 0};
    let sum = 0;
    for (const rev of allReviews) {
      sum += rev.rating;
      const key = Math.min(5, Math.max(1, Math.round(rev.rating))) as
        | 1
        | 2
        | 3
        | 4
        | 5;
      counts[key] += 1;
    }
    const avg = allReviews.length > 0 ? sum / allReviews.length : 4.4;
    return {
      total: allReviews.length,
      averageFormatted: avg.toFixed(1).replace('.', ','),
      counts,
    };
  }, [allReviews]);

  const filteredReviews = useMemo(() => {
    switch (filter) {
      case 'with_text':
        return allReviews.filter((r) => r.comment.trim().length > 0);
      case 'five_star':
        return allReviews.filter((r) => r.rating === 5);
      case 'critical':
        return allReviews.filter((r) => r.rating <= 3);
      default:
        return allReviews;
    }
  }, [allReviews, filter]);

  const displayedReviews = showAll
    ? filteredReviews
    : filteredReviews.slice(0, 3);

  const handleAddReview = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = authorName.trim();
    const trimmedComment = commentInput.trim();

    if (trimmedName.length < 2) {
      setFormError('Lütfen adınızı veya rumuzunuzu yazın.');
      return;
    }
    if (trimmedComment.length < 4) {
      setFormError('Lütfen kısa bir değerlendirme metni ekleyin.');
      return;
    }

    const newReview: GoogleReview = {
      id: `local-${Date.now()}`,
      author: trimmedName,
      rating: ratingInput,
      dateLabel: 'şimdi',
      comment: trimmedComment,
      isLocalDraft: true,
    };

    const nextLocal = [newReview, ...localReviews];
    setLocalReviews(nextLocal);
    try {
      window.localStorage.setItem(LOCAL_REVIEWS_KEY, JSON.stringify(nextLocal));
    } catch {
      // Ignore storage quota errors
    }

    setAuthorName('');
    setRatingInput(5);
    setCommentInput('');
    setFormError('');
    setIsComposerOpen(false);
    setFilter('all');
  };

  return (
    <div className="pt-12 border-t border-zinc-800">
      {/* Summary & Rating Breakdown */}
      <div className="grid grid-cols-1 gap-8 border-b border-zinc-800 pb-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <p className="text-xs font-medium text-zinc-400">
            Google Değerlendirmeleri · Yorumlar doğrulanmamıştır
          </p>
          <div className="mt-3 flex items-baseline gap-4">
            <span className="font-mono text-5xl font-bold tracking-tight text-white tabular-nums sm:text-6xl">
              {ratingStats.averageFormatted}
            </span>
            <div>
              <div
                className="flex items-center gap-1"
                aria-label={`${ratingStats.averageFormatted} / 5 puan`}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`h-4 w-4 ${
                      star <= 4
                        ? 'fill-[#F97316] text-[#F97316]'
                        : 'fill-[#F97316]/40 text-[#F97316]'
                    }`}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="mt-1 font-mono text-xs text-zinc-400 tabular-nums">
                5 üzerinden · {ratingStats.total} değerlendirme
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-zinc-300">
            Paylaşılan yorumlarda öne çıkan ifade:{' '}
            <span className="font-semibold text-[#F97316]">
              “{BUSINESS_INFO.highlightQuote}”
            </span>
          </p>
        </div>

        <div className="lg:col-span-4">
          <div className="space-y-2">
            {([5, 4, 3, 2, 1] as const).map((starLevel) => {
              const count = ratingStats.counts[starLevel];
              const pct =
                ratingStats.total > 0
                  ? Math.round((count / ratingStats.total) * 100)
                  : 0;
              return (
                <div key={starLevel} className="flex items-center gap-3 text-xs">
                  <span className="w-8 font-mono font-medium text-zinc-300 tabular-nums">
                    {starLevel} ★
                  </span>
                  <div className="h-2 flex-1 overflow-hidden rounded-sm bg-zinc-800">
                    <div
                      className="h-full bg-[#F97316] transition-transform duration-150"
                      style={{width: `${pct}%`}}
                    />
                  </div>
                  <span className="w-8 text-right font-mono text-zinc-400 tabular-nums">
                    {count}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col items-start gap-3 lg:col-span-3 lg:items-end">
          <button
            type="button"
            onClick={() => setIsComposerOpen((prev) => !prev)}
            className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg border border-zinc-700 bg-[#111114] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#F97316] hover:text-[#F97316] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]">
            {isComposerOpen ? (
              <>
                <X className="h-4 w-4" aria-hidden="true" />
                <span>Kapat</span>
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>Yorum Ekle</span>
              </>
            )}
          </button>
          <p className="text-xs text-zinc-500 lg:text-right">
            Eklenen yorumlar bu tarayıcıda yerel önizleme olarak saklanır.
          </p>
        </div>
      </div>

      {/* Inline Review Composer */}
      {isComposerOpen && (
        <form
          onSubmit={handleAddReview}
          className="mt-8 rounded-xl border border-zinc-800 bg-[#111114] p-6">
          <h3 className="font-display text-lg font-bold text-white">
            Deneyiminizi Paylaşın
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="review-author"
                className="block text-xs font-medium text-zinc-300">
                Ad Soyad
              </label>
              <input
                id="review-author"
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="Örn. Mehmet Kaya"
                className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-[#09090B] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#F97316] focus:outline-none"
              />
            </div>
            <div>
              <span className="block text-xs font-medium text-zinc-300">
                Puanınız
              </span>
              <div className="mt-1.5 flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRatingInput(star)}
                    aria-label={`${star} yıldız`}
                    className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border transition-colors ${
                      star <= ratingInput
                        ? 'border-[#F97316] bg-[#F97316]/15 text-[#F97316]'
                        : 'border-zinc-700 bg-[#09090B] text-zinc-500'
                    }`}>
                    <Star
                      className={`h-4 w-4 ${
                        star <= ratingInput ? 'fill-[#F97316]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4">
            <label
              htmlFor="review-comment"
              className="block text-xs font-medium text-zinc-300">
              Yorumunuz
            </label>
            <textarea
              id="review-comment"
              rows={3}
              value={commentInput}
              onChange={(e) => setCommentInput(e.target.value)}
              placeholder="Servis kalitesi, işçilik veya iletişim hakkındaki görüşleriniz..."
              className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-[#09090B] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#F97316] focus:outline-none"
            />
          </div>

          {formError && (
            <p className="mt-3 text-xs font-medium text-red-400" role="alert">
              {formError}
            </p>
          )}

          <div className="mt-4 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setIsComposerOpen(false)}
              className="min-h-[40px] cursor-pointer rounded-lg px-4 py-2 text-xs font-medium text-zinc-400 hover:text-white">
              İptal
            </button>
            <button
              type="submit"
              className="min-h-[40px] cursor-pointer rounded-lg bg-[#F97316] px-5 py-2 text-xs font-bold text-zinc-950 hover:bg-[#FB923C]">
              Değerlendirmeyi Kaydet
            </button>
          </div>
        </form>
      )}

      {/* Filter Controls */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Yorum filtresi"
          className="flex flex-wrap items-center gap-1 rounded-lg border border-zinc-800 bg-[#111114] p-1">
          {(
            [
              {id: 'all', label: `Tümü (${allReviews.length})`},
              {
                id: 'with_text',
                label: `Yorum Yazılı (${allReviews.filter((r) => r.comment.trim()).length})`,
              },
              {
                id: 'five_star',
                label: `5 Yıldız (${allReviews.filter((r) => r.rating === 5).length})`,
              },
              {
                id: 'critical',
                label: `Eleştirel (${allReviews.filter((r) => r.rating <= 3).length})`,
              },
            ] as const
          ).map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setFilter(tab.id);
                  setShowAll(false);
                }}
                className={`min-h-[36px] cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  active
                    ? 'bg-[#F97316] text-zinc-950'
                    : 'text-zinc-400 hover:text-white'
                }`}>
                {tab.label}
              </button>
            );
          })}
        </div>

        <p className="text-xs text-zinc-400">
          Gösterilen:{' '}
          <span className="font-mono text-zinc-200 tabular-nums">
            {displayedReviews.length}
          </span>{' '}
          /{' '}
          <span className="font-mono text-zinc-200 tabular-nums">
            {filteredReviews.length}
          </span>
        </p>
      </div>

      {/* Review Cards Grid */}
      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {displayedReviews.map((review) => (
          <article
            key={review.id}
            className="flex flex-col justify-between rounded-xl border border-zinc-800 bg-[#111114] p-5">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    {review.author}
                  </h3>
                  <p className="mt-0.5 text-xs text-zinc-400">
                    <span>
                      {review.isLocalDraft ? 'Yerel Önizleme' : 'Google yorumu'}
                    </span>
                    <span aria-hidden="true" className="mx-1.5">
                      ·
                    </span>
                    <span>{review.dateLabel}</span>
                    {review.edited && (
                      <>
                        <span aria-hidden="true" className="mx-1.5">
                          ·
                        </span>
                        <span>düzenlendi</span>
                      </>
                    )}
                  </p>
                </div>
                <span className="font-mono text-xs font-bold text-[#F97316] tabular-nums whitespace-nowrap shrink-0">
                  {review.rating}/5
                </span>
              </div>

              <div className="mt-3 flex items-center gap-0.5" aria-hidden="true">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    className={`h-3.5 w-3.5 ${
                      s <= review.rating
                        ? 'fill-[#F97316] text-[#F97316]'
                        : 'fill-zinc-700 text-zinc-700'
                    }`}
                  />
                ))}
              </div>

              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                {review.comment.trim() ? (
                  review.comment
                ) : (
                  <span className="italic text-zinc-500">
                    Kullanıcı yalnızca puan değerlendirmesi bıraktı.
                  </span>
                )}
              </p>
            </div>
          </article>
        ))}
      </div>

      {filteredReviews.length > 3 && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="min-h-[42px] cursor-pointer rounded-lg border border-zinc-700 bg-[#111114] px-5 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#F97316] hover:text-[#F97316]">
            {showAll
              ? 'Daha Az Göster'
              : `Tümünü Göster (${filteredReviews.length})`}
          </button>
        </div>
      )}
    </div>
  );
}
