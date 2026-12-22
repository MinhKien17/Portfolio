import { useCallback, useState } from "react";

type OpenPopover = {
  id: string;
  pinned: boolean;
};

export function canHover(): boolean {
  return window.matchMedia("(hover: hover)").matches;
}

export function useAnchoredPopover() {
  const [popover, setPopover] = useState<OpenPopover | null>(null);

  const close = useCallback(() => setPopover(null), []);
  const openOnHover = useCallback(
    (id: string) =>
      setPopover((current) =>
        current?.pinned ? current : { id, pinned: false },
      ),
    [],
  );
  const closeOnHover = useCallback(
    (id: string) =>
      setPopover((current) =>
        current && current.id === id && !current.pinned ? null : current,
      ),
    [],
  );
  const toggle = useCallback(
    (id: string) =>
      setPopover((current) =>
        current?.id === id && current.pinned ? null : { id, pinned: true },
      ),
    [],
  );

  return {
    openId: popover?.id ?? null,
    openOnHover,
    closeOnHover,
    toggle,
    close,
  };
}
