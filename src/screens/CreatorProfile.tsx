import React, { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Avatar,
  Button,
  Card,
  Chip,
  Photo,
  SectionHeader,
  Stars,
  StickyBar,
  VerifiedBadge,
} from "@/components";
import { getCreatorById } from "@/data";
import { formatFollowers, formatUSD } from "@/lib/format";
import { useLanguage } from "@/i18n/LanguageProvider";
import { BookingSheet } from "./booking/BookingSheet";
import { CoverCarousel } from "./profile/CoverCarousel";
import { ShareToast } from "./profile/ShareToast";

/**
 * Creator Profile (route /creator/:id) — photo-forward header, identity
 * block, bio + tags, portfolio grid, services list, creator assets, and a
 * sticky Book Now bar that opens the (frozen-signature) BookingSheet.
 */
export function CreatorProfile() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t, lang } = useLanguage();
  const [bookingOpen, setBookingOpen] = useState(false);
  const [preselectServiceId, setPreselectServiceId] = useState<string | undefined>(undefined);
  const [liked, setLiked] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);
  const creator = id ? getCreatorById(id) : undefined;

  function openBooking(serviceId?: string) {
    setPreselectServiceId(serviceId);
    setBookingOpen(true);
  }

  const minPrice = useMemo(() => {
    if (!creator || creator.services.length === 0) return creator?.priceFrom ?? 0;
    return Math.min(...creator.services.map((s) => s.price));
  }, [creator]);

  const minDuration = useMemo(() => {
    if (!creator || creator.services.length === 0) return creator?.durationFromMin ?? 0;
    return Math.min(...creator.services.map((s) => s.durationMin));
  }, [creator]);

  if (!creator) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center gap-3 px-8 text-center">
        <p className="font-serif text-xl text-ink">{t.common.creatorNotFound}</p>
        <Button variant="secondary" onClick={() => navigate("/")}>
          {t.common.backToDiscover}
        </Button>
      </div>
    );
  }

  async function handleShare() {
    const url = `${window.location.origin}/creator/${creator!.id}`;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      // clipboard API unavailable — still show the toast, non-fatal for v0
    }
    setToastVisible(true);
    window.setTimeout(() => setToastVisible(false), 1800);
  }

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <ShareToast visible={toastVisible} message={t.common.linkCopied} />

      <div className="flex-1 overflow-y-auto no-scrollbar">
        <CoverCarousel
          photos={creator.coverPhotos}
          alt={creator.name}
          onBack={() => navigate(-1)}
          onShare={handleShare}
          liked={liked}
          onToggleLike={() => setLiked((v) => !v)}
        />

        <div className="px-4 pt-4">
          <div className="flex items-end gap-3 -mt-12 mb-1">
            <Avatar
              src={creator.avatar}
              alt={creator.name}
              size="xl"
              className="ring-4 ring-cream shadow-soft"
            />
          </div>

          <div className="flex items-center gap-1.5 mt-2">
            <h1 className="font-serif text-2xl font-bold text-ink leading-tight">
              {creator.name}
            </h1>
            {creator.verified && <VerifiedBadge />}
          </div>
          <p className="text-sm text-taupe font-medium mt-1">
            {creator.role[lang]} · {creator.city}, {creator.state}
          </p>
          <div className="flex items-center gap-1.5 text-[13px] text-ink mt-2 pb-4 border-b border-ink/10">
            <Stars rating={creator.rating} reviewCount={creator.reviewCount} />
            <span className="text-taupe">·</span>
            <span className="text-taupe">
              {formatFollowers(creator.followers)} {t.common.followers}
            </span>
          </div>

          <div className="flex flex-wrap gap-2 mt-4">
            {creator.tags.map((tag) => (
              <Chip key={tag.en} label={tag[lang]} uppercase />
            ))}
          </div>

          <p className="text-sm text-ink/80 leading-relaxed mt-4 pb-5 border-b border-ink/10">
            {creator.bio[lang]}
          </p>

          <SectionHeader title={t.profile.portfolio} onSeeAll={() => {}} className="mt-5 mb-3" />
          <div className="grid grid-cols-2 gap-2.5 pb-5 border-b border-ink/10">
            {creator.portfolio.slice(0, 6).map((src, i) => (
              <Photo key={`${src}-${i}`} src={src} alt={`${creator.name} portfolio ${i + 1}`} aspectRatio="1/1" />
            ))}
          </div>

          <p className="font-serif text-xl font-bold text-ink mt-5 mb-2">{t.profile.services}</p>
          <div className="flex flex-col border-b border-ink/10">
            {creator.services.map((s) => (
              <button
                key={s.id}
                onClick={() => openBooking(s.id)}
                className="flex items-center gap-3 py-3 border-t border-ink/10 text-left active:opacity-70 transition-opacity"
              >
                <div className="w-14 h-14 flex-shrink-0">
                  <Photo src={s.photo} alt="" aspectRatio="1/1" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-ink truncate">{s.name[lang]}</p>
                  <p className="text-xs text-taupe mt-0.5">
                    {s.durationMin} {t.common.min}
                  </p>
                </div>
                <span className="text-sm font-bold text-ink flex-shrink-0">
                  {formatUSD(s.price)}
                </span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="flex-shrink-0">
                  <path
                    d="M6 3l5 5-5 5"
                    stroke="#A89A8B"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            ))}
          </div>

          <SectionHeader title={t.profile.creatorAssets} className="mt-5 mb-3" />
          <div className="flex gap-3 pb-5">
            {creator.products.slice(0, 2).map((p) => (
              <Card key={p.id} padded={false} className="flex-1 overflow-hidden min-w-0">
                <Photo src={p.photo} alt="" aspectRatio="16/11" rounded="rounded-none" />
                <div className="p-3">
                  <p className="text-[13px] font-semibold text-ink leading-snug line-clamp-2">
                    {p.name[lang]}
                  </p>
                  <p className="text-xs text-taupe mt-1.5">{formatUSD(p.price)}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>

      <StickyBar
        left={
          <>
            <span className="text-sm font-bold text-ink">
              {t.profile.fromPrice(formatUSD(minPrice), `${minDuration} ${t.common.min}`)}
            </span>
          </>
        }
        right={<Button onClick={() => openBooking(undefined)}>{t.profile.bookNow}</Button>}
      />

      <BookingSheet
        creator={creator}
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
        preselectServiceId={preselectServiceId}
      />
    </div>
  );
}

export default CreatorProfile;
