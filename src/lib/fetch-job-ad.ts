import { lookup } from "node:dns/promises";
import { isIP } from "node:net";

const FETCH_TIMEOUT_MS = 6500;
const MAX_REDIRECTS = 3;
const MAX_HTML_BYTES = 1_000_000;
const MAX_DESCRIPTION_CHARS = 6500;

export interface FetchedJobAd {
  ok: true;
  url: string;
  title?: string;
  company?: string;
  location?: string;
  employmentType?: string;
  content: string;
}

export interface FetchJobAdError {
  ok: false;
  reason: string;
}

export type FetchJobAdResult = FetchedJobAd | FetchJobAdError;

function isPrivateIPv4(ip: string): boolean {
  const parts = ip.split(".").map(Number);
  if (parts.length !== 4 || parts.some((n) => Number.isNaN(n))) return true;
  const [a = 0, b = 0] = parts;
  if (a === 0 || a === 10 || a === 127) return true;
  if (a === 169 && b === 254) return true;
  if (a === 172 && b >= 16 && b <= 31) return true;
  if (a === 192 && b === 168) return true;
  if (a === 100 && b >= 64 && b <= 127) return true;
  if (a >= 224) return true;
  return false;
}

function isPrivateIPv6(ip: string): boolean {
  const normalized = ip.toLowerCase();
  if (normalized === "::" || normalized === "::1") return true;
  if (normalized.startsWith("fc") || normalized.startsWith("fd")) return true;
  if (
    normalized.startsWith("fe8") ||
    normalized.startsWith("fe9") ||
    normalized.startsWith("fea") ||
    normalized.startsWith("feb")
  ) {
    return true;
  }
  const v4MappedMatch = /^::ffff:(\d+\.\d+\.\d+\.\d+)$/.exec(normalized);
  if (v4MappedMatch?.[1]) {
    return isPrivateIPv4(v4MappedMatch[1]);
  }
  return false;
}

function isPrivateIp(address: string): boolean {
  const family = isIP(address);
  if (family === 4) return isPrivateIPv4(address);
  if (family === 6) return isPrivateIPv6(address);
  return true;
}

async function validatePublicHttpsUrl(rawUrl: string): Promise<URL> {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl.trim());
  } catch {
    throw new Error("Invalid URL format.");
  }

  if (parsed.protocol !== "https:") {
    throw new Error("Only public HTTPS URLs are supported.");
  }

  if (parsed.username || parsed.password) {
    throw new Error("URLs with credentials are not allowed.");
  }

  if (parsed.port && parsed.port !== "443") {
    throw new Error("Non-standard ports are not allowed.");
  }

  const host = parsed.hostname.toLowerCase();
  if (
    !host ||
    !host.includes(".") ||
    isIP(host) !== 0 ||
    host === "localhost" ||
    host.endsWith(".localhost") ||
    host.endsWith(".local") ||
    host.endsWith(".internal") ||
    host.endsWith(".home.arpa")
  ) {
    throw new Error("Host is not a public domain.");
  }

  const records = await lookup(host, { all: true });
  if (records.length === 0) {
    throw new Error("Could not resolve hostname.");
  }
  for (const record of records) {
    if (isPrivateIp(record.address)) {
      throw new Error("Target host resolves to a non-public IP address.");
    }
  }

  return parsed;
}

function decodeHtmlEntities(text: string): string {
  const named: Record<string, string> = {
    "&nbsp;": " ",
    "&amp;": "&",
    "&lt;": "<",
    "&gt;": ">",
    "&quot;": '"',
    "&#39;": "'",
    "&apos;": "'",
    "&ndash;": "–",
    "&mdash;": "—",
    "&bull;": "•",
    "&aring;": "å",
    "&Aring;": "Å",
    "&oslash;": "ø",
    "&Oslash;": "Ø",
    "&aelig;": "æ",
    "&AElig;": "Æ",
  };

  return text
    .replace(
      /&(?:nbsp|amp|lt|gt|quot|apos|ndash|mdash|bull|aring|Aring|oslash|Oslash|aelig|AElig|#39);/g,
      (match) => named[match] ?? match,
    )
    .replace(/&#(\d+);/g, (_, dec: string) => {
      const code = Number.parseInt(dec, 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : "";
    })
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex: string) => {
      const code = Number.parseInt(hex, 16);
      return Number.isFinite(code) ? String.fromCodePoint(code) : "";
    });
}

