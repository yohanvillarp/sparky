import {
  Check,
  ChevronUp,
  Contrast,
  Eye,
  EyeOff,
  MessageSquare,
  Sun,
} from 'lucide-react'
import { useState } from 'react'
import type { ScreenEffectType } from '@/features/remote-control'

type ActiveScreenEffect = Exclude<ScreenEffectType, 'none'>

interface EffectOption {
  id: ActiveScreenEffect
  label: string
  description: string
}

const EFFECT_OPTIONS: EffectOption[] = [
  {
    id: 'blackout',
    label: 'Oscurecer',
    description: 'Pantalla oscura sólida',
  },
  {
    id: 'whiteout',
    label: 'Blanquear',
    description: 'Pantalla clara sólida',
  },
  {
    id: 'dim',
    label: 'Atenuar',
    description: 'Baja el contraste sin ocultar',
  },
  {
    id: 'qa',
    label: 'Preguntas',
    description: 'Lámina de ronda de preguntas',
  },
]

function renderEffectIcon(effect: ActiveScreenEffect, className: string) {
  switch (effect) {
    case 'blackout':
      return <EyeOff className={className} />
    case 'whiteout':
      return <Sun className={className} />
    case 'dim':
      return <Contrast className={className} />
    case 'qa':
      return <MessageSquare className={className} />
  }
}

interface ScreenEffectControlProps {
  activeEffect: ScreenEffectType
  disabled: boolean
  onApplyEffect: (effect: ScreenEffectType) => void
}

export function ScreenEffectControl({
  activeEffect,
  disabled,
  onApplyEffect,
}: ScreenEffectControlProps) {
  const [selectedEffect, setSelectedEffect] =
    useState<ActiveScreenEffect>('blackout')
  const [menuOpen, setMenuOpen] = useState(false)

  const effectiveSelected: ActiveScreenEffect =
    activeEffect !== 'none' ? activeEffect : selectedEffect
  const isActive = activeEffect !== 'none'
  const currentOption =
    EFFECT_OPTIONS.find((opt) => opt.id === effectiveSelected) ??
    EFFECT_OPTIONS[0]

  const handleToggleEmit = () => {
    if (disabled) return
    setMenuOpen(false)
    if (isActive) {
      onApplyEffect('none')
    } else {
      onApplyEffect(effectiveSelected)
    }
  }

  const handleSelectOption = (effect: ActiveScreenEffect) => {
    setSelectedEffect(effect)
    setMenuOpen(false)
    // Si ya había un efecto proyectándose, actualizarlo de inmediato al nuevo efecto elegido
    if (isActive && !disabled) {
      onApplyEffect(effect)
    }
  }

  return (
    <div className="relative min-w-0">
      {/* Selector desplegable hacia arriba encima del botón */}
      {menuOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 z-20"
          />
          <div
            role="menu"
            aria-label="Seleccionar efecto de pantalla"
            className="absolute right-0 bottom-[calc(100%+8px)] z-30 w-[236px] max-w-[82vw] rounded-xs border border-outline bg-carbon p-1.5 shadow-2xl"
          >
            <span className="block px-2.5 py-1.5 font-mono text-[10px] tracking-wider text-stone uppercase">
              Efecto de pantalla
            </span>
            <div className="flex flex-col gap-1">
              {EFFECT_OPTIONS.map((opt) => {
                const isSelected = effectiveSelected === opt.id
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="menuitemradio"
                    aria-checked={isSelected}
                    onClick={() => handleSelectOption(opt.id)}
                    className={`flex w-full cursor-pointer items-center gap-2.5 rounded-xs border px-2.5 py-2 text-left transition-colors touch-manipulation ${
                      isSelected
                        ? 'border-lime bg-graphite text-paper'
                        : 'border-transparent bg-carbon text-paper active:bg-graphite'
                    }`}
                  >
                    <span
                      className={isSelected ? 'text-lime' : 'text-stone'}
                    >
                      {renderEffectIcon(opt.id, 'h-4 w-4 shrink-0')}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs font-semibold">
                        {opt.label}
                      </span>
                      <span className="block truncate text-[11px] text-stone">
                        {opt.description}
                      </span>
                    </span>
                    {isSelected && (
                      <Check className="h-3.5 w-3.5 shrink-0 text-lime" />
                    )}
                  </button>
                )
              })}
            </div>
          </div>
        </>
      )}

      {/* Split button: izquierda = abrir selector (compacto), derecha = emitir/restaurar (más grande) */}
      <div
        className={`flex min-h-[68px] w-full overflow-hidden rounded-xs border ${
          isActive
            ? 'border-lime bg-carbon'
            : 'border-outline bg-graphite'
        } ${disabled ? 'opacity-35' : ''}`}
      >
        <button
          type="button"
          disabled={disabled}
          aria-haspopup="menu"
          aria-expanded={menuOpen}
          aria-label="Elegir efecto de pantalla"
          onClick={() => setMenuOpen((prev) => !prev)}
          className={`flex w-11 shrink-0 cursor-pointer items-center justify-center border-r transition-colors touch-manipulation disabled:cursor-not-allowed ${
            isActive
              ? 'border-lime/50 text-lime active:bg-graphite'
              : 'border-outline text-stone active:bg-graphite-hover active:text-paper'
          }`}
        >
          <ChevronUp
            className={`h-4 w-4 transition-transform duration-150 ${
              menuOpen ? 'rotate-180 text-lime' : ''
            }`}
          />
        </button>

        <button
          type="button"
          disabled={disabled}
          aria-pressed={isActive}
          onClick={handleToggleEmit}
          className={`flex min-w-0 flex-1 cursor-pointer items-center justify-center gap-1.5 px-2.5 text-sm font-semibold transition-transform duration-75 touch-manipulation active:scale-[0.98] disabled:cursor-not-allowed disabled:active:scale-100 ${
            isActive
              ? 'text-lime active:bg-graphite'
              : 'text-paper active:bg-graphite-hover'
          }`}
        >
          {isActive ? (
            <>
              <Eye className="h-4 w-4 shrink-0" />
              <span className="truncate">Restaurar</span>
            </>
          ) : (
            <>
              {renderEffectIcon(currentOption.id, 'h-4 w-4 shrink-0')}
              <span className="truncate">{currentOption.label}</span>
            </>
          )}
        </button>
      </div>
    </div>
  )
}
