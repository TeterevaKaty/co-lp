import applyButton from '../assets/info/apply-button.png'
import applyTitle from '../assets/info/apply-title.png'
import decor10960 from '../assets/decor/decor-10960.png'
import decor10961 from '../assets/decor/decor-10961.png'
import decor10962 from '../assets/decor/decor-10962.png'
import decor10963 from '../assets/decor/decor-10963.png'
import decor10964 from '../assets/decor/decor-10964.png'
import decor10965 from '../assets/decor/decor-10965.png'
import decor10966 from '../assets/decor/decor-10966.png'
import decor10967 from '../assets/decor/decor-10967.png'
import decor10968 from '../assets/decor/decor-10968.png'
import decor10969 from '../assets/decor/decor-10969.png'
import decor10970 from '../assets/decor/decor-10970.png'
import decor10971 from '../assets/decor/decor-10971.png'
import decor10972 from '../assets/decor/decor-10972.png'
import contactLogo from '../assets/info/contact-logo.png'
import contactNotes from '../assets/info/contact-notes.png'
import contactOfficeText from '../assets/info/contact-office-text.png'
import contactPeriodText from '../assets/info/contact-period-text.png'
import contactPhone from '../assets/info/contact-phone.png'
import contactPhoneNumber from '../assets/info/contact-phone-number.png'
import contactSideCharacter from '../assets/info/contact-side-character.png'
import contactTitle from '../assets/info/contact-title.png'
import creamDivider from '../assets/info/cream-divider.svg'
import freeDialText from '../assets/info/free-dial-text.png'
import footer from '../assets/info/footer.png'
import gameBubble from '../assets/info/game-pointer.svg'
import gameCaption from '../assets/info/game-caption.svg'
import gameCharacters from '../assets/info/game-characters.png'
import gameChallengeTitle from '../assets/info/game-challenge-title.svg'
import gameCta from '../assets/info/game-cta.png'
import gameEnvironmentNote from '../assets/info/game-environment-note.png'
import gameIcon from '../assets/info/game-icon.svg'
import gameScreen from '../assets/info/game-screen.png'
import gameSideCopy from '../assets/info/game-side-copy.png'
import gameTitle from '../assets/info/game-title.png'
import receiptNotes from '../assets/info/receipt-notes.png'
import stepArrow1 from '../assets/info/step-arrow-1.png'
import stepArrow2 from '../assets/info/step-arrow-2.png'
import stepIconPrize from '../assets/info/step-icon-prize.png'
import stepIconReceipt from '../assets/info/step-icon-receipt.png'
import stepIconUpload from '../assets/info/step-icon-upload.png'
import stepImagePrize from '../assets/info/step-image-prize.png'
import stepImageReceipt from '../assets/info/step-image-receipt.png'
import stepImageUpload from '../assets/info/step-image-upload.png'
import termsText from '../assets/info/terms-text.png'
import termsTitle from '../assets/info/terms-title-correct.svg'

type InfoSectionsProps = {
  className?: string
}

const steps = [
  {
    icon: stepIconReceipt,
    image: stepImageReceipt,
    text: '対象商品2個以上\nご購入のレシート等を\n撮影してください。',
  },
  {
    icon: stepIconUpload,
    image: stepImageUpload,
    text: '「応募する」ボタンから\n必要事項をご入力の上、\nレシート等の画像を\nアップロードして\n応募完了。',
  },
  {
    icon: stepIconPrize,
    image: stepImagePrize,
    text: '抽選で\n推し活グッズを\nプレゼント！',
  },
]

