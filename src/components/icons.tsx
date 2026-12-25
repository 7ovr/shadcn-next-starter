import { type ComponentType, type SVGProps, useId } from 'react'

type IconProps = SVGProps<SVGSVGElement>

export type BrandMark = ComponentType<IconProps>

// The product's own mark; replace it with yours. Three sheets for what Malham keeps together: built, approved and paid.
export function MalhamMark(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...props}>
      <rect width="24" height="24" fill="#8B5CF6" />
      <g transform="translate(3.6 3.3) scale(.7)" className="fill-white dark:fill-black">
        <path d="M12 2.5 21.5 7.8 12 13.1 2.5 7.8z" />
        <path d="M4.8 11.2 12 15.2l7.2-4 2.3 1.3-9.5 5.3-9.5-5.3z" />
        <path d="M4.8 15.9 12 19.9l7.2-4 2.3 1.3-9.5 5.3-9.5-5.3z" />
      </g>
    </svg>
  )
}

function CompanyMark(props: IconProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="currentColor"
      fillRule="evenodd"
      aria-hidden="true"
      focusable="false"
      {...props}
    />
  )
}

const WYLAM = <path d="M4 10h15.2l-7.6 21zM20.8 10H36l-7.6 21z" />

export function WylamLogo(props: IconProps) {
  return <CompanyMark {...props}>{WYLAM}</CompanyMark>
}

export function WylamMark(props: IconProps) {
  return (
    <CompanyMark {...props}>
      <rect width="40" height="40" className="fill-foreground" />
      <g className="fill-background" transform="translate(7 7) scale(.65)">
        {WYLAM}
      </g>
    </CompanyMark>
  )
}

export function AlnmouthLogo(props: IconProps) {
  return (
    <CompanyMark {...props}>
      <path d="M20 5.5 35.5 34h-8a7.5 7.5 0 0 0-15 0h-8z" />
    </CompanyMark>
  )
}

export function CrasterLogo(props: IconProps) {
  return (
    <CompanyMark {...props}>
      <path d="M31.5 12.3a14 14 0 1 0 0 15.4" fill="none" stroke="currentColor" strokeWidth="5" />
      <circle cx="20" cy="20" r="5" />
    </CompanyMark>
  )
}

export function AmbleLogo(props: IconProps) {
  return (
    <CompanyMark {...props}>
      <path d="M18 7a13 13 0 1 0 8 23.2V33h7V7h-7v2.8A13 13 0 0 0 18 7zm1 7a6 6 0 1 1 0 12 6 6 0 0 1 0-12z" />
    </CompanyMark>
  )
}

export function OvinghamLogo(props: IconProps) {
  return (
    <CompanyMark {...props}>
      <path d="M18.7 4v26a13 13 0 0 1 0-26zM21.3 10a13 13 0 0 1 0 26z" />
    </CompanyMark>
  )
}

export function ByrnessMark(props: IconProps) {
  return (
    <CompanyMark {...props}>
      <rect width="40" height="40" className="fill-foreground" />
      <g className="fill-background" transform="translate(7.5 7) scale(.63)">
        <path d="M20 5a13 13 0 0 0-13 13v17h26V18A13 13 0 0 0 20 5zm0 7a6.5 6.5 0 0 1 6.5 6.5V35h-13V18.5A6.5 6.5 0 0 1 20 12z" />
        <path d="M17.5 24.5a2.5 2.5 0 0 1 5 0V35h-5z" />
      </g>
    </CompanyMark>
  )
}

// The gold contact of a bank card.
export function CardChip(props: IconProps) {
  const id = useId()
  return (
    <svg viewBox="0 0 18 14" aria-hidden="true" focusable="false" {...props}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#FCD34D" />
          <stop offset="1" stopColor="#B45309" />
        </linearGradient>
      </defs>
      <rect width="18" height="14" rx="3.5" fill={`url(#${id})`} />
      <path d="M0 5h6v4H0M18 5h-6v4h6" fill="none" stroke="#92400E" strokeOpacity=".45" />
    </svg>
  )
}

