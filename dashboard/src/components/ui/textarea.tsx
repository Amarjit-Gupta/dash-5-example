// import * as React from "react"

// import { cn } from "@/lib/utils"

// function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
//   return (
//     <textarea
//       data-slot="textarea"
//       className={cn(
//         "border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
//         className
//       )}
//       {...props}
//     />
//   )
// }

// export { Textarea }









import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const textareaVariants = cva(
  [
    // base
    "w-full min-w-0 radius-md px-3 text-base font-regular text-neutral-n800 bg-neutral-n200",
    "outline-none transition-[border-color,box-shadow,color]",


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

    // height will be controlled by size variant
    "flex px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none md:text-sm",
  ].join(" "),
  {
    variants: {
      size: {
        sm: "h-[80px]",
        md: "h-[124px]",
        lg: "h-[164px]",
      },
    },
    defaultVariants: {
      size: "md",
    },
  }
)

type TextareaProps =
  Omit<React.ComponentProps<"textarea">, "size"> &
  VariantProps<typeof textareaVariants>

function Textarea({ className, size, ...props }: TextareaProps) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        textareaVariants({ size }),
        // error state (highest priority)
        "aria-invalid:border-[#E94E4E] aria-invalid:hover:border-[#E94E4E]",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
