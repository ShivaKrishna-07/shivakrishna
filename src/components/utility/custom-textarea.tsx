import { TextareaHTMLAttributes, forwardRef } from "react";

import { classNames } from "@/utility/classNames";

const CustomTextarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        {...props}
        className={classNames(
          "w-full min-h-32 resize-y rounded-xl border border-border bg-background px-4 py-3 text-foreground shadow-sm placeholder:font-normal placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20",
          className,
        )}
      />
    );
  },
);

CustomTextarea.displayName = "CustomTextarea";

export default CustomTextarea;
