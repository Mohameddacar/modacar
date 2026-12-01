"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function ClientRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/projects");
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-white text-secondary">
      <meta httpEquiv="refresh" content="0; url=/projects" />
      <p>Redirecting to projects...</p>
    </div>
  );
}

