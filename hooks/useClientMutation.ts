"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

type ClientMutationOptions = {
  action: () => Promise<void>;
  errorMessage: string;
  onSuccess?: () => void;
};

function formatMutationError(error: unknown, fallback: string): string {
  if (error instanceof Error && error.message.trim()) {
    return `${fallback}: ${error.message}`;
  }

  return fallback;
}

/** Next rejects the action promise once it has followed the redirect. */
function isRedirect(error: unknown): boolean {
  return (
    error instanceof Error &&
    "digest" in error &&
    String(error.digest).startsWith("NEXT_REDIRECT")
  );
}

export function useClientMutation() {
  const router = useRouter();
  const [isRefreshing, startTransition] = useTransition();
  const [isWorking, setIsWorking] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  function runMutation({
    action,
    errorMessage: fallbackErrorMessage,
    onSuccess,
  }: ClientMutationOptions) {
    setIsWorking(true);
    setErrorMessage(null);

    const handleFailure = (error: unknown) => {
      if (isRedirect(error)) return;
      console.error(`${fallbackErrorMessage}:`, error);
      setErrorMessage(formatMutationError(error, fallbackErrorMessage));
    };

    let actionResult: Promise<void>;
    try {
      actionResult = action();
    } catch (error) {
      handleFailure(error);
      setIsWorking(false);
      return;
    }

    void actionResult
      .then(() => {
        onSuccess?.();
        startTransition(() => router.refresh());
      })
      .catch(handleFailure)
      .finally(() => {
        setIsWorking(false);
      });
  }

  return {
    clearError: () => setErrorMessage(null),
    errorMessage,
    isBusy: isRefreshing || isWorking,
    runMutation,
  };
}