export function InfoSections({ className = '' }: InfoSectionsProps) {
  return (
    <section className={`overflow-hidden bg-[#fff1c7] ${className}`}>
      <div className="relative mx-auto w-full max-w-[1920px] px-5 py-14 sm:px-8 lg:pt-[78px] lg:pb-0">
        <section aria-label="How to apply" className="relative mx-auto max-w-[1348px]">
          <div className="relative z-10 mx-auto flex h-[clamp(92px,16.7vw,132px)] w-[min(91vw,496px)] items-center justify-center rounded-full border-[4px] border-[#221514] bg-white px-[6.5vw] shadow-[0_2px_0_rgba(34,21,20,0.18)] sm:border-[5px] sm:px-10 lg:translate-y-[82px]">
            <img
              src={applyTitle}
              width="643"
              height="170"
              alt="応募方法"
              className="block w-full max-w-[448px]"
            />
          </div>

          <div className="mt-8 rounded-[28px] border-[6px] border-[#4c1d01] bg-white px-5 py-10 shadow-[5px_5px_30px_rgba(255,255,255,0.75)] sm:rounded-[50px] sm:px-10 lg:px-0 lg:pt-[148px] lg:pb-[267px]">
            <div className="grid gap-8 lg:grid-cols-[300px_39px_300px_39px_300px] lg:items-start lg:justify-center lg:gap-8">
              {steps.map((step, index) => (
                <div key={step.text} className="contents">
                  <article className="rounded-[20px] bg-[#fff1c7] px-5 py-7 text-center sm:rounded-[30px] lg:flex lg:h-[603px] lg:w-[300px] lg:flex-col">
                    <img src={step.icon} alt="" className="mx-auto h-auto w-[148px]" />
                    <div className="mt-6 flex flex-1 flex-col border-t-[3px] border-[#4c1d01] pt-7">
                      <p className="whitespace-pre-line text-[18px] leading-[1.45] font-bold text-black sm:text-[22px]">
                        {step.text}
                      </p>
                      <img
                        src={step.image}
                        alt=""
                        className="mx-auto mt-auto h-auto max-h-[184px] w-auto max-w-[226px] object-contain pt-8"
                      />
                    </div>
                  </article>

                  {index < 2 && (
                    <img
                      src={index === 0 ? stepArrow1 : stepArrow2}
                      alt=""
                      className="mx-auto hidden w-[39px] self-center lg:block"
                    />
                  )}
                </div>
              ))}
            </div>

            <img
              src={receiptNotes}
              width="2235"
              height="1698"
              alt="レシート応募時の注意事項"
              className="mx-auto mt-[72px] w-full max-w-[1120px]"
            />
          </div>

          <img
            src={applyButton}
            width="962"
            height="243"
            alt="応募する"
            className="mx-auto mt-10 w-[min(60vw,472px)]"
          />
        </section>

        <section aria-label="Campaign terms" className="relative mx-auto mt-[92px] max-w-[1348px] pt-[147px] xl:mt-[282px]">
          <img
            src={termsTitle}
            width="460"
            height="141"
            alt="応募規約"
            className="absolute top-[80px] left-1/2 z-10 w-[min(54vw,460px)] -translate-x-1/2 xl:translate-x-[calc(-50%+11px)]"
          />
          <div className="rounded-[28px] border-[6px] border-[#4c1d01] bg-white px-5 py-10 shadow-[5px_5px_30px_rgba(255,255,255,0.75)] sm:rounded-[50px] sm:px-10 lg:px-24 lg:pt-[133px] lg:pb-[63px] xl:translate-x-4">
            <img
              src={termsText}
              width="2210"
              height="10423"
              alt="キャンペーン応募規約"
              className="mx-auto w-full max-w-[1107px] xl:mx-0 xl:-ml-[10px]"
            />
          </div>
        </section>

        <DecorativeCharacters />

        <section aria-label="Memory game" className="mx-auto mt-[99px]">
          <div className="mx-auto max-w-[1348px] xl:hidden">
            <img
              src={gameTitle}
              width="1370"
              height="344"
              alt="サブレ愛が試される！？神経衰弱ゲーム登場！"
              className="mx-auto w-full max-w-[700px]"
            />
            <img
              src={gameBubble}
              width="391"
              height="215"
              alt=""
              className="mx-auto mt-8 w-full max-w-[390px]"
            />
            <img
              src={gameScreen}
              width="898"
              height="1708"
              alt="ゲーム画面"
              className="mx-auto mt-10 w-full max-w-[382px]"
            />
            <img
              src={gameCharacters}
              width="1039"
              height="1081"
              alt=""
              className="mx-auto mt-10 w-full max-w-[505px]"
            />
            <img
              src={gameCaption}
              width="917"
              height="287"
              alt=""
              className="mx-auto mt-8 w-full max-w-[760px]"
            />
            <img
              src={gameCta}
              width="1745"
              height="1106"
              alt=""
              className="mx-auto mt-8 w-full max-w-[801px]"
            />
            <img
              src={gameSideCopy}
              width="945"
              height="747"
              alt=""
              className="mx-auto mt-8 w-full max-w-[496px]"
            />
            <img
              src={gameEnvironmentNote}
              width="1070"
              height="387"
              alt="ゲーム対応環境"
              className="mx-auto mt-10 w-full max-w-[547px]"
            />
            <img
              src={contactTitle}
              width="1426"
              height="400"
              alt="ゲームスタート"
              className="mx-auto mt-10 w-[72.6vw] max-w-[362px]"
            />
            <div className="mx-auto mt-5 flex h-[8vw] max-h-[39px] min-h-[30px] w-[70vw] max-w-[340px] items-center justify-center rounded-[999px] bg-white px-3 text-center text-[clamp(11px,3vw,15px)] leading-none font-bold whitespace-nowrap text-[#d8006b]">
              ゲームプレイ期間：11月14日（金）17：00まで
            </div>
          </div>

          <div className="relative left-1/2 hidden aspect-[1920/2407] w-full max-w-[1920px] -translate-x-1/2 xl:block">
            <div className="absolute top-0 left-[26.54%] h-[11.92%] w-[47.76%] overflow-hidden">
              <img
                src={gameChallengeTitle}
                width="917"
                height="287"
                alt="サブレのゲームに挑戦しよう！"
                className="block h-full w-full"
              />
            </div>
            <img
              src={gameTitle}
              width="1370"
              height="344"
              alt="サブレ愛が試される！？神経衰弱ゲーム登場！"
              className="absolute top-[14.65%] left-[35.84%] w-[36.46%]"
            />
            <img
              src={gameBubble}
              width="391"
              height="215"
              alt=""
              className="absolute top-[20.83%] left-[14.02%] z-20 w-[20.31%]"
            />
            <img
              src={gameIcon}
              width="114"
              height="116"
              alt=""
              className="absolute top-[44.82%] left-[36.04%] z-30 w-[5.9%]"
            />
            <div className="absolute top-[28.82%] left-[20.94%] z-10 h-[25.38%] w-[19.9%] overflow-visible">
              <img
                src={gameScreen}
                width="898"
                height="1708"
                alt="ゲーム画面"
                className="block h-full w-full max-w-none rotate-[-7deg] scale-[0.96]"
              />
            </div>
            <img
              src={gameCharacters}
              width="1039"
              height="1081"
              alt=""
              className="absolute top-[27.42%] left-[46.54%] w-[26.30%]"
            />
            <img
              src={gameCta}
              width="1745"
              height="1106"
              alt=""
              className="absolute top-[52.10%] left-[43.52%] w-[41.72%]"
            />
            <img
              src={gameSideCopy}
              width="945"
              height="747"
              alt=""
              className="absolute top-[59.12%] left-[18.57%] w-[23.96%]"
            />
            <img
              src={contactTitle}
              width="1426"
              height="400"
              alt="ゲームスタート"
              className="absolute top-[77.43%] left-[31.23%] w-[37.7%]"
            />
            <img
              src={contactPhone}
              width="1120"
              height="128"
              alt=""
              className="absolute top-[86.85%] left-[34.95%] w-[30.2%]"
            />
            <img
              src={decor10972}
              width="641"
              height="671"
              alt=""
              className="pointer-events-none absolute top-[91.19%] left-[102.94%] w-[16.67%] select-none"
            />
            <img
              src={gameEnvironmentNote}
              width="1070"
              height="387"
              alt="ゲーム対応環境"
              className="absolute top-[91.24%] left-[35.34%] w-[28.49%]"
            />
          </div>
        </section>
      </div>

      <section className="relative overflow-visible bg-[#2942af] text-white md:h-[1264px]" aria-label="Contact">
        <div className="relative mx-auto px-5 pt-12 pb-10 md:hidden">
          <img
            src={contactSideCharacter}
            width="282"
            height="412"
            alt=""
            className="pointer-events-none absolute top-[-45px] right-[5.5vw] z-20 w-[12.52vw] max-w-[61px] select-none"
          />
          <img
            src={contactLogo}
            width="1241"
            height="295"
            alt=""
            className="mx-auto w-full max-w-[270px]"
          />
          <img
            src={contactOfficeText}
            width="2050"
            height="230"
            alt="「ココナッツサブレ60周年 あなたの推しになりたい!キャンペーン」事務局"
            className="mx-auto mt-6 w-full max-w-[350px]"
          />

          <div className="mt-8 flex items-center justify-center gap-4">
            <div className="flex h-[58px] w-[86px] shrink-0 items-center justify-center rounded-[10px] bg-white">
              <img
                src={freeDialText}
                width="274"
                height="141"
                alt="フリーダイヤル"
                className="w-[68px]"
              />
            </div>
            <img
              src={contactPhoneNumber}
              width="1660"
              height="183"
              alt="0120-105-251"
              className="min-w-0 flex-1"
            />
          </div>

          <img
            src={contactPeriodText}
            width="2168"
            height="214"
            alt="受付期間と受付時間"
            className="mx-auto mt-8 w-full max-w-[350px]"
          />
          <img
            src={contactNotes}
            width="1857"
            height="283"
            alt="お問い合わせに関する注意事項"
            className="mx-auto mt-8 w-full max-w-[350px]"
          />
        </div>

        <div className="relative left-1/2 hidden aspect-[1920/1264] w-screen max-w-[1920px] -translate-x-1/2 md:block">
          <img
            src={creamDivider}
            width="1920"
            height="102"
            alt=""
            className="pointer-events-none absolute top-0 left-1/2 z-10 w-screen max-w-[1920px] -translate-x-1/2 -scale-y-100 select-none"
          />
          <img
            src={contactSideCharacter}
            width="282"
            height="412"
            alt=""
            className="absolute top-[-5.4%] left-[calc(84.84%+7.5px)] z-20 w-[7.33%]"
          />
          <img
            src={contactLogo}
            width="1241"
            height="295"
            alt=""
            className="absolute top-[16.42%] left-[33.85%] w-[32.31%]"
          />
          <img
            src={contactOfficeText}
            width="2050"
            height="230"
            alt="「ココナッツサブレ60周年 あなたの推しになりたい!キャンペーン」事務局"
            className="absolute top-[32.79%] left-[23.59%] w-[53.8%]"
          />
          <div className="absolute top-[47.75%] left-[23.49%] flex h-[8.62%] w-[9.53%] items-center justify-center rounded-[1.05vw] bg-white">
            <img
              src={freeDialText}
              width="274"
              height="141"
              alt="フリーダイヤル"
              className="w-[75.96%]"
            />
          </div>
          <img
            src={contactPhoneNumber}
            width="1660"
            height="183"
            alt="0120-105-251"
            className="absolute top-[44.98%] left-[34.53%] w-[44.27%]"
          />
          <img
            src={contactPeriodText}
            width="2168"
            height="214"
            alt="受付期間と受付時間"
            className="absolute top-[60.8%] left-[23.49%] w-[57.92%]"
          />
          <img
            src={contactNotes}
            width="1857"
            height="283"
            alt="お問い合わせに関する注意事項"
            className="absolute top-[75.36%] left-[23.49%] w-[57.66%]"
          />
        </div>

      </section>

      <section className="flex h-[clamp(300px,27.55vw,529px)] items-start justify-center overflow-hidden bg-white" aria-label="Footer">
        <img
          src={footer}
          width="1321"
          height="761"
          alt="ココナッツサブレの美しい開け方 詳しくはこちら！ Copyright ©2025 NISSIN CISCO CO.,LTD. All Rights Reserved."
          className="mt-[clamp(34px,3.1vw,59.5px)] h-auto w-[min(100%,663px)] translate-x-0 sm:translate-x-[7.5px]"
        />
      </section>
    </section>
  )
}

