import * as React from "react"
// import { LucideSearch } from "lucide-react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const searchInputVariants = cva(
  [
    // base
    "w-full min-w-0 radius-md px-3 text-base font-regular text-neutral-n800 bg-neutral-n100",
    "outline-none transition-[border-color,box-shadow,color] pl-8", // padding-left for icon

    // border states
    "border border-[#009F90]",
    "hover:border-[#006260]",
    "focus-visible:border-[#009F90]",
    "focus-visible:ring-[3px] focus-visible:ring-[#3A7BFF]/50",

    // placeholder & selection
    "placeholder:text-muted-foreground",
    "selection:bg-primary selection:text-primary-foreground",

    // disabled
    "disabled:border-0 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-neutral-n300",

    // dark
    "dark:bg-input/30",
  ].join(" "),
  {
    variants: {
      size: {
        sm: "h-[32px]",
        md: "h-[40px]",
        lg: "h-[48px]",
      },
    },
    defaultVariants: {
      size: "md",
    },
  }
)

type SearchInputProps =
  Omit<React.ComponentProps<"input">, "size"> &
  VariantProps<typeof searchInputVariants>

export function SearchInput({ className, size, ...props }: SearchInputProps) {
  return (
    <div className="relative w-full">
      {/* Search Icon */}
      {/* <LucideSearch
        size={20}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-n800 z-10 pointer-events-none"
      /> */}
      <span className="absolute left-3 top-1/2 -translate-y-1/2 z-10 pointer-events-none"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
  <path d="M16.4197 16.4197C16.7126 16.1268 17.1874 16.1268 17.4803 16.4197L21.5301 20.4695C21.823 20.7624 21.823 21.2372 21.5301 21.5301C21.2372 21.823 20.7624 21.823 20.4695 21.5301L16.4197 17.4803C16.1268 17.1874 16.1268 16.7126 16.4197 16.4197Z" fill="#001413"/>
  <path d="M18.4502 11.0996C18.45 7.0405 15.1588 3.75 11.0996 3.75C7.04063 3.75021 3.75021 7.04063 3.75 11.0996C3.75 15.1588 7.0405 18.45 11.0996 18.4502C15.1589 18.4502 18.4502 15.1589 18.4502 11.0996ZM19.9502 11.0996C19.9502 15.9873 15.9873 19.9502 11.0996 19.9502C6.21207 19.95 2.25 15.9872 2.25 11.0996C2.25021 6.2122 6.2122 2.25021 11.0996 2.25C15.9872 2.25 19.95 6.21207 19.9502 11.0996Z" fill="#001413"/>
</svg></span>
      
      <input
        type="search"
        data-slot="input"
        className={cn(
          searchInputVariants({ size }),
          "aria-invalid:border-[#E94E4E] aria-invalid:hover:border-[#E94E4E]",
          className
        )}
        {...props}
      />
    </div>
  )
}
