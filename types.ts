
export interface EditSelections {
  clothing: 'vest' | 'shirt' | null;
  skin: {
    smooth: boolean;
    brighten: boolean;
  };
  makeup: {
    lipstick: boolean;
    blush: boolean;
    eyebrows: boolean;
  };
  background: 'white' | 'blue' | 'gray' | 'office' | 'studio' | null;
  filter: 'neutral' | 'professional' | null;
  effect: 'brighten' | 'face_focus' | null;
  crop: boolean;
}
