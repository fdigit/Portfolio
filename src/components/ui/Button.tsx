"use client";

import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "outline" | "ghost";
    size?: "sm" | "md" | "lg";
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "primary", size = "md", ...props }, ref) => {
        const variants = {
            primary:
                "bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container dark:hover:text-white",
            secondary:
                "bg-surface-container-low text-on-surface border border-outline-variant hover:bg-surface-container",
            outline:
                "bg-surface-container-lowest text-on-surface border border-outline-variant hover:bg-surface-container-low",
            ghost: "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low",
        };

        const sizes = {
            sm: "px-4 py-1.5 type-label-lg",
            md: "px-6 py-2.5 type-label-lg",
            lg: "px-6 py-3.5 type-label-lg",
        };

        return (
            <button
                ref={ref}
                className={cn(
                    "inline-flex items-center justify-center gap-2 rounded-full transition-colors duration-120 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
                    variants[variant],
                    sizes[size],
                    className
                )}
                {...props}
            />
        );
    }
);

Button.displayName = "Button";
