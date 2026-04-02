import type { ComponentProps } from "react";
import { tv, type VariantProps } from "tailwind-variants";



const iconButtonBaseStyles = tv({
  base: "flex items-center cursor-pointer justify-center rounded-lg hover:bg-zinc-700 transition-colors duration-150",
  variants: {
    size: {
      sm: "size-6",
      md: "size-8",
    }
  },
  defaultVariants: {
    size: "md",
  }
})

interface IconButtonProps extends ComponentProps<"button">, VariantProps<typeof iconButtonBaseStyles> {
  icon: React.ReactNode;
}

export function IconButton({ icon, size, className, ...props }: IconButtonProps) {
  return (
    <button type="button" {...props} className={iconButtonBaseStyles({ size, className })}>
      {icon}
    </button> 
  );
}