export function SlackMark(props: IconProps) {
  return (
    <svg viewBox="0 0 2447.6 2452.5" aria-hidden="true" focusable="false" {...props}>
      <g clipRule="evenodd" fillRule="evenodd">
        <path
          d="m897.4 0c-135.3.1-244.8 109.9-244.7 245.2-.1 135.3 109.5 245.1 244.8 245.2h244.8v-245.1c.1-135.3-109.5-245.1-244.9-245.3.1 0 .1 0 0 0m0 654h-652.6c-135.3.1-244.9 109.9-244.8 245.2-.2 135.3 109.4 245.1 244.7 245.3h652.7c135.3-.1 244.9-109.9 244.8-245.2.1-135.4-109.5-245.2-244.8-245.3z"
          fill="#36c5f0"
        />
        <path
          d="m2447.6 899.2c.1-135.3-109.5-245.1-244.8-245.2-135.3.1-244.9 109.9-244.8 245.2v245.3h244.8c135.3-.1 244.9-109.9 244.8-245.3zm-652.7 0v-654c.1-135.2-109.4-245-244.7-245.2-135.3.1-244.9 109.9-244.8 245.2v654c-.2 135.3 109.4 245.1 244.7 245.3 135.3-.1 244.9-109.9 244.8-245.3z"
          fill="#2eb67d"
        />
        <path
          d="m1550.1 2452.5c135.3-.1 244.9-109.9 244.8-245.2.1-135.3-109.5-245.1-244.8-245.2h-244.8v245.2c-.1 135.2 109.5 245 244.8 245.2zm0-654.1h652.7c135.3-.1 244.9-109.9 244.8-245.2.2-135.3-109.4-245.1-244.7-245.3h-652.7c-135.3.1-244.9 109.9-244.8 245.2-.1 135.4 109.4 245.2 244.7 245.3z"
          fill="#ecb22e"
        />
        <path
          d="m0 1553.2c-.1 135.3 109.5 245.1 244.8 245.2 135.3-.1 244.9-109.9 244.8-245.2v-245.2h-244.8c-135.3.1-244.9 109.9-244.8 245.2zm652.7 0v654c-.2 135.3 109.4 245.1 244.7 245.3 135.3-.1 244.9-109.9 244.8-245.2v-653.9c.2-135.3-109.4-245.1-244.7-245.3-135.4 0-244.9 109.8-244.8 245.1 0 0 0 .1 0 0"
          fill="#e01e5a"
        />
      </g>
    </svg>
  )
}

export function LinearMark(props: IconProps) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false" {...props}>
      <path
        fill="#5E6AD2"
        d="M1.225 61.523c-.222-.949.908-1.546 1.597-.857l36.512 36.512c.69.69.092 1.82-.857 1.597-18.425-4.323-32.93-18.827-37.252-37.252ZM.002 46.889a.99.99 0 0 0 .29.76L52.35 99.71c.201.2.478.307.76.29 2.37-.149 4.695-.46 6.963-.927.765-.157 1.03-1.096.478-1.648L2.576 39.448c-.552-.551-1.491-.286-1.648.479a50.067 50.067 0 0 0-.926 6.962ZM4.21 29.705a.988.988 0 0 0 .208 1.1l64.776 64.776c.289.29.726.375 1.1.208a49.908 49.908 0 0 0 5.185-2.684.981.981 0 0 0 .183-1.54L8.436 24.336a.981.981 0 0 0-1.541.183 49.896 49.896 0 0 0-2.684 5.185Zm8.448-11.631a.986.986 0 0 1-.045-1.354C21.78 6.46 35.111 0 49.952 0 77.592 0 100 22.407 100 50.048c0 14.84-6.46 28.172-16.72 37.338a.986.986 0 0 1-1.354-.045L12.659 18.074Z"
      />
    </svg>
  )
}