function htmlToPlainText(html: string): string {
  return decodeHtmlEntities(
    html
      .replace(/<!--[\s\S]*?-->/g, " ")
      .replace(/<(script|style|noscript|svg)[^>]*>[\s\S]*?<\/\1>/gi, " ")
      .replace(/<(br|\/p|\/div|\/li|\/h[1-6]|\/tr)\b[^>]*>/gi, "\n")
      .replace(/<li\b[^>]*>/gi, "• ")
      .replace(/<[^>]+>/g, " "),
  )
    .replace(/[ \t\r\f\v]+/g, " ")
    .replace(/\n[ \t]+/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function findJobPostingNode(value: unknown): Record<string, unknown> | null {
  if (!value || typeof value !== "object") return null;

  if (Array.isArray(value)) {
    for (const item of value) {
      const found = findJobPostingNode(item);
      if (found) return found;
    }
    return null;
  }

  const obj = value as Record<string, unknown>;
  const typeVal = obj["@type"];
  const isJobPosting =
    typeVal === "JobPosting" ||
    (Array.isArray(typeVal) && typeVal.includes("JobPosting"));

  if (isJobPosting) return obj;

  if (Array.isArray(obj["@graph"])) {
    const found = findJobPostingNode(obj["@graph"]);
    if (found) return found;
  }

  return null;
}

function extractLocation(rawLocation: unknown): string | undefined {
  if (!rawLocation) return undefined;
  if (typeof rawLocation === "string") return rawLocation.trim() || undefined;

  const locations = Array.isArray(rawLocation) ? rawLocation : [rawLocation];
  const parts: string[] = [];

  for (const loc of locations) {
    if (!loc || typeof loc !== "object") continue;
    const locObj = loc as Record<string, unknown>;
    const address = locObj.address as Record<string, unknown> | string | undefined;
    if (typeof address === "string" && address.trim()) {
      parts.push(address.trim());
    } else if (address && typeof address === "object") {
      const pieces = [
        address.addressLocality,
        address.addressRegion,
        address.addressCountry,
      ].filter((v): v is string => typeof v === "string" && v.trim() !== "");
      if (pieces.length > 0) parts.push(pieces.join(", "));
    } else if (typeof locObj.name === "string" && locObj.name.trim()) {
      parts.push(locObj.name.trim());
    }
  }

  return parts.length > 0 ? Array.from(new Set(parts)).join(" / ") : undefined;
}

function extractFromJsonLd(
  html: string,
  finalUrl: string,
): FetchedJobAd | null {
  const scriptRegex =
    /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;

  let match: RegExpExecArray | null;
  while ((match = scriptRegex.exec(html)) !== null) {
    const rawJson = match[1]?.trim();
    if (!rawJson) continue;

    try {
      const parsed: unknown = JSON.parse(rawJson);
      const job = findJobPostingNode(parsed);
      if (!job) continue;

      const title = typeof job.title === "string" ? job.title.trim() : undefined;
      const org = job.hiringOrganization as Record<string, unknown> | undefined;
      const company =
        org && typeof org.name === "string" ? org.name.trim() : undefined;
      const location = extractLocation(job.jobLocation);
      const employmentType = Array.isArray(job.employmentType)
        ? job.employmentType.filter((v): v is string => typeof v === "string").join(", ")
        : typeof job.employmentType === "string"
          ? job.employmentType.trim()
          : undefined;

      const rawDesc =
        typeof job.description === "string" ? job.description : "";
      const cleanDesc = htmlToPlainText(rawDesc).slice(0, MAX_DESCRIPTION_CHARS);

      if (cleanDesc.length >= 80) {
        return {
          ok: true,
          url: finalUrl,
          title,
          company,
          location,
          employmentType,
          content: cleanDesc,
        };
      }
    } catch {
      // Ignore malformed JSON-LD blocks
    }
  }

  return null;
}

function extractFromHtmlBody(
  html: string,
  finalUrl: string,
): FetchedJobAd | null {
  const titleMatch = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(html);
  const title = titleMatch?.[1]
    ? decodeHtmlEntities(titleMatch[1]).replace(/\s+/g, " ").trim()
    : undefined;

  const mainMatch =
    /<main\b[^>]*>([\s\S]*?)<\/main>/i.exec(html) ??
    /<article\b[^>]*>([\s\S]*?)<\/article>/i.exec(html) ??
    /<body\b[^>]*>([\s\S]*?)<\/body>/i.exec(html);

  const sectionHtml = (mainMatch?.[1] ?? html)
    .replace(/<(nav|header|footer)\b[^>]*>[\s\S]*?<\/\1>/gi, " ");

  const content = htmlToPlainText(sectionHtml).slice(0, MAX_DESCRIPTION_CHARS);
  if (content.length < 120) return null;

  return {
    ok: true,
    url: finalUrl,
    title,
    content,
  };
}

async function readLimitedText(response: Response): Promise<string> {
  if (!response.body) return "";
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let bytesRead = 0;
  let result = "";

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytesRead += value.byteLength;
      result += decoder.decode(value, { stream: true });
      if (bytesRead >= MAX_HTML_BYTES) {
        await reader.cancel();
        break;
      }
    }
    result += decoder.decode();
  } finally {
    reader.releaseLock();
  }

  return result;
}

