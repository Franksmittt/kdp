"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { QuoteForm } from "@/components/quote/QuoteForm";
import type { JobType } from "@/lib/lead";

function Form() {
  const job = useSearchParams().get("job");
  const initial: JobType = job === "empty" || job === "complex" || job === "exterior" ? job : "exterior";
  return <QuoteForm initialJob={initial} key={initial} />;
}

export function QuoteFormFromQuery() {
  return (
    <Suspense fallback={<QuoteForm initialJob="exterior" />}>
      <Form />
    </Suspense>
  );
}
