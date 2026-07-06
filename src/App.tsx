import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { BottomNav } from "@/components";
import { Discover } from "@/screens/Discover";
import { CreatorProfile } from "@/screens/CreatorProfile";
import { Dashboard } from "@/screens/Dashboard";
import { ComingSoon } from "@/screens/ComingSoon";

/**
 * App shell: mobile-first column (max-w-app, centered) on the tan ground,
 * real viewport height, active screen + BottomNav. Creator routes
 * (/dashboard/*) get the creator nav variant; everything else gets the
 * client nav variant. The creator-profile route hides the nav (it has its
 * own StickyBar + Sheet).
 */
export default function App() {
  const location = useLocation();
  const isCreatorSide = location.pathname.startsWith("/dashboard");
  const hideNav = location.pathname.startsWith("/creator/");

  return (
    <div className="min-h-screen bg-tan flex items-start justify-center">
      <div
        className="w-full max-w-app bg-tan flex flex-col shadow-soft"
        style={{ height: "100dvh" }}
      >
        <Routes>
          <Route path="/" element={<Discover />} />
          <Route path="/creator/:id" element={<CreatorProfile />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/dashboard/:tab" element={<Dashboard />} />
          <Route path="/bookings" element={<ComingSoon labelKey="bookings" />} />
          <Route path="/messages" element={<ComingSoon labelKey="messages" />} />
          <Route path="/saved" element={<ComingSoon labelKey="saved" />} />
          <Route path="*" element={<ComingSoon labelKey="notFound" />} />
        </Routes>

        {!hideNav && <BottomNav variant={isCreatorSide ? "creator" : "client"} />}
      </div>
    </div>
  );
}
