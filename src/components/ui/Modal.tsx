import type { HTMLAttributes } from "react";

export function Modal(props: HTMLAttributes<HTMLDivElement>) {
  return <div role="dialog" aria-modal="true" {...props} />;
}
