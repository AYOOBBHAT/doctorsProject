"use client";

import { Suspense } from "react";
import type { InputProps } from "sanity";

/**
 * Studio 6 no longer wraps every form input in its own Suspense boundary.
 * Built-in lazy inputs (and plugin form components) can otherwise warn and
 * flash a generic skeleton. This boundary keeps a stable field height.
 */
export function SuspenseFormInput(props: InputProps) {
  return (
    <Suspense
      fallback={
        <div
          role="status"
          aria-live="polite"
          style={{
            minHeight: 52,
            borderRadius: 4,
            background:
              "linear-gradient(90deg, #f1f5f9 25%, #e2e8f0 37%, #f1f5f9 63%)",
            backgroundSize: "400% 100%",
          }}
        />
      }
    >
      {props.renderDefault(props)}
    </Suspense>
  );
}
