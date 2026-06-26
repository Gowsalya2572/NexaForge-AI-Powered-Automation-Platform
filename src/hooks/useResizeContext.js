import { createContext, createElement, useContext } from 'react';
import { useBreakpoint } from './useBreakpoint';

const ResizeContext = createContext({ isMobile: false });

export const ResizeProvider = ({ children }) => {
  const isMobile = useBreakpoint();
  return createElement(ResizeContext.Provider, { value: { isMobile } }, children);
};

export const useResizeContext = () => useContext(ResizeContext);
