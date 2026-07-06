import React from "react";
import { Wordmark } from "@/components";

export interface ComingSoonProps {
  label: string;
}

export function ComingSoon({ label }: ComingSoonProps) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center gap-4 px-8 text-center">
      <Wordmark size="sm" />
      <p className="font-serif text-xl text-ink">{label}</p>
      <p className="text-sm text-taupe">This surface is coming soon.</p>
    </div>
  );
}

export default ComingSoon;
