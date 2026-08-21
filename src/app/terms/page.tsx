"use client";

import React from "react";
import { useRouter } from "next/navigation";
import TermsConditionsView from "@/components/views/TermsConditionsView";

export default function TermsPage() {
  const router = useRouter();

  const handleBack = () => {
    const lastView = localStorage.getItem("last_casting_view");
    if (lastView) {
      router.push("/");
    } else {
      router.back();
    }
  };

  return (
    <div className="min-h-screen bg-appBg text-appText py-8">
      <TermsConditionsView onBackClick={handleBack} />
    </div>
  );
}
