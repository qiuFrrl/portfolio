import {
  Bloom,
  EffectComposer,
  ToneMapping,
  Vignette,
} from '@react-three/postprocessing'
import { ToneMappingMode } from 'postprocessing'
import { PORTAL_POST_FX } from '@/constants'

/**
 * Filmic postprocessing pass for My Labs: soft bloom, subtle vignette, ACES tone mapping.
 */
export function PortalEffects({ enabled }) {
  if (!enabled) return null

  return (
    <EffectComposer multisampling={0} enableNormalPass={false}>
      <Bloom
        mipmapBlur
        luminanceThreshold={PORTAL_POST_FX.bloomThreshold}
        luminanceSmoothing={PORTAL_POST_FX.bloomSmoothing}
        intensity={PORTAL_POST_FX.bloomIntensity}
      />
      <Vignette
        eskil={false}
        offset={PORTAL_POST_FX.vignetteOffset}
        darkness={PORTAL_POST_FX.vignetteDarkness}
      />
      <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
    </EffectComposer>
  )
}
