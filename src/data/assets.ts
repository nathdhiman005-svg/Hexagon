// Local asset-license manifest and optional hero media configuration.
// Keep high-resolution originals outside the deployed site (never inside public/ or src/assets/).
// Never hotlink external social or stock media.

export interface AssetLicenseRecord {
  id: string;
  localPath: string;
  kind: 'poster-desktop' | 'poster-mobile' | 'hero-video' | 'work-cover' | 'bts-still';
  sourceUrl: string;
  creator: string;
  date: string;
  licence: string;
  permittedUse: string;
  requiredCredit: string;
  proofOfPermission: string;
}

export interface HeroMediaConfig {
  /** 16:9 WebP/AVIF desktop poster (target <= 250 KB). */
  desktopPoster?: string;
  /** 4:5 WebP/AVIF mobile poster crop (target <= 250 KB). */
  mobilePoster?: string;
  posterAlt?: string;
  /** Optional muted, audio-free MP4 loop (target <= 3 MB). */
  desktopLoopMp4?: string;
}

/**
 * State 7 (missing cinematic footage): leave fields undefined until cleared local media
 * is supplied; Hero.astro renders the original CSS/SVG folding-carton composition.
 */
export const heroMedia: HeroMediaConfig = {
  desktopPoster: undefined,
  mobilePoster: undefined,
  posterAlt: undefined,
  desktopLoopMp4: undefined,
};

/**
 * Record every cleared local asset's licensing metadata here before adding files to
 * src/assets/ or public/.
 */
export const assetLicenseManifest: AssetLicenseRecord[] = [];
