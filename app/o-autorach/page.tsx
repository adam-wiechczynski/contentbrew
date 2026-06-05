import Link from "next/link";

export default function OAutorachPage() {
  return (
    <div className="min-h-full bg-white">
      <main className="mx-auto max-w-2xl px-6 py-16 sm:px-10 sm:py-20">
        <h1 className="heading-tight text-3xl sm:text-4xl">
          O projekcie i autorach
        </h1>

        <section className="card mt-14 space-y-12 p-10">
          <div>
            <h2 className="heading-tight text-lg">Autorzy</h2>
            <ul className="mt-4 space-y-2 text-base leading-relaxed text-gray-600">
              <li>[Autor 1]</li>
              <li>[Autor 2]</li>
            </ul>
          </div>

          <div>
            <h2 className="heading-tight text-lg">Kontekst akademicki</h2>
            <p className="mt-4 text-base leading-relaxed text-gray-600">
              Projekt powstał jako praca zaliczeniowa w ramach studiów
              podyplomowych na kierunku{" "}
              <strong className="font-semibold text-gray-800">
                Sztuczna Inteligencja w Biznesie
              </strong>{" "}
              na uczelni{" "}
              <strong className="font-semibold text-gray-800">
                CDV (Collegium Da Vinci)
              </strong>
              .
            </p>
          </div>

          <div>
            <h2 className="heading-tight text-lg">Cel projektu</h2>
            <p className="mt-4 text-base leading-relaxed text-gray-600">
              ContentBrew to narzędzie doradcze stworzone z myślą o marketerach
              e-commerce. Jego celem jest optymalizacja i automatyzacja pracy
              nad komunikacją produktową — od analizy oferty po gotowe treści
              postów i briefy graficzne. Przy tym narzędzie utrzymuje spójny
              Tone of Voice marki Coffeedesk, dostosowując komunikat do
              specyfiki kanałów: Instagrama, Facebooka i LinkedIn.
            </p>
          </div>
        </section>

        <div className="mt-12 text-center">
          <Link href="/" className="btn-primary inline-flex px-10 py-3 text-sm">
            Wróć na stronę główną
          </Link>
        </div>
      </main>
    </div>
  );
}
