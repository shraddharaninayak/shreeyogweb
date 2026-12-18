import { useCallback, useState } from 'react';
import useBodyScrollLock from './useBodyScrollLock';
import useEscapeKey from './useEscapeKey';

/** Mobile menu overlay state (body scroll lock + Escape to close). */
export default function useMenu({ onClose } = {}) {
  const [open, setOpen] = useState(false);
  useBodyScrollLock(open);
  const openMenu = useCallback(() => setOpen(true), []);
  const closeMenu = useCallback(() => {
    setOpen(false);
    if (onClose) onClose();
  }, [onClose]);
  useEscapeKey(closeMenu);
  return { open, openMenu, closeMenu };
}
