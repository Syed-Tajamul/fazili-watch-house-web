import type React from "react";
import { cn } from "@/utils/helper";

type DivProps = React.HTMLAttributes<HTMLDivElement>;
type SpanProps = React.HTMLAttributes<HTMLSpanElement>;
type ImgProps = React.ImgHTMLAttributes<HTMLImageElement>;
type LabelProps = React.LabelHTMLAttributes<HTMLLabelElement>;
type TableProps = React.TableHTMLAttributes<HTMLTableElement>;

export const Div: React.FC<DivProps> = ({ children, ...props }) => (
  <div {...props}>{children}</div>
);

export const Span: React.FC<SpanProps> = ({ children, ...props }) => (
  <span {...props}>{children}</span>
);

export const Label: React.FC<LabelProps> = ({ children, ...props }) => (
  <label {...props}>{children}</label>
);

export const Img: React.FC<ImgProps> = ({ alt = "", ...props }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} {...props} />
);

export const BaseTable: React.FC<TableProps> = ({ children, ...props }) => (
  <table {...props}>{children}</table>
);

export const Flex: React.FC<DivProps> = ({ className, children, ...props }) => (
  <div {...props} className={cn("flex items-center", className)}>
    {children}
  </div>
);

export const FlexColumn: React.FC<DivProps> = ({
  className,
  children,
  ...props
}) => (
  <div {...props} className={cn("flex flex-col justify-center", className)}>
    {children}
  </div>
);

export const Container: React.FC<DivProps> = ({
  className,
  children,
  ...props
}) => (
  <div
    {...props}
    className={cn("max-w-[1344px] mx-auto px-5 md:px-8 lg:px-[52px]", className)}
  >
    {children}
  </div>
);

export const Eyebrow: React.FC<DivProps> = ({
  className,
  children,
  ...props
}) => (
  <div
    {...props}
    className={cn(
      "flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.1em] text-olive mb-3",
      className
    )}
  >
    <span className="w-[7px] h-[7px] bg-current shrink-0" aria-hidden="true" />
    <span>{children}</span>
  </div>
);
