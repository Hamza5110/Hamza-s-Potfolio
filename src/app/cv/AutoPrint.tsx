"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function AutoPrint() {
  const searchParams = useSearchParams();
  
  useEffect(() => {
    if (searchParams.get('download') === 'true') {
      const timer = setTimeout(() => {
        window.print();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [searchParams]);

  return null;
}

export default function CVWrapper() {
  return (
    <Suspense fallback={null}>
      <AutoPrint />
    </Suspense>
  );
}
