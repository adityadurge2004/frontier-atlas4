import type { Paper } from '../types';

/**
 * Real per-paper preview images are generated on the fly via thum.io
 * (no API key required, works directly as an <img src>) rather than
 * depending on static files under /public/paper-previews — those are
 * not present, so every card would otherwise show a broken image.
 *
 * For arXiv papers we screenshot the first page of the actual PDF.
 * For everything else (e.g. journal pages) we screenshot the paper's
 * landing page instead.
 */

const ARXIV_ID_RE = /arxiv\.org\/(?:abs|pdf)\/([\w.-]+?)(?:v\d+)?(?:\.pdf)?(?:[/?#]|$)/i;

function extractArxivId(url?: string | null): string | null {
  if (!url) return null;
  const match = url.match(ARXIV_ID_RE);
  return match ? match[1] : null;
}

function thumbIoUrl(target: string, width = 340, height = 440): string {
  return `https://image.thum.io/get/width/${width}/crop/${height}/noanimate/${target}`;
}

export function getPreviewImageUrl(paper: Paper, width = 340, height = 440): string {
  const arxivId =
    extractArxivId(paper.pdfUrl) ||
    extractArxivId(paper.paperUrl) ||
    extractArxivId(paper.landingPage);

  if (arxivId) {
    return thumbIoUrl(`pdfSource/https://arxiv.org/pdf/${arxivId}`, width, height);
  }

  const fallbackTarget = paper.landingPage || paper.paperUrl || paper.pdfUrl;
  if (fallbackTarget) {
    return thumbIoUrl(fallbackTarget, width, height);
  }

  // No source URL at all — fall back to whatever static path was set
  // (PaperCard's onError handler will catch this if it 404s).
  return paper.thumbnail;
}