export function NotionMark(props: IconProps) {
  return (
    <svg fill="currentColor" viewBox="0 0 256 268" aria-hidden="true" focusable="false" {...props}>
      <path
        fill="var(--card)"
        d="M16.092 11.538 164.09.608c18.179-1.56 22.85-.508 34.28 7.801l47.243 33.282C253.406 47.414 256 48.975 256 55.207v182.527c0 11.439-4.155 18.205-18.696 19.24L65.44 267.378c-10.913.517-16.11-1.043-21.825-8.327L8.826 213.814C2.586 205.487 0 199.254 0 191.97V29.726c0-9.352 4.155-17.153 16.092-18.188Z"
      />
      <path d="M164.09.608 16.092 11.538C4.155 12.573 0 20.374 0 29.726v162.245c0 7.284 2.585 13.516 8.826 21.843l34.789 45.237c5.715 7.284 10.912 8.844 21.825 8.327l171.864-10.404c14.532-1.035 18.696-7.801 18.696-19.24V55.207c0-5.911-2.336-7.614-9.21-12.66l-1.185-.856L198.37 8.409C186.94.1 182.27-.952 164.09.608ZM69.327 52.22c-14.033.945-17.216 1.159-25.186-5.323L23.876 30.778c-2.06-2.086-1.026-4.69 4.163-5.207l142.274-10.395c11.947-1.043 18.17 3.12 22.842 6.758l24.401 17.68c1.043.525 3.638 3.637.517 3.637L71.146 52.095l-1.819.125Zm-16.36 183.954V81.222c0-6.767 2.077-9.887 8.3-10.413L230.02 60.93c5.724-.517 8.31 3.12 8.31 9.879v153.917c0 6.767-1.044 12.49-10.387 13.008l-161.487 9.361c-9.343.517-13.489-2.594-13.489-10.921ZM212.377 89.53c1.034 4.681 0 9.362-4.681 9.897l-7.783 1.542v114.404c-6.758 3.637-12.981 5.715-18.18 5.715-8.308 0-10.386-2.604-16.609-10.396l-50.898-80.079v77.476l16.1 3.646s0 9.362-12.989 9.362l-35.814 2.077c-1.043-2.086 0-7.284 3.63-8.318l9.351-2.595V109.823l-12.98-1.052c-1.044-4.68 1.55-11.439 8.826-11.965l38.426-2.585 52.958 81.113v-71.76l-13.498-1.552c-1.043-5.733 3.111-9.896 8.3-10.404l35.84-2.087Z" />
    </svg>
  )
}

export function GithubMark(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12.001 2C6.47598 2 2.00098 6.475 2.00098 12C2.00098 16.425 4.86348 20.1625 8.83848 21.4875C9.33848 21.575 9.52598 21.275 9.52598 21.0125C9.52598 20.775 9.51348 19.9875 9.51348 19.15C7.00098 19.6125 6.35098 18.5375 6.15098 17.975C6.03848 17.6875 5.55098 16.8 5.12598 16.5625C4.77598 16.375 4.27598 15.9125 5.11348 15.9C5.90098 15.8875 6.46348 16.625 6.65098 16.925C7.55098 18.4375 8.98848 18.0125 9.56348 17.75C9.65098 17.1 9.91348 16.6625 10.201 16.4125C7.97598 16.1625 5.65098 15.3 5.65098 11.475C5.65098 10.3875 6.03848 9.4875 6.67598 8.7875C6.57598 8.5375 6.22598 7.5125 6.77598 6.1375C6.77598 6.1375 7.61348 5.875 9.52598 7.1625C10.326 6.9375 11.176 6.825 12.026 6.825C12.876 6.825 13.726 6.9375 14.526 7.1625C16.4385 5.8625 17.276 6.1375 17.276 6.1375C17.826 7.5125 17.476 8.5375 17.376 8.7875C18.0135 9.4875 18.401 10.375 18.401 11.475C18.401 15.3125 16.0635 16.1625 13.8385 16.4125C14.201 16.725 14.5135 17.325 14.5135 18.2625C14.5135 19.6 14.501 20.675 14.501 21.0125C14.501 21.275 14.6885 21.5875 15.1885 21.4875C19.259 20.1133 21.9999 16.2963 22.001 12C22.001 6.475 17.526 2 12.001 2Z" />
    </svg>
  )
}