export async function fetchJobAdFromUrl(
  rawUrl: string,
): Promise<FetchJobAdResult> {
  try {
    let currentUrl = await validatePublicHttpsUrl(rawUrl);

    if (currentUrl.hostname.toLowerCase().includes("linkedin.com")) {
      return {
        ok: false,
        reason:
          "LinkedIn job pages require sign-in and cannot be fetched directly. Ask the visitor to copy and paste the job description text.",
      };
    }

    let response: Response | null = null;

    for (let redirectCount = 0; redirectCount <= MAX_REDIRECTS; redirectCount++) {
      response = await fetch(currentUrl.toString(), {
        method: "GET",
        redirect: "manual",
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
        headers: {
          Accept: "text/html,application/xhtml+xml,text/plain;q=0.9,*/*;q=0.8",
          "Accept-Language": "nb-NO,nb;q=0.9,en;q=0.8",
        },
      });

      if (
        response.status >= 300 &&
        response.status < 400 &&
        response.headers.get("location")
      ) {
        const nextUrl = new URL(
          response.headers.get("location")!,
          currentUrl,
        ).toString();
        currentUrl = await validatePublicHttpsUrl(nextUrl);
        continue;
      }

      break;
    }

    if (!response || !response.ok) {
      return {
        ok: false,
        reason: `Could not load the page (HTTP ${response?.status ?? "error"}). Ask the visitor to paste the job description text instead.`,
      };
    }

    const contentType = (response.headers.get("content-type") ?? "").toLowerCase();
    if (
      !contentType.includes("text/html") &&
      !contentType.includes("application/xhtml+xml") &&
      !contentType.includes("text/plain")
    ) {
      return {
        ok: false,
        reason:
          "That URL does not point to a readable webpage. Ask the visitor to paste the job description text instead.",
      };
    }

    const html = await readLimitedText(response);
    const finalUrl = currentUrl.toString();

    const extracted =
      extractFromJsonLd(html, finalUrl) ?? extractFromHtmlBody(html, finalUrl);

    if (!extracted) {
      return {
        ok: false,
        reason:
          "Could not extract readable job description text from that page (it may require sign-in or client-side rendering). Ask the visitor to paste the job description text.",
      };
    }

    return extracted;
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to fetch job ad URL.";
    return {
      ok: false,
      reason: `${message} Ask the visitor to paste the job description text instead.`,
    };
  }
}
