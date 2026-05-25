import type { ReactNode } from 'react'

import acrylicCount from '../assets/prizes/acrylic-count.png'
import acrylicSpecNote from '../assets/prizes/acrylic-spec-note.png'
import acrylicStage from '../assets/prizes/acrylic-stage.png'
import acrylicStandSet from '../assets/prizes/acrylic-stand-set.png'
import acrylicTitle from '../assets/prizes/asset-11255.png'
import acrylicTitleGlow from '../assets/prizes/asset-11252.png'
import bagBadges from '../assets/prizes/bag-badges.png'
import bagBrown from '../assets/prizes/bag-brown.png'
import bagMain from '../assets/prizes/bag-main.png'
import bagSpecNote from '../assets/prizes/bag-spec-note.png'
import bagTitle from '../assets/prizes/asset-11254.png'
import bagTitleGlow from '../assets/prizes/asset-11251.png'
import background from '../assets/prizes/blue-background.png'
import bottomGlow from '../assets/prizes/bottom-glow.png'
import bottomLine from '../assets/prizes/bottom-line.svg'
import count100 from '../assets/prizes/count-100.png'
import count120 from '../assets/prizes/count-120.png'
import headline from '../assets/prizes/headline.svg'
import prizesTitle from '../assets/prizes/prizes-title.svg'
import quoBrownBadge from '../assets/prizes/quo-brown-badge-node.png'
import quoCardHolder from '../assets/prizes/quo-card-holder-node.png'
import quoNote from '../assets/prizes/quo-spec-note-node.png'
import quoTitleGlow from '../assets/prizes/quo-title-glow.png'
import quoTitleWhite from '../assets/prizes/quo-title-white.png'
import sectionTitle from '../assets/prizes/section-title.svg'
import topGlow from '../assets/prizes/top-glow.png'
import topLine from '../assets/prizes/top-line.svg'

type PrizesSectionProps = {
  className?: string
}

