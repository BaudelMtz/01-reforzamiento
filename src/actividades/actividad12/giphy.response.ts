export interface GiphyRandomResponse {
  data: Gif;
  meta: Meta;
}

export interface Gif {
  type: string;
  id: string;
  url: string;
  slug: string;
  bitly_gif_url: string;
  bitly_url: string;
  embed_url: string;
  username: string;
  source: string;
  title: string;
  rating: string;
  content_url: string;
  source_tld: string;
  source_post_url: string;
  source_caption: string;
  is_sticker: number;
  import_datetime: string;
  trending_datetime: string;
  images: Images;
  user: User;
  analytics_response_payload: string;
  analytics: Analytics;
  alt_text: string;
  is_low_contrast: boolean;
}

export interface Images {
  original: ImageVariant;
  downsized: ImageVariant;
  downsized_large: ImageVariant;
  downsized_medium: ImageVariant;
  downsized_small: DownsizedSmall;
  downsized_still: ImageVariant;
  fixed_height: ImageVariant;
  fixed_height_downsampled: ImageVariant;
  fixed_height_small: ImageVariant;
  fixed_height_small_still: ImageVariant;
  fixed_height_still: ImageVariant;
  fixed_width: ImageVariant;
  fixed_width_downsampled: ImageVariant;
  fixed_width_small: ImageVariant;
  fixed_width_small_still: ImageVariant;
  fixed_width_still: ImageVariant;
  looping: Looping;
  original_still: ImageVariant;
  original_mp4: OriginalMp4;
  preview: Preview;
  preview_gif: ImageVariant;
  preview_webp: ImageVariant;
  "480w_still": ImageVariant;
}

export interface ImageVariant {
  height?: string;
  width?: string;
  size?: string;
  url?: string;
  mp4_size?: string;
  mp4?: string;
  webp_size?: string;
  webp?: string;
  frames?: string;
  hash?: string;
}

export interface DownsizedSmall {
  height: string;
  width: string;
  mp4_size: string;
  mp4: string;
}

export interface Looping {
  mp4_size: string;
  mp4: string;
}

export interface OriginalMp4 {
  height: string;
  width: string;
  mp4_size: string;
  mp4: string;
}

export interface Preview {
  height: string;
  width: string;
  mp4_size: string;
  mp4: string;
}

export interface User {
  avatar_url: string;
  banner_image: string;
  banner_url: string;
  profile_url: string;
  username: string;
  display_name: string;
  description: string;
  instagram_url: string;
  website_url: string;
  is_verified: boolean;
}

export interface Analytics {
  onload: AnalyticsEvent;
  onclick: AnalyticsEvent;
  onsent: AnalyticsEvent;
}

export interface AnalyticsEvent {
  url: string;
}

export interface Meta {
  status: number;
  msg: string;
  response_id: string;
}