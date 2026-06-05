export default function AiActFooter({ className = "" }: { className?: string }) {
  return (
    <p
      className={`text-center text-xs leading-relaxed text-gray-400 ${className}`}
    >
      ⚠️ Treści generowane przez sztuczną inteligencję. Pamiętaj, aby zawsze
      zweryfikować fakty i dopasowanie przed publikacją.
    </p>
  );
}
