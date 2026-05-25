import campaignSegment from '../assets/segments/campaign-segment.png'

type CampaignSegmentProps = {
  className?: string
}

export function CampaignSegment({ className = '' }: CampaignSegmentProps) {
  return (
    <section
      className={`w-full bg-white ${className}`}
      aria-label="Coconut Sable campaign news and member introduction"
    >
      <div className="mx-auto w-full max-w-[1920px] overflow-hidden">
        <div className="relative aspect-[2955/6859] w-full">
          <img
            src={campaignSegment}
            width="2955"
            height="7091"
            alt="ココナッツサブレ60周年を記念して新たなメンバーが仲間入り。商品紹介、メンバー紹介。"
            className="absolute inset-x-0 top-0 block h-auto w-full -translate-y-[3.27%] select-none"
          />
        </div>
      </div>
    </section>
  )
}
