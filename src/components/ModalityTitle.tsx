interface ModalityTitleProps {
  name: string;
  className?: string;
}

function bindLastTwoWords(text: string): string {
  const trimmed = text.trim();
  return trimmed.replace(/\s+([^\s]+)$/, "\u00A0$1");
}

export default function ModalityTitle({
  name,
  className = "",
}: ModalityTitleProps) {
  const match = name.match(/^(.*?)(\s*\([^)]+\))$/);

  if (!match) {
    return (
      <span className={`text-balance ${className}`}>
        {bindLastTwoWords(name)}
      </span>
    );
  }

  const mainPart = bindLastTwoWords(match[1]);
  const parenPartRaw = match[2].trim();
  const isShortParen = parenPartRaw.length <= 22;
  const parenPart = isShortParen
    ? parenPartRaw
    : bindLastTwoWords(parenPartRaw);

  return (
    <span className={`text-balance ${className}`}>
      <span>{mainPart} </span>
      <span
        className={`inline-block ${
          isShortParen ? "whitespace-nowrap" : "text-balance"
        }`}
      >
        {parenPart}
      </span>
    </span>
  );
}
