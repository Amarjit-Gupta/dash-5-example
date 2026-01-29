// import * as React from "react"

// import { cn } from "@/lib/utils"

// function Input({ className, type, ...props }: React.ComponentProps<"input">) {
//   return (
//     <input
//       type={type}
//       data-slot="input"
//       className={cn(
//         "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
//         "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
//         "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
//         className
//       )}
//       {...props}
//     />
//   )
// }

// export { Input }







// import * as React from "react"

// import { cn } from "@/lib/utils"

// function Input({ className, type, ...props }: React.ComponentProps<"input">) {
//   return (
//     <input
//       type={type}
//       data-slot="input"
//       className={cn(
//         "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input h-100 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
//         "focus-visible:border-[#3A7BFF] focus-visible:ring-[#3A7BFF]/50 focus-visible:ring-[3px]",
//         "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
//         className
//       )}
//       {...props}
//     />
//   )
// }

// export { Input }








// import * as React from "react"
// import { cva, type VariantProps } from "class-variance-authority"

// import { cn } from "@/lib/utils"

// const inputVariants = cva(
//   "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input w-full min-w-0 rounded-md border bg-transparent px-3 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
//   {
//     variants: {
//       size: {
//         sm: "h-[32px] text-lg ",
//         md: "h-[40px] text-lg ",
//         lg: "h-[48px] text-lg ",
//       },
//     },
//     defaultVariants: {
//       size: "md",
//     },
//   }
// )

// function Input({
//   className,
//   type,
//   size,
//   ...props
// }: React.ComponentProps<"input"> &
//   VariantProps<typeof inputVariants>) {
//   return (
//     <input
//       type={type}
//       data-slot="input"
//       className={cn(
//         inputVariants({ size }),
//         "focus-visible:border-[#3A7BFF] focus-visible:ring-[#3A7BFF]/50 focus-visible:ring-[3px]",
//         "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
//         className
//       )}
//       {...props}
//     />
//   )
// }

// export { Input }






import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const inputVariants = cva(
  [
    // base
    "w-full min-w-0 radius-md px-3 text-lg font-regular text-neutral-n800 bg-neutral-n200",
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

    // file input
    "file:inline-flex file:border-0 file:bg-transparent file:text-sm file:font-medium",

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

// native `size` prop removed
type InputProps =
  Omit<React.ComponentProps<"input">, "size"> &
  VariantProps<typeof inputVariants>

function Input({
  className,
  type = "text",
  size,
  ...props
}: InputProps) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        inputVariants({ size }),

        // error state (highest priority)
        "aria-invalid:border-[#E94E4E] aria-invalid:hover:border-[#E94E4E] ",

        className
      )}
      {...props}
    />
  )
}

export { Input }
