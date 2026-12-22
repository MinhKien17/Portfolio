const localeTags: Record<string, string> = {
  en: "en-US",
  vi: "vi-VN",
};

function parseDate(value: string): Date {
  return new Date(value.length === 7 ? `${value}-01T00:00:00` : `${value}T00:00:00`);
}

export function formatMonth(value: string, language: string): string {
  return new Intl.DateTimeFormat(localeTags[language] ?? "en-US", {
    month: "short",
    year: "numeric",
  }).format(parseDate(value));
}

export function formatDate(value: string, language: string): string {
  if (value.length === 7) return formatMonth(value, language);
  return new Intl.DateTimeFormat(localeTags[language] ?? "en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(parseDate(value));
}

export function formatScore(value: string, language: string): string {
  return language === "vi" ? value.replace(/(\d)\.(\d)/g, "$1,$2") : value;
}
