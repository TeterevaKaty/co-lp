import headerBackground from '../assets/header/header-background-65a779.png'
import nissinLogo from '../assets/header/header-nissin-logo.svg'
import socialBadge from '../assets/header/header-social-badge.svg'
import socialIcon from '../assets/header/header-social-icon.svg'
import wordmark from '../assets/header/header-wordmark.svg'

type HeaderProps = {
  className?: string
}

export function Header({ className = '' }: HeaderProps) {
  return (
    <header
      className={`relative z-10 flex h-[72px] w-full items-center overflow-hidden px-5 sm:h-[86px] lg:h-[96px] ${className}`}
      aria-label="Site header"
    >
      <img
        src={headerBackground}
        width="3627"
        height="1270"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <nav className="relative z-10 mx-auto flex w-full max-w-[1300px] items-center justify-between">
        <a
          href="https://www.nissin.com/jp/"
          className="block w-[58px] sm:w-[70px] lg:w-[86px]"
          aria-label="Nissin"
        >
          <img src={nissinLogo} alt="" className="block h-auto w-full" />
        </a>

        <img
          src={wordmark}
          width="360"
          height="85"
          alt="Coconut Sable"
          className="absolute left-1/2 block w-[136px] -translate-x-1/2 sm:w-[180px] lg:w-[220px]"
        />

        <div className="flex items-center gap-3 sm:gap-4">
          <a href="https://www.facebook.com/share.php" aria-label="Facebook">
            <img
              src={socialIcon}
              width="75"
              height="75"
              alt=""
              className="block h-auto w-[34px] sm:w-[42px] lg:w-[48px]"
            />
          </a>
          <a href="https://x.com/share" aria-label="X">
            <img
              src={socialBadge}
              width="75"
              height="75"
              alt=""
              className="block h-auto w-[34px] sm:w-[42px] lg:w-[48px]"
            />
          </a>
        </div>
      </nav>
    </header>
  )
}
