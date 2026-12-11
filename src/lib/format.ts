import { siteConfig } from '../config/siteConfig';

export function formatPhone(): string {
  return siteConfig.phoneDisplay;
}

export function absoluteUrl(path: string): string {
  return new URL(path, siteConfig.url).toString();
}
