import keyVisual from '../assets/hero/key-visual.png'

type KeyVisualProps = {
  className?: string
}

export function KeyVisual({ className = '' }: KeyVisualProps) {
  return (
    <section
      className={`w-full bg-[#3a1918] ${className}`}
      aria-label="Coconut Sable 60th anniversary campaign key visual"
    >
      <img
        src={keyVisual}
        width="2201"
        height="1201"
        alt="ココナッツサブレ60周年 あなたの推しになりたい!キャンペーン"
        className="block h-auto w-full select-none"
      />
    </section>
  )
}
