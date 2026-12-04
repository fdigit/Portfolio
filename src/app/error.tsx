"use client";

import { AlertCircle } from "lucide-react";

export default function Error({
    error: _error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    void _error;

    return (
        <main className="flex-1 flex items-center justify-center px-4 py-20">
            <div className="editorial-card max-w-md w-full p-8 flex flex-col items-start gap-4">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-error-container text-on-error-container">
                    <AlertCircle className="w-5 h-5" aria-hidden="true" />
                </div>
                <h1 className="type-headline-md text-on-surface">Something went wrong</h1>
                <p className="type-body-md text-on-surface-variant">
                    An unexpected error occurred. Please try again.
                </p>
                <button
                    type="button"
                    onClick={reset}
                    className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-primary text-on-primary hover:bg-primary-container transition-colors type-label-lg cursor-pointer"
                >
                    Try again
                </button>
            </div>
        </main>
    );
}
