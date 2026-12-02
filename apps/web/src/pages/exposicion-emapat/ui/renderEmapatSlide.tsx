import type { ReactNode } from 'react'
import type { SlideRenderContext } from '@/widgets/presentation-viewer'
import {
  Slide10DataAudit,
  Slide11ObjectivesMatrix,
  Slide12FinishedSections,
  Slide13References,
} from './slides/AuditClosingSlides'
import {
  Slide06MethodReferences,
  Slide07OwnMethodFlow,
  Slide08IotArchitecture,
  Slide09BuildVsEvaluate,
} from './slides/MethodStructureSlides'
import {
  Slide01Cover,
  Slide02Process,
  Slide03IntroReferences,
  Slide04OwnIntroFlow,
  Slide05Coherence,
} from './slides/OpeningIntroSlides'

export function renderEmapatSlide(
  index: number,
  ctx: SlideRenderContext,
): ReactNode {
  switch (index) {
    case 0:
      return <Slide01Cover />
    case 1:
      return <Slide02Process />
    case 2:
      return <Slide03IntroReferences />
    case 3:
      return <Slide04OwnIntroFlow />
    case 4:
      return <Slide05Coherence {...ctx} />
    case 5:
      return <Slide06MethodReferences />
    case 6:
      return <Slide07OwnMethodFlow />
    case 7:
      return <Slide08IotArchitecture {...ctx} />
    case 8:
      return <Slide09BuildVsEvaluate {...ctx} />
    case 9:
      return <Slide10DataAudit {...ctx} />
    case 10:
      return <Slide11ObjectivesMatrix {...ctx} />
    case 11:
      return <Slide12FinishedSections />
    case 12:
      return <Slide13References />
    default:
      return <Slide01Cover />
  }
}
