


import * as React from "react";
import { cn } from "@/lib/utils";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          "flex min-h-[80px] w-full rounded-md border border-[#6f00ff] bg-background px-3 py-2 text-sm placeholder:text-muted-foreground transition-all duration-150 ease-in-out hover:border-[#008d74] focus:border-[#007f67] focus:outline-none focus:ring-[1.5px] focus:ring-[#6f00ff] disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);

Textarea.displayName = "Textarea";

export { Textarea };


