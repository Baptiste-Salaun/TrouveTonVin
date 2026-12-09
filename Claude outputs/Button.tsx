import type { ComponentProps } from "react"

// Composant Figma "BTN" : fond taupe, coins de 10 px, IBM Plex Mono Bold 15 px
// Accepte tous les attributs d'un <button> (onClick, disabled...) et des classes en plus.
export default function Button({ className = "", type = "button", ...props }: ComponentProps<"button">) {
  return (
    <button
      type={type}
      className={`h-10 min-w-[134px] cursor-pointer rounded-[10px] bg-taupe px-5 font-mono text-[15px] font-bold text-cream disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine ${className}`}
      {...props}
    />
  )
}
