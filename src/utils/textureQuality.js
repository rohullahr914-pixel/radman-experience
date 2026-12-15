import { LinearFilter, LinearMipmapLinearFilter, SRGBColorSpace } from 'three';

// Shared by both 3D rooms: native artwork, correctly decoded, with stable oblique detail.
export function configureArtworkTexture(texture, renderer) {
  const anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  if (texture.colorSpace !== SRGBColorSpace || texture.anisotropy !== anisotropy) {
    texture.colorSpace = SRGBColorSpace;
    texture.anisotropy = anisotropy;
    texture.magFilter = LinearFilter;
    texture.minFilter = LinearMipmapLinearFilter;
    texture.generateMipmaps = true;
    texture.needsUpdate = true;
  }
  return texture;
}