export function GmailMark(props: IconProps) {
  return (
    <svg viewBox="0 49.4 512 399.42" aria-hidden="true" focusable="false" {...props}>
      <g fill="none" fillRule="evenodd">
        <g fillRule="nonzero">
          <path
            fill="#4285f4"
            d="M34.91 448.818h81.454V251L0 163.727V413.91c0 19.287 15.622 34.91 34.91 34.91z"
          />
          <path
            fill="#34a853"
            d="M395.636 448.818h81.455c19.287 0 34.909-15.622 34.909-34.909V163.727L395.636 251z"
          />
          <path
            fill="#fbbc04"
            d="M395.636 99.727V251L512 163.727v-46.545c0-43.142-49.25-67.782-83.782-41.891z"
          />
        </g>
        <path fill="#ea4335" d="M116.364 251V99.727L256 204.455 395.636 99.727V251L256 355.727z" />
        <path
          fill="#c5221f"
          fillRule="nonzero"
          d="M0 117.182v46.545L116.364 251V99.727L83.782 75.291C49.25 49.4 0 74.04 0 117.18z"
        />
      </g>
    </svg>
  )
}

export function ZoomMark(props: IconProps) {
  const id = useId()
  return (
    <svg viewBox="0 0 256 256" aria-hidden="true" focusable="false" {...props}>
      <defs>
        <linearGradient id={`${id}-0`} x1="23.666%" x2="76.334%" y1="95.6118%" y2="4.3882%">
          <stop offset=".00006%" stopColor="#0845BF" />
          <stop offset="19.11%" stopColor="#0950DE" />
          <stop offset="38.23%" stopColor="#0B59F6" />
          <stop offset="50%" stopColor="#0B5CFF" />
          <stop offset="67.32%" stopColor="#0E5EFE" />
          <stop offset="77.74%" stopColor="#1665FC" />
          <stop offset="86.33%" stopColor="#246FF9" />
          <stop offset="93.88%" stopColor="#387FF4" />
          <stop offset="100%" stopColor="#4F90EE" />
        </linearGradient>
      </defs>
      <path
        fill={`url(#${id}-0)`}
        d="M256 128c0 13.568-1.024 27.136-3.328 40.192-6.912 43.264-41.216 77.568-84.48 84.48C155.136 254.976 141.568 256 128 256c-13.568 0-27.136-1.024-40.192-3.328-43.264-6.912-77.568-41.216-84.48-84.48C1.024 155.136 0 141.568 0 128c0-13.568 1.024-27.136 3.328-40.192 6.912-43.264 41.216-77.568 84.48-84.48C100.864 1.024 114.432 0 128 0c13.568 0 27.136 1.024 40.192 3.328 43.264 6.912 77.568 41.216 84.48 84.48C254.976 100.864 256 114.432 256 128Z"
      />
      <path
        fill="#FFF"
        d="M204.032 207.872H75.008c-8.448 0-16.64-4.608-20.48-12.032-4.608-8.704-2.816-19.2 4.096-26.112l89.856-89.856H83.968c-17.664 0-32-14.336-32-32h118.784c8.448 0 16.64 4.608 20.48 12.032 4.608 8.704 2.816 19.2-4.096 26.112l-89.6 90.112h74.496c17.664 0 32 14.08 32 31.744Z"
      />
    </svg>
  )
}

