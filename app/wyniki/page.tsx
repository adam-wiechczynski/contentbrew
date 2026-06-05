"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AiActFooter from "@/components/AiActFooter";
import StrategiaPanel from "@/components/StrategiaPanel";
import { STORAGE_KEY } from "@/lib/constants";
import { platforms } from "@/lib/platforms";
import type { GenerateResponse } from "@/lib/types";

type Tab = "post" | "brief";

const DEFAULT_TABS: Record<string, Tab> = {
  instagram: "post",
  facebook: "post",
  linkedin: "post",
};

export default function WynikiPage() {
  const router = useRouter();
  const [results, setResults] = useState<GenerateResponse | null>(null);
  const [activeTabs, setActiveTabs] = useState<Record<string, Tab>>(DEFAULT_TABS);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    if (!stored) {
      router.replace("/");
      return;
    }

    try {
      setResults(JSON.parse(stored) as GenerateResponse);
    } catch {
      sessionStorage.removeItem(STORAGE_KEY);
      router.replace("/");
    }
  }, [router]);

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      setCopiedKey(null);
    }
  };

  const handleNewCampaign = () => {
    sessionStorage.removeItem(STORAGE_KEY);
    router.push("/");
  };

  if (!results) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center bg-white">
        <div className="h-10 w-10 animate-spin rounded-full border-[3px] border-gray-100 border-t-[#e5501d]" />
      </div>
    );
  }

  return (
    <div className="min-h-full bg-white">
      <main className="mx-auto max-w-6xl px-6 py-16 sm:px-10 sm:py-24">
        {results.strategia && <StrategiaPanel strategia={results.strategia} />}

        <section className="grid gap-10 lg:grid-cols-3">
          {platforms.map((platform) => {
            const content = results[platform.id];
            const activeTab = activeTabs[platform.id] ?? "post";
            const postCopyKey = `${platform.id}-post`;
            const briefCopyKey = `${platform.id}-brief`;

            return (
              <article
                key={platform.id}
                className={`card-result flex flex-col border-t-4 ${platform.topBar}`}
              >
                <div className="flex h-full flex-col p-8">
                  <div className="mb-6 flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${platform.accent} text-white`}
                      >
                        {platform.icon}
                      </div>
                      <div>
                        <h2 className="heading-tight text-lg">
                          {platform.title}
                        </h2>
                        <p className="text-sm text-gray-500">
                          {platform.subtitle}
                        </p>
                      </div>
                    </div>
                    <div className="flex shrink-0 gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(postCopyKey, content.post)
                        }
                        className="btn-secondary px-3 py-1.5 text-xs"
                      >
                        {copiedKey === postCopyKey
                          ? "Skopiowano!"
                          : "Kopiuj post"}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(briefCopyKey, content.brief)
                        }
                        className="btn-secondary px-3 py-1.5 text-xs"
                      >
                        {copiedKey === briefCopyKey
                          ? "Skopiowano!"
                          : "Kopiuj brief"}
                      </button>
                    </div>
                  </div>

                  <div className="flex border-b border-gray-100">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveTabs((prev) => ({
                          ...prev,
                          [platform.id]: "post",
                        }))
                      }
                      className={`px-4 py-3 text-sm font-medium transition-colors ${
                        activeTab === "post"
                          ? "border-b-2 border-[#e5501d] text-gray-900"
                          : "text-gray-500 hover:text-gray-700"
                      }`}
                    >
                      Treść posta
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveTabs((prev) => ({
                          ...prev,
                          [platform.id]: "brief",
                        }))
                      }
                      className={`px-4 py-3 text-sm font-medium transition-colors ${
                        activeTab === "brief"
                          ? "border-b-2 border-[#e5501d] text-gray-900"
                          : "text-gray-500 hover:text-gray-700"
                      }`}
                    >
                      Brief grafika
                    </button>
                  </div>

                  <div className="mt-4 h-[280px] overflow-y-auto rounded-xl bg-gray-50/60 p-6">
                    <p className="post-content">
                      {activeTab === "post" ? content.post : content.brief}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </section>

        <div className="mt-20 flex flex-col items-center gap-10">
          <button
            type="button"
            onClick={handleNewCampaign}
            className="btn-primary px-12 py-4 text-base"
          >
            Wygeneruj nową kampanię
          </button>
          <AiActFooter />
        </div>
      </main>
    </div>
  );
}
