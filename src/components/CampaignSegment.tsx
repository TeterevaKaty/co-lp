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
      <div className="relative left-1/2 w-screen max-w-[1920px] -translate-x-1/2 overflow-hidden">
        <div className="relative h-[calc(100vw*6859/2955)] max-h-[6859px] min-h-[4278px] w-full xl:h-[6859px]">
          <img
            src={campaignSegment}
            width="2955"
            height="7091"
            alt="ココナッツサブレ60周年を記念して新たなメンバーが仲間入り。商品紹介、メンバー紹介。"
            className="absolute top-[calc(100vw*-232/2955)] left-1/2 block h-auto w-full max-w-none -translate-x-1/2 select-none xl:top-[-232px] xl:left-[calc(50%+85.5px)] xl:w-[2955px]"
          />
        </div>
      </div>
    </section>
  )
}
