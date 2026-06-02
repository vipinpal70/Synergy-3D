import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type ButtonProps =
  | ({ as?: "button"; children: ReactNode } & ButtonHTMLAttributes<HTMLButtonElement>)
  | ({ as: "a"; children: ReactNode } & AnchorHTMLAttributes<HTMLAnchorElement>);

export function Button(props: ButtonProps) {
  if (props.as === "a") {
    const { as: variant, children, ...rest } = props;
    void variant;
    return <a {...rest}>{children}</a>;
  }

  const { as: variant, children, ...rest } = props;
  void variant;
  return <button {...rest}>{children}</button>;
}
