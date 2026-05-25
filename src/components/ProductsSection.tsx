import creamDivider from '../assets/products/cream-divider.svg'
import targetProducts from '../assets/products/target-products.png'

type ProductsSectionProps = {
  className?: string
}

export function ProductsSection({ className = '' }: ProductsSectionProps) {
  return (
    <section
      className={`relative overflow-hidden bg-white ${className}`}
      aria-label="Campaign target products"
    >
      <div className="relative left-1/2 w-screen max-w-[1920px] -translate-x-1/2 px-[4.5vw] pt-[6.2vw] pb-[calc(5vw+47px)]">
        <img
          src={targetProducts}
          width="2679"
          height="2954"
          alt="対象商品。下記の対象商品を2個以上ご購入のレシートでご応募いただけます。"
          className="mx-auto block w-full max-w-[1317px]"
        />
      </div>

      <img
        src={creamDivider}
        width="1920"
        height="102"
        alt=""
        className="block h-auto w-full"
      />
    </section>
  )
}
