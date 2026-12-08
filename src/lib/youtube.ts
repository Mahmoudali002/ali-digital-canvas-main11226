export function getYoutubeId(url: string): string {
  if (!url) return "";
  const rx = /^.*(youtu\.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const m = url.match(rx);
  if (m && m[2]?.length === 11) return m[2];
  const shorts = url.match(/shorts\/([^?&#]+)/);
  if (shorts && shorts[1]) return shorts[1];
  return "";
}

export function isYoutubeShort(url: string): boolean {
  return /youtube\.com\/shorts\//i.test(url);
}
