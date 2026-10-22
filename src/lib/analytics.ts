function publicUrl(value: string | undefined): string {
  if (!value?.trim()) return '';

  try {
    const url = new URL(value.trim());
    return ['https:', 'http:'].includes(url.protocol) ? url.toString() : '';
  } catch {
    return '';
  }
}

export const umamiConfig = {
  websiteId: process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID?.trim() ?? '',
  scriptUrl: publicUrl(process.env.NEXT_PUBLIC_UMAMI_SCRIPT_URL?.trim() || 'https://cloud.umami.is/script.js'),
  shareUrl: publicUrl(process.env.NEXT_PUBLIC_UMAMI_SHARE_URL),
  darkShareUrl: publicUrl(process.env.NEXT_PUBLIC_UMAMI_SHARE_URL_DARK),
};
