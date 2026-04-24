import * as React from "react";

import { cn } from "@/lib/utils";

type ImageProps = React.ImgHTMLAttributes<HTMLImageElement>;

const Image = React.forwardRef<HTMLImageElement, ImageProps>(
  ({ className, alt, loading = "lazy", decoding = "async", ...props }, ref) => (
    <img
      ref={ref}
      alt={alt}
      loading={loading}
      decoding={decoding}
      className={cn("max-w-full", className)}
      {...props}
    />
  ),
);

Image.displayName = "Image";

export { Image };