export function PrizesSection({ className = '' }: PrizesSectionProps) {
  return (
    <section
      className={`relative overflow-hidden bg-[#0052a8] text-white ${className}`}
      aria-label="Campaign application and prizes"
    >
      <div className="relative left-1/2 aspect-[1920/4607] w-screen max-w-[1920px] -translate-x-1/2">
        <img
          src={background}
          width="1920"
          height="4607"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />

        <img
          src={topGlow}
          width="1980"
          height="113"
          alt=""
          className="absolute top-0 left-1/2 z-10 w-[103.13%] -translate-x-1/2"
        />
        <img
          src={topLine}
          width="1925"
          height="30"
          alt=""
          className="absolute top-[-2px] left-1/2 z-20 w-[100.26%] -translate-x-1/2"
        />

        <img
          src={prizesTitle}
          width="1126"
          height="344"
          alt="抽選で推し活グッズをプレゼント"
          className="absolute top-[4.75%] left-[21.93%] z-10 w-[56.13%]"
        />

        <div className="absolute top-[12.45%] left-1/2 z-30 w-[78%] -translate-x-1/2 text-center">
          <p className="text-[clamp(13px,1.75vw,33.6px)] leading-[1.36] font-semibold text-white drop-shadow-[0_3px_0_rgba(0,0,0,0.16)]">
            ココナッツサブレ対象商品いずれか2個を含む
          </p>
          <p className="mt-[0.65%] text-[clamp(18px,2.5vw,48px)] leading-[0.95] font-semibold text-white drop-shadow-[0_3px_0_rgba(0,0,0,0.16)]">
            お買い上げのレシート等で応募しよう！
          </p>
        </div>

        <img
          src={headline}
          width="979"
          height="499"
          alt="賞品"
          className="absolute top-[15.52%] left-[24.53%] z-10 w-[50.96%]"
        />

        <div className="absolute top-[28.31%] left-[15.73%] z-0 h-[20.01%] w-[69.48%] rounded-[1.72vw] bg-[linear-gradient(90deg,#00d4ff_0%,#927df3_23%,#d688f3_37%,#e87f93_61%,#f3974f_76%,#c5cc03_89%,#11d54c_100%)] blur-[2.87vw]" />

        <PrizePanel className="top-[28.78%] h-[19.06%]">
          <img
            src={count120}
            width="500"
            height="369"
            alt="120名様 各色30名"
            className="absolute top-[5.18%] left-[5.04%] w-[19.69%]"
          />
          <img
            src={quoTitleGlow}
            width="1813"
            height="352"
            alt=""
            className="absolute top-[5.01%] left-[27.72%] w-[70%]"
          />
          <img
            src={quoTitleWhite}
            width="1701"
            height="240"
            alt="ブロマイド風QUOカード（1,000円分）＆カードホルダー"
            className="absolute top-[8.2%] left-[27.72%] w-[70%]"
          />
          <img
            src={quoBrownBadge}
            width="784"
            height="1170"
            alt=""
            className="absolute top-[27.78%] left-[2.05%] w-[30.83%]"
          />
          <img
            src={quoCardHolder}
            width="1352"
            height="890"
            alt=""
            className="absolute top-[28.68%] left-[37.09%] w-[53.21%]"
          />
          <img
            src={quoNote}
            width="1477"
            height="159"
            alt=""
            className="absolute top-[84.61%] left-[37.09%] w-[58.19%]"
          />
        </PrizePanel>

        <div className="absolute top-[50.02%] left-[15.74%] z-0 h-[19.62%] w-[69.45%] rounded-[1.72vw] bg-[linear-gradient(90deg,#00d4ff_0%,#927df3_23%,#d688f3_37%,#e87f93_61%,#f3974f_76%,#c5cc03_89%,#11d54c_100%)] blur-[2.87vw]" />

        <PrizePanel className="top-[50.70%] h-[18.69%]">
          <img
            src={count100}
            width="500"
            height="369"
            alt="100名様 各色25名"
            className="absolute top-[4.82%] left-[5.04%] w-[19.69%]"
          />
          <img
            src={bagTitleGlow}
            width="820"
            height="190"
            alt=""
            className="absolute top-[3.96%] left-[27.72%] w-[63.31%]"
          />
          <img
            src={bagTitle}
            width="764"
            height="134"
            alt="痛バッグ サブレ缶バッチ、装飾付き"
            className="absolute top-[6.97%] left-[27.72%] w-[60.16%]"
          />
          <img
            src={bagBrown}
            width="640"
            height="793"
            alt=""
            className="absolute top-[37.04%] left-[4.17%] w-[31.39%]"
          />
          <img
            src={bagMain}
            width="2085"
            height="794"
            alt=""
            className="absolute top-[29.28%] left-[35.04%] w-[58.1%]"
          />
          <p className="absolute top-[85.25%] left-[39.61%] w-[11.02%] text-center text-[clamp(7px,1.04vw,20px)] leading-[1.5] font-bold text-black">
            サブレ缶バッチ
            <br />
            （16個）
          </p>
          <img
            src={bagBadges}
            width="149"
            height="100"
            alt=""
            className="absolute top-[68.72%] left-[37.95%] w-[14.09%]"
          />
          <img
            src={bagSpecNote}
            width="949"
            height="399"
            alt=""
            className="absolute top-[66.57%] left-[55.75%] w-[37.4%]"
          />
        </PrizePanel>

        <div className="absolute top-[71.96%] left-[15.73%] z-0 h-[17.02%] w-[69.48%] rounded-[1.72vw] bg-[linear-gradient(90deg,#00d4ff_0%,#927df3_23%,#d688f3_37%,#e87f93_61%,#f3974f_76%,#c5cc03_89%,#11d54c_100%)] blur-[2.87vw]" />

        <PrizePanel className="top-[72.34%] h-[16.21%]">
          <img
            src={acrylicCount}
            width="250"
            height="185"
            alt="100名様"
            className="absolute top-[5.65%] left-[5.04%] w-[19.69%]"
          />
          <img
            src={acrylicTitleGlow}
            width="758"
            height="111"
            alt=""
            className="absolute top-[8.94%] left-[27.72%] w-[59.69%]"
          />
          <img
            src={acrylicTitle}
            width="702"
            height="55"
            alt="アクスタ＆ステージセット"
            className="absolute top-[11.68%] left-[27.72%] w-[56.69%]"
          />
          <p className="absolute top-[37.79%] left-[7.24%] w-[22.05%] text-center text-[clamp(7px,1.04vw,20px)] leading-[1.5] font-bold text-black">
            キャラクター４体の
            <br />
            アクリルスタンドと
            <br />
            ライブ会場風ステージのセット
          </p>
          <img
            src={acrylicStandSet}
            width="1869"
            height="968"
            alt=""
            className="absolute top-[53.72%] left-[6.61%] w-[23.41%]"
          />
          <img
            src={acrylicStage}
            width="1310"
            height="645"
            alt=""
            className="absolute top-[25.26%] left-[31.73%] w-[63.05%]"
          />
          <img
            src={acrylicSpecNote}
            width="2185"
            height="99"
            alt=""
            className="absolute top-[82.37%] left-[8.03%] w-[86.77%]"
          />
        </PrizePanel>

        <div className="absolute bottom-[5.1%] left-1/2 z-30 w-[78%] -translate-x-1/2 text-center">
          <img
            src={sectionTitle}
            width="637"
            height="187"
            alt="応募する"
            className="mx-auto mt-[2.7%] w-[30.72%] min-w-[180px]"
          />
        </div>

        <img
          src={bottomGlow}
          width="1980"
          height="113"
          alt=""
          className="absolute bottom-0 left-1/2 z-10 w-[103.13%] -translate-x-1/2"
        />
        <img
          src={bottomLine}
          width="1921"
          height="30"
          alt=""
          className="absolute bottom-[-5px] left-1/2 z-20 w-[100.05%] -translate-x-1/2"
        />
      </div>
    </section>
  )
}

function PrizePanel({
  className = '',
  children,
}: {
  className?: string
  children: ReactNode
}) {
  return (
    <article
      className={`absolute left-[17.4%] z-10 w-[66.15%] rounded-[2.6vw] bg-white shadow-[5px_5px_30px_rgba(255,255,255,0.75)] ${className}`}
    >
      {children}
    </article>
  )
}
