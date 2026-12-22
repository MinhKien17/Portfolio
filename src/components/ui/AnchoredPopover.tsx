import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";

type AnchoredPopoverProps = {
  id: string;
  anchor: HTMLElement;
  onClose: () => void;
  children: ReactNode;
};

type Position = {
  top: number;
  left: number;
  width: number;
};

export default function AnchoredPopover({
  id,
  anchor,
  onClose,
  children,
}: AnchoredPopoverProps) {
  const popoverRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const [position, setPosition] = useState<Position | null>(null);

  useLayoutEffect(() => {
    const rootPx = Number.parseFloat(
      getComputedStyle(document.documentElement).fontSize,
    );
    const margin = 0.75 * rootPx;
    const gap = 0.5 * rootPx;
    const width = Math.min(20 * rootPx, window.innerWidth - margin * 2);
    const rect = anchor.getBoundingClientRect();
    const height = popoverRef.current?.offsetHeight ?? 14 * rootPx;

    const left = Math.min(
      Math.max(margin, rect.right - width),
      window.innerWidth - width - margin,
    );
    let top = rect.bottom + gap;
    if (top + height > window.innerHeight - margin) {
      top = Math.max(margin, rect.top - height - gap);
    }

    setPosition({ top, left, width });
  }, [anchor]);

  useEffect(() => {
    const closeOnOutside = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (popoverRef.current?.contains(target) || anchor.contains(target)) {
        return;
      }
      onCloseRef.current();
    };

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onCloseRef.current();
    };

    const closeOnScroll = (event: Event) => {
      const target = event.target;
      if (target instanceof Node && popoverRef.current?.contains(target)) {
        return;
      }
      onCloseRef.current();
    };

    const closeOnResize = () => onCloseRef.current();

    document.addEventListener("pointerdown", closeOnOutside);
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("scroll", closeOnScroll, true);
    window.addEventListener("resize", closeOnResize);

    return () => {
      document.removeEventListener("pointerdown", closeOnOutside);
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("scroll", closeOnScroll, true);
      window.removeEventListener("resize", closeOnResize);
    };
  }, [anchor]);

  return createPortal(
    <div
      ref={popoverRef}
      id={id}
      role="tooltip"
      style={{
        position: "fixed",
        top: position?.top ?? -9999,
        left: position?.left ?? -9999,
        width: position?.width ?? 20 * 16,
        maxHeight: "60svh",
        visibility: position ? "visible" : "hidden",
      }}
      className="z-50 overflow-y-auto rounded-xl border border-line bg-surface p-4 text-xs leading-5 text-muted shadow-xl"
    >
      {children}
    </div>,
    document.body,
  );
}