export function FigmaMark(props: IconProps) {
  const id = useId()
  return (
    <svg viewBox="0 0 54 80" aria-hidden="true" focusable="false" {...props}>
      <g clipPath={`url(#${id}-integrations-5-figma)`}>
        <path
          d="M13.3333 80.0002C20.6933 80.0002 26.6667 74.0268 26.6667 66.6668V53.3335H13.3333C5.97333 53.3335 0 59.3068 0 66.6668C0 74.0268 5.97333 80.0002 13.3333 80.0002Z"
          fill="#0ACF83"
        />
        <path
          d="M0 39.9998C0 32.6398 5.97333 26.6665 13.3333 26.6665H26.6667V53.3332H13.3333C5.97333 53.3332 0 47.3598 0 39.9998Z"
          fill="#A259FF"
        />
        <path
          d="M0 13.3333C0 5.97333 5.97333 0 13.3333 0H26.6667V26.6667H13.3333C5.97333 26.6667 0 20.6933 0 13.3333Z"
          fill="#F24E1E"
        />
        <path
          d="M26.6667 0H40.0001C47.3601 0 53.3334 5.97333 53.3334 13.3333C53.3334 20.6933 47.3601 26.6667 40.0001 26.6667H26.6667V0Z"
          fill="#FF7262"
        />
        <path
          d="M53.3334 39.9998C53.3334 47.3598 47.3601 53.3332 40.0001 53.3332C32.6401 53.3332 26.6667 47.3598 26.6667 39.9998C26.6667 32.6398 32.6401 26.6665 40.0001 26.6665C47.3601 26.6665 53.3334 32.6398 53.3334 39.9998Z"
          fill="#1ABCFE"
        />
      </g>
      <defs>
        <clipPath id={`${id}-integrations-5-figma`}>
          <rect width="53.3333" height="80" fill="white" />
        </clipPath>
      </defs>
    </svg>
  )
}

export function StripeMark(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="#635BFF" {...props}>
      <path d="M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.992 3.757 7.218c0 4.039 2.467 5.76 6.476 7.219 2.585.92 3.445 1.574 3.445 2.583 0 .98-.84 1.545-2.354 1.545-1.875 0-4.965-.921-6.99-2.109l-.9 5.555C5.175 22.99 8.385 24 11.714 24c2.641 0 4.843-.624 6.328-1.813 1.664-1.305 2.525-3.236 2.525-5.732 0-4.128-2.524-5.851-6.594-7.305h.003z" />
    </svg>
  )
}

export function UnitedKingdomFlag(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false" {...props}>
      <path fill="#012169" d="M0 0h20v20H0z" />
      <path stroke="#fff" strokeWidth="4" d="m0 0 20 20M20 0 0 20" />
      <path stroke="#C8102E" strokeWidth="1.5" d="m0 0 20 20M20 0 0 20" />
      <path stroke="#fff" strokeWidth="6" d="M10 0v20M0 10h20" />
      <path stroke="#C8102E" strokeWidth="3.5" d="M10 0v20M0 10h20" />
    </svg>
  )
}

export function GermanyFlag(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false" {...props}>
      <path fill="#000" d="M0 0h20v7H0z" />
      <path fill="#DD0000" d="M0 7h20v6H0z" />
      <path fill="#FFCE00" d="M0 13h20v7H0z" />
    </svg>
  )
}

export function UnitedStatesFlag(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false" {...props}>
      <rect width="20" height="20" fill="#FFFFFF" />
      <rect y="0.00" width="20" height="1.54" fill="#B31942" />
      <rect y="3.08" width="20" height="1.54" fill="#B31942" />
      <rect y="6.15" width="20" height="1.54" fill="#B31942" />
      <rect y="9.23" width="20" height="1.54" fill="#B31942" />
      <rect y="12.31" width="20" height="1.54" fill="#B31942" />
      <rect y="15.38" width="20" height="1.54" fill="#B31942" />
      <rect y="18.46" width="20" height="1.54" fill="#B31942" />
      <rect width="10" height="10.77" fill="#0A3161" />
      <g fill="#FFFFFF">
        <circle cx="2.5" cy="2.5" r="0.7" />
        <circle cx="5" cy="2.5" r="0.7" />
        <circle cx="7.5" cy="2.5" r="0.7" />
        <circle cx="3.75" cy="5.4" r="0.7" />
        <circle cx="6.25" cy="5.4" r="0.7" />
        <circle cx="2.5" cy="8.3" r="0.7" />
        <circle cx="5" cy="8.3" r="0.7" />
        <circle cx="7.5" cy="8.3" r="0.7" />
      </g>
    </svg>
  )
}

export function XMark(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.64 7.584H.47l8.6-9.835L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
    </svg>
  )
}

export function LinkedinMark(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124ZM7.119 20.452H3.555V9h3.564ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0Z" />
    </svg>
  )
}
