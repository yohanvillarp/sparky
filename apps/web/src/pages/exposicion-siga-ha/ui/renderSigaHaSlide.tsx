import type { SlideRenderContext } from '@/widgets/presentation-viewer'
import {
  Slide13Plan,
  Slide14Closure,
  Slide15Traceability,
  Slide16Closing,
} from './slides/ActionClosingSlides'
import {
  Slide09Access,
  Slide10Backups,
  Slide11Offsite,
  Slide12Continuity,
} from './slides/FindingsSlides'
import {
  Slide01Cover,
  Slide02Institution,
  Slide03System,
  Slide04Scope,
} from './slides/IntroSlides'
import {
  Slide05Method,
  Slide06Risks,
  Slide07Legal,
  Slide08Results,
} from './slides/MethodRiskLegalSlides'

export function renderSigaHaSlide(index: number, ctx: SlideRenderContext) {
  switch (index) {
    case 0:
      return <Slide01Cover {...ctx} />
    case 1:
      return <Slide02Institution {...ctx} />
    case 2:
      return <Slide03System {...ctx} />
    case 3:
      return <Slide04Scope {...ctx} />
    case 4:
      return <Slide05Method {...ctx} />
    case 5:
      return <Slide06Risks />
    case 6:
      return <Slide07Legal />
    case 7:
      return <Slide08Results />
    case 8:
      return <Slide09Access {...ctx} />
    case 9:
      return <Slide10Backups {...ctx} />
    case 10:
      return <Slide11Offsite {...ctx} />
    case 11:
      return <Slide12Continuity {...ctx} />
    case 12:
      return <Slide13Plan />
    case 13:
      return <Slide14Closure />
    case 14:
      return <Slide15Traceability />
    case 15:
      return <Slide16Closing {...ctx} />
    default:
      return <Slide01Cover {...ctx} />
  }
}
