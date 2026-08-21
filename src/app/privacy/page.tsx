"use client";

import React from "react";
import { useRouter } from "next/navigation";
import PrivacyPolicyView from "@/components/views/PrivacyPolicyView";

export default function PrivacyPage() {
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
      <PrivacyPolicyView onBackClick={handleBack} />
    </div>
  );
}