function DecorativeCharacters() {
  const decorations = [
    { src: decor10961, left: -0.78, top: 0, width: 24.64 },
    { src: decor10968, left: 77.4, top: 0, width: 26.8 },
    { src: decor10960, left: -4.48, top: 496, width: 17.1 },
    { src: decor10962, left: 74.84, top: 348, width: 26.19 },
    { src: decor10971, left: 78.13, top: 786, width: 16.68 },
    { src: decor10964, left: -4.17, top: 885, width: 26.19 },
    { src: decor10970, left: 85.55, top: 958, width: 23.99 },
    { src: decor10966, left: -10.21, top: 1312, width: 30.42 },
    { src: decor10967, left: 82.29, top: 1378, width: 26.8 },
    { src: decor10969, left: 1.51, top: 1859, width: 17.86 },
    { src: decor10963, left: 80.99, top: 1775, width: 24.35 },
    { src: decor10965, left: -9.53, top: 2048, width: 26.19 },
  ]

  return (
    <div className="pointer-events-none relative left-1/2 z-0 hidden h-0 w-full max-w-[1920px] -translate-x-1/2 select-none overflow-visible xl:block">
      {decorations.map((decoration) => (
        <img
          key={`${decoration.left}-${decoration.top}`}
          src={decoration.src}
          alt=""
          className="absolute h-auto"
          style={{
            left: `${decoration.left}%`,
            top: `calc(min(100vw, 1920px) * ${decoration.top / 1920})`,
            width: `${decoration.width}%`,
          }}
        />
      ))}
    </div>
  )
}
