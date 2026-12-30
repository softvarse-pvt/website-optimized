"use client";

import React, {
  useEffect,
  useRef,
  useImperativeHandle,
  forwardRef,
  useCallback,
  useState,
} from "react";
import Script from "next/script";

export interface CaptchaHandle {
  reset: () => void;
}

export interface CaptchaProps {
  onVerify: (token: string) => void;
  onExpire?: () => void;
  onError?: () => void;
  className?: string;
}

// Cloudflare's official always-pass test sitekey for local/preview domains
const TURNSTILE_TEST_SITE_KEY = "1x00000000000000000000AA";
const DEFAULT_PRODUCTION_TURNSTILE_KEY = "0x4AAAAAAGGW0l7Cuu00bX0D";
const GOOGLE_TEST_SITE_KEY = "6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI";

function isPreviewOrLocalHost(hostname: string): boolean {
  return (
    hostname === "localhost" ||
    hostname === "127.0.0.1" ||
    hostname === "::1" ||
    hostname.endsWith(".run.app") ||
    hostname.endsWith(".local")
  );
}

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement | string,
        params: {
          sitekey: string;
          callback: (token: string) => void;
          "expired-callback"?: () => void;
          "error-callback"?: (error?: unknown) => void;
          theme?: "light" | "dark" | "auto";
        }
      ) => string;
      reset: (widgetId: string) => void;
      remove: (widgetId: string) => void;
    };
    grecaptcha?: {
      render: (
        container: HTMLElement | string,
        params: {
          sitekey: string;
          callback: (token: string) => void;
          "expired-callback"?: () => void;
          "error-callback"?: (error?: unknown) => void;
          theme?: "light" | "dark";
        }
      ) => number;
      reset: (widgetId: number) => void;
    };
  }
}

export const Captcha = forwardRef<CaptchaHandle, CaptchaProps>(function Captcha(
  { onVerify, onExpire, onError, className },
  ref
) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | number | null>(null);
  const [domainError, setDomainError] = useState(false);

  const onVerifyRef = useRef(onVerify);
  const onExpireRef = useRef(onExpire);
  const onErrorRef = useRef(onError);

  useEffect(() => {
    onVerifyRef.current = onVerify;
    onExpireRef.current = onExpire;
    onErrorRef.current = onError;
  });

  const isGoogle = !!process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

  const getSiteKey = useCallback((): string => {
    if (isGoogle) {
      return process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || GOOGLE_TEST_SITE_KEY;
    }
    const envKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
    if (envKey) return envKey;
    if (typeof window !== "undefined" && isPreviewOrLocalHost(window.location.hostname)) {
      return TURNSTILE_TEST_SITE_KEY;
    }
    return DEFAULT_PRODUCTION_TURNSTILE_KEY;
  }, [isGoogle]);

  const renderWidget = useCallback(() => {
    if (typeof window === "undefined") return;
    if (!containerRef.current) return;
    if (widgetIdRef.current !== null) return;

    const siteKey = getSiteKey();

    if (isGoogle) {
      if (window.grecaptcha && typeof window.grecaptcha.render === "function") {
        try {
          containerRef.current.innerHTML = "";
          const id = window.grecaptcha.render(containerRef.current, {
            sitekey: siteKey,
            callback: (token: string) => onVerifyRef.current(token),
            "expired-callback": () => onExpireRef.current?.(),
            "error-callback": () => onErrorRef.current?.(),
            theme: "light",
          });
          widgetIdRef.current = id;
        } catch (e) {
          console.error("reCAPTCHA render error:", e);
        }
      }
      return;
    }

    if (window.turnstile && typeof window.turnstile.render === "function") {
      try {
        containerRef.current.innerHTML = "";
        const id = window.turnstile.render(containerRef.current, {
          sitekey: siteKey,
          callback: (token: string) => {
            setDomainError(false);
            onVerifyRef.current(token);
          },
          "expired-callback": () => onExpireRef.current?.(),
          "error-callback": (err) => {
            const code = String(err ?? "");
            if (code === "110200") {
              setDomainError(true);
            } else {
              console.warn("Turnstile error callback:", err);
            }
            onErrorRef.current?.();
          },
          theme: "light",
        });
        widgetIdRef.current = id;
      } catch (e) {
        console.error("Turnstile render error:", e);
      }
    }
  }, [getSiteKey, isGoogle]);

  const reset = useCallback(() => {
    if (widgetIdRef.current === null) return;
    try {
      if (isGoogle && window.grecaptcha) {
        window.grecaptcha.reset(widgetIdRef.current as number);
      } else if (!isGoogle && window.turnstile) {
        window.turnstile.reset(widgetIdRef.current as string);
      }
    } catch (e) {
      console.warn("Captcha reset warning:", e);
    }
  }, [isGoogle]);

  useImperativeHandle(ref, () => ({
    reset,
  }));

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;

    const checkReady = () => {
      if (isGoogle) {
        return Boolean(window.grecaptcha && typeof window.grecaptcha.render === "function");
      }
      return Boolean(window.turnstile && typeof window.turnstile.render === "function");
    };

    if (checkReady()) {
      renderWidget();
    } else {
      interval = setInterval(() => {
        if (checkReady()) {
          if (interval) clearInterval(interval);
          renderWidget();
        }
      }, 50);
    }

    return () => {
      if (interval) clearInterval(interval);
      if (widgetIdRef.current !== null) {
        try {
          if (!isGoogle && window.turnstile) {
            window.turnstile.remove(widgetIdRef.current as string);
          }
        } catch {
          // Ignore cleanup errors on already-unmounted Turnstile widgets
        }
        widgetIdRef.current = null;
      }
    };
  }, [renderWidget, isGoogle]);

  const scriptSrc = isGoogle
    ? "https://www.google.com/recaptcha/api.js?render=explicit"
    : "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

  return (
    <>
      <Script
        src={scriptSrc}
        strategy="afterInteractive"
        onLoad={renderWidget}
        onReady={renderWidget}
      />
      <div className="flex flex-col items-center justify-center w-full min-h-[68px]">
        <div
          ref={containerRef}
          className={`flex justify-center items-center w-full min-h-[65px] ${className || ""}`}
        />
        {domainError && (
          <p className="text-xs text-slate-600 text-center mt-2">
            Security verification is not configured for this domain. Add{" "}
            <span className="font-semibold text-[#0d1f5c]">
              {typeof window !== "undefined" ? window.location.hostname : "this host"}
            </span>{" "}
            to your Cloudflare Turnstile widget settings.
          </p>
        )}
      </div>
    </>
  );
});
