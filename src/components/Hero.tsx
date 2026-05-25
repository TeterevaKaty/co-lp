import heroFrame from '../assets/hero/hero-frame.png'

type HeroProps = {
  className?: string
}

export function Hero({ className = '' }: HeroProps) {
  return (
    <section
      className={`w-full bg-[#3f1f1f] text-white ${className}`}
      aria-label="Campaign period information"
    >
      <img
        src={heroFrame}
        width="3846"
        height="464"
        alt="レシート有効期間 2025年6月23日 月 〜 2025年10月1日 水。応募締切 2025年10月1日 23:59まで。"
        className="relative left-1/2 hidden h-auto w-screen max-w-[1920px] -translate-x-1/2 select-none xl:block"
      />

      <div className="mx-auto grid w-full max-w-[1300px] gap-6 px-5 py-8 sm:px-8 lg:h-[216px] lg:grid-cols-[357px_1fr] lg:grid-rows-2 lg:items-center lg:gap-x-10 lg:gap-y-0 xl:hidden">
        <div className="flex h-[52px] items-center justify-center rounded-full border-2 border-white px-8 lg:h-[73px] lg:border-[3px]">
          <span className="text-[22px] leading-none font-bold tracking-[0] lg:text-[28px]">
            レシート有効期間
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 lg:justify-start lg:gap-x-5">
          <time className="text-[34px] leading-none font-bold tracking-[0] sm:text-[42px] lg:text-[54px]">
            2025<span className="text-[0.69em]">年</span>6<span className="text-[0.69em]">月</span>23<span className="text-[0.69em]">日</span>
          </time>
          <span className="flex size-10 items-center justify-center rounded-full bg-white text-[22px] leading-none font-bold text-[#401e1f] lg:size-[50px] lg:text-[30px]">
            月
          </span>
          <span className="text-[36px] leading-none font-bold tracking-[0.12em] lg:text-[54px]">
            〜
          </span>
          <time className="text-[34px] leading-none font-bold tracking-[0] sm:text-[42px] lg:text-[54px]">
            2025<span className="text-[0.69em]">年</span>10<span className="text-[0.69em]">月</span>1<span className="text-[0.69em]">日</span>
          </time>
          <span className="flex size-10 items-center justify-center rounded-full bg-white text-[22px] leading-none font-bold text-[#401e1f] lg:size-[50px] lg:text-[30px]">
            水
          </span>
        </div>

        <div className="flex h-[52px] items-center justify-center rounded-full border-2 border-white px-8 lg:h-[73px] lg:border-[3px]">
          <span className="text-[22px] leading-none font-bold tracking-[0] lg:text-[28px]">
            応募締切
          </span>
        </div>

        <div className="flex flex-wrap items-baseline justify-center gap-x-8 gap-y-2 lg:justify-start lg:gap-x-20">
          <time className="text-[34px] leading-none font-bold tracking-[0] sm:text-[42px] lg:text-[54px]">
            2025<span className="text-[0.69em]">年</span>10<span className="text-[0.69em]">月</span>1<span className="text-[0.69em]">日</span>
          </time>
          <time className="text-[34px] leading-none font-bold tracking-[0] sm:text-[42px] lg:text-[54px]">
            23:59<span className="text-[0.69em]">まで</span>
          </time>
        </div>
      </div>
    </section>
  )
}
