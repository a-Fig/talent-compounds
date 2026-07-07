import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { BottomNav } from "@/components";
import { Discover } from "@/screens/Discover";
import { CreatorProfile } from "@/screens/CreatorProfile";
import { Dashboard } from "@/screens/Dashboard";
import { StudioMenu } from "@/screens/dashboard/StudioMenu";
import { Account } from "@/screens/Account";
import { ComingSoon } from "@/screens/ComingSoon";

/**
 * App shell: mobile-first column (max-w-app, centered), real viewport
 * height, active screen + BottomNav. Creator routes (/dashboard/*) get the
 * creator nav variant AND the `.theme-studio` dark palette (see
 * docs/design-language.md §"Two-app split"); everything else gets the
 * client nav variant and the light (default :root) palette. The
 * creator-profile route hides the nav (it has its own StickyBar + Sheet).
 *
 * Theme boundary: `.theme-studio` is applied only to the app column, not the
 * page backdrop — but the backdrop is given a subtle dark tint behind the
 * Studio too (bg-black/40 over the tan ground) so the letterboxed edges on
 * desktop don't look like a light-mode frame around a dark app.
 */
export default function App() {
  const location = useLocation();
  const isCreatorSide = location.pathname.startsWith("/dashboard");
  const hideNav = location.pathname.startsWith("/creator/");

  return (
    <div
      className={`min-h-screen bg-tan flex items-start justify-center transition-colors duration-200 motion-reduce:transition-none ${
        isCreatorSide ? "bg-black/90" : ""
      }`}
    >
      <div
        className={`app-column w-full max-w-app flex flex-col shadow-soft ${
          isCreatorSide ? "theme-studio bg-tan" : "bg-tan"
        }`}
        style={{ height: "100dvh" }}
      >
        <Routes>
          <Route path="/" element={<Discover />} />
          <Route path="/creator/:id" element={<CreatorProfile />} />
          <Route path="/account" element={<Account />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/dashboard/menu" element={<StudioMenu />} />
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
