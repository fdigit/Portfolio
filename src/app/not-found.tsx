"use client";

import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
    return (
        <main className="flex-1 flex items-center justify-center px-4 py-20">
            <div className="editorial-card max-w-md w-full p-8 text-center flex flex-col items-center gap-4">
                <span className="type-label-md text-secondary">ERROR 404</span>
                <h1 className="type-headline-lg text-on-surface">Page not found</h1>
                <p className="type-body-md text-on-surface-variant text-pretty">
                    The page you&rsquo;re looking for doesn&rsquo;t exist or has been moved.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-primary hover:bg-primary-container transition-colors type-label-lg"
                    >
                        <Home className="w-4 h-4" aria-hidden="true" />
                        <span>Go home</span>
                    </Link>
                    <button
                        type="button"
                        onClick={() => window.history.back()}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant hover:bg-surface-container-low transition-colors type-label-lg cursor-pointer"
                    >
                        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                        <span>Go back</span>
                    </button>
                </div>
            </div>
        </main>
    );
}
