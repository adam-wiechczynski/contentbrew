"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AiActFooter from "@/components/AiActFooter";
import LoadingScreen from "@/components/LoadingScreen";
import { STORAGE_KEY, URL_ERROR_MESSAGE } from "@/lib/constants";
import type { GenerateResponse } from "@/lib/types";

export default function Home() {
  const router = useRouter();
  const [url, setUrl] = useState("");
  const [context, setContext] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [urlError, setUrlError] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    const trimmedUrl = url.trim();
    const trimmedContext = context.trim();
    if (!trimmedUrl || isLoading) return;

    if (!trimmedUrl.includes("coffeedesk.pl")) {
      setUrlError(URL_ERROR_MESSAGE);
      return;
    }

    setIsLoading(true);
    setUrlError(null);
    setError(null);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url: trimmedUrl,
          ...(trimmedContext && { context: trimmedContext }),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error ?? "Nie udało się wygenerować rekomendacji.");
      }

      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data as GenerateResponse));
      router.push("/wyniki");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Nie udało się wygenerować rekomendacji.",
      );
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-full bg-white">
      <main className="mx-auto max-w-2xl px-6 py-20 sm:px-10 sm:py-28">
        <header className="mb-20 text-center">
          <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-[#e5501d] uppercase">
            Coffeedesk
          </p>
          <h1 className="heading-tight text-4xl sm:text-5xl">ContentBrew</h1>
          <p className="mt-4 text-lg font-medium tracking-tight text-gray-600">
            System Doradczy
          </p>
          <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-gray-500">
            Wklej link do produktu ze sklepu Coffeedesk, a narzędzie przygotuje
            gotowe treści postów oraz briefy graficzne dopasowane do Instagrama,
            Facebooka i LinkedIn.
          </p>
        </header>

        {isLoading ? (
          <LoadingScreen />
        ) : (
          <section className="space-y-8 transition-opacity duration-500">
            <div>
              <label htmlFor="product-url" className="label-field">
                Link do produktu
              </label>
              <input
                id="product-url"
                type="url"
                value={url}
                onChange={(e) => {
                  setUrl(e.target.value);
                  if (urlError) setUrlError(null);
                }}
                placeholder="https://coffeedesk.pl/produkt/..."
                className="input-field-lg"
              />
              {urlError && (
                <p className="mt-3 text-sm text-red-600">{urlError}</p>
              )}
            </div>

            <div>
              <label htmlFor="campaign-context" className="label-field">
                Cel kampanii{" "}
                <span className="font-normal text-gray-400">(opcjonalnie)</span>
              </label>
              <textarea
                id="campaign-context"
                value={context}
                onChange={(e) => setContext(e.target.value)}
                placeholder="Dodatkowy cel komunikacji, np. Promocja -20% na Dzień Matki (opcjonalnie)"
                maxLength={150}
                rows={4}
                className="input-field-lg resize-none"
              />
            </div>

            <button
              type="button"
              onClick={handleGenerate}
              disabled={!url.trim()}
              className="btn-primary w-full"
            >
              Generuj rekomendacje
            </button>

            {error && (
              <p className="text-center text-sm text-red-600">{error}</p>
            )}
            <AiActFooter className="pt-6" />
          </section>
        )}
      </main>
    </div>
  );
}
