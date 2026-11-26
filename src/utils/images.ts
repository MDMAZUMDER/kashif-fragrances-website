import heroAttarBannerLg from '../assets/images/hero_attar_banner.webp';
import heroAttarBannerMd from '../assets/images/hero_attar_banner_md.webp';
import productRoyalOudLg from '../assets/images/product_royal_oud.webp';
import productRoyalOudMd from '../assets/images/product_royal_oud_md.webp';
import productWhiteMuskLg from '../assets/images/product_white_musk.webp';
import productWhiteMuskMd from '../assets/images/product_white_musk_md.webp';
import testerDiscoverySetLg from '../assets/images/tester_discovery_set.webp';
import testerDiscoverySetMd from '../assets/images/tester_discovery_set_md.webp';

export interface ResponsiveAssetMeta {
  lg: string;
  md: string;
  lgWidth: number;
  mdWidth: number;
  width: number;
  height: number;
}

const ASSET_META_MAP: Record<string, ResponsiveAssetMeta> = {
  [heroAttarBannerLg]: {
    lg: heroAttarBannerLg,
    md: heroAttarBannerMd,
    lgWidth: 1376,
    mdWidth: 768,
    width: 1376,
    height: 768,
  },
  [productRoyalOudLg]: {
    lg: productRoyalOudLg,
    md: productRoyalOudMd,
    lgWidth: 1200,
    mdWidth: 600,
    width: 1200,
    height: 896,
  },
  [productWhiteMuskLg]: {
    lg: productWhiteMuskLg,
    md: productWhiteMuskMd,
    lgWidth: 1200,
    mdWidth: 600,
    width: 1200,
    height: 896,
  },
  [testerDiscoverySetLg]: {
    lg: testerDiscoverySetLg,
    md: testerDiscoverySetMd,
    lgWidth: 1200,
    mdWidth: 600,
    width: 1200,
    height: 896,
  },
};

export function getResponsiveImageProps(
  src: string,
  sizes: string
): {
  src: string;
  srcSet?: string;
  sizes?: string;
  width?: number;
  height?: number;
} {
  const meta = ASSET_META_MAP[src];
  if (!meta) {
    return { src };
  }
  return {
    src: meta.lg,
    srcSet: `${meta.md} ${meta.mdWidth}w, ${meta.lg} ${meta.lgWidth}w`,
    sizes,
    width: meta.width,
    height: meta.height,
  };
}
