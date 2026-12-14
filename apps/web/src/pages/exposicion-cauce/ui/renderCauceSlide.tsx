import type { ReactNode } from 'react'
import type { SlideRenderContext } from '@/widgets/presentation-viewer'
import {
  Slide01Cover,
  Slide02AboutCauce,
  Slide03OrgChart,
  Slide04SevenPortals,
} from './slides/FoundationSlides'
import {
  Slide05TechArchitecture,
  Slide06AiIntegration,
  Slide07DemoAndClose,
} from './slides/TechDemoSlides'

export function renderCauceSlide(
  index: number,
  ctx: SlideRenderContext,
): ReactNode {
  switch (index) {
    case 0:
      return <Slide01Cover />
    case 1:
      return <Slide02AboutCauce />
    case 2:
      return <Slide03OrgChart {...ctx} />
    case 3:
      return <Slide04SevenPortals />
    case 4:
      return <Slide05TechArchitecture {...ctx} />
    case 5:
      return <Slide06AiIntegration />
    case 6:
      return <Slide07DemoAndClose {...ctx} />
    default:
      return null
  }
}
