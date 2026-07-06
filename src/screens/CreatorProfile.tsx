import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button, Card, Chip, Stars, VerifiedBadge } from "@/components";
import { getCreatorById } from "@/data";
import { BookingSheet } from "./booking/BookingSheet";

/**
 * Stub screen — proves the /creator/:id route + data lookup + BookingSheet
 * wiring. Screen agents replace the body but should keep the same route
 * param contract and the "Book Now" -> BookingSheet open pattern.
 */
export function CreatorProfile() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [bookingOpen, setBookingOpen] = useState(false);
  const creator = id ? getCreatorById(id) : undefined;

  if (!creator) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center gap-3 px-8 text-center">
        <p className="font-serif text-xl text-ink">Creator not found</p>
        <Button variant="secondary" onClick={() => navigate("/")}>
          Back to Discover
        </Button>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-4 pb-4">
        <p className="text-center text-xs text-taupe mb-4">
          Creator Profile — stub screen (foundation proof)
        </p>

        <div className="flex items-center gap-2 mb-1">
          <h1 className="font-serif text-2xl font-bold text-ink">{creator.name}</h1>
          {creator.verified && <VerifiedBadge />}
        </div>
        <p className="text-sm text-ink font-medium">
          {creator.role} · {creator.city}
        </p>
        <Stars rating={creator.rating} reviewCount={creator.reviewCount} className="mt-2" />

        <div className="flex flex-wrap gap-2 mt-4 mb-4">
          {creator.tags.map((tag) => (
            <Chip key={tag} label={tag} uppercase />
          ))}
        </div>

        <p className="text-sm text-ink/80 leading-relaxed mb-4">{creator.bio}</p>

        <p className="font-serif text-lg font-bold text-ink mb-2">Services</p>
        <div className="flex flex-col gap-2">
          {creator.services.map((s) => (
            <Card key={s.id} className="flex items-center justify-between">
              <span className="text-sm font-semibold text-ink">{s.name}</span>
              <span className="text-xs text-taupe">
                ${s.price} · {s.durationMin} min
              </span>
            </Card>
          ))}
        </div>
      </div>

      <div className="flex-shrink-0 flex items-center justify-between gap-4 px-5 py-3.5 pb-6 border-t border-ink/10 bg-cream">
        <div className="flex flex-col">
          <span className="text-sm font-bold text-ink">from ${creator.priceFrom}</span>
          <span className="text-xs text-taupe underline underline-offset-2">
            {creator.durationFromMin} min
          </span>
        </div>
        <Button onClick={() => setBookingOpen(true)}>Book Now</Button>
      </div>

      <BookingSheet
        creator={creator}
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}

export default CreatorProfile;
