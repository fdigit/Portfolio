"use client";

import { Toaster as SonnerToaster } from "sonner";

export function Toaster() {
    return (
        <SonnerToaster
            position="top-right"
            richColors
            closeButton
            toastOptions={{
                style: {
                    background: "var(--color-surface-container-lowest)",
                    color: "var(--color-on-surface)",
                    border: "1px solid var(--color-outline-variant)",
                    borderRadius: "12px",
                },
            }}
        />
    );
}
