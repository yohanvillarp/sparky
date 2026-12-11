import type { ReactNode } from 'react'
import type { SlideRenderContext } from '@/widgets/presentation-viewer'
import {
  Slide10BuildVsEvaluate,
  Slide11DataAudit,
  Slide12EditorialDecision,
  Slide13FinishedSections,
  Slide14References,
} from './slides/AuditClosingSlides'
import {
  Slide06MethodPatterns,
  Slide07TwoFlows,
  Slide08SubsectionsCorrespondence,
  Slide09IotArchitecture,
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
      return <Slide06MethodPatterns />
    case 6:
      return <Slide07TwoFlows {...ctx} />
    case 7:
      return <Slide08SubsectionsCorrespondence {...ctx} />
    case 8:
      return <Slide09IotArchitecture {...ctx} />
    case 9:
      return <Slide10BuildVsEvaluate {...ctx} />
    case 10:
      return <Slide11DataAudit {...ctx} />
    case 11:
      return <Slide12EditorialDecision {...ctx} />
    case 12:
      return <Slide13FinishedSections />
    case 13:
      return <Slide14References />
    default:
      return <Slide01Cover />
  }
}
