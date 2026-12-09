import { InputHTMLAttributes, forwardRef } from "react";

import { classNames } from "@/utility/classNames";

// Directly use InputHTMLAttributes instead of a custom interface
const CustomInput = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => {
    return (
      <input
        ref={ref}
        {...props}
        className={classNames(
          "w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground shadow-sm placeholder:font-normal placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20",
          className,
        )}
      />
    );
  },
);

CustomInput.displayName = "CustomInput";

export default CustomInput;
