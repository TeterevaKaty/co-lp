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
      <div className="relative left-1/2 w-full max-w-[1920px] -translate-x-1/2 overflow-hidden">
        <div className="relative aspect-[2955/6859] w-full max-h-[6859px] xl:aspect-[1920/6859]">
          <img
            src={campaignSegment}
            width="2955"
            height="7091"
            alt="ココナッツサブレ60周年を記念して新たなメンバーが仲間入り。商品紹介、メンバー紹介。"
            className="absolute top-[-3.38%] left-1/2 block h-auto w-full max-w-none -translate-x-1/2 select-none xl:left-[54.45%] xl:w-[153.91%]"
          />
        </div>
      </div>
    </section>
  )
}
