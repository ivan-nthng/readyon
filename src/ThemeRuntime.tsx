import { useEffect, useState, type ReactNode } from 'react';
import { createThemeConfigController, type ThemeConfigSnapshot, type ThemeConfig } from '@hito-ds/react/theme-config';
import { themeConfig } from './theme-config';
import { fontReady } from './font-registration';
type ThemeRuntimeProps = {
  children: ReactNode;
  showStatus?: boolean;
  scheme?: ThemeConfig['scheme'];
};

export function ThemeRuntime({ children, showStatus = true, scheme = themeConfig.scheme }: ThemeRuntimeProps) {
  const [snapshot, setSnapshot] = useState<ThemeConfigSnapshot>();
  useEffect(() => {
    const root = document.documentElement;
    let active = true;
    const controller = createThemeConfigController(root, { fontReady }, { onChange: setSnapshot });
    // Hito validates the accent against its own canonical neutral context first.
    void controller.apply({ ...themeConfig, scheme }).then(result => {
      if (active && result.ok) root.setAttribute('data-readyon-palette', '');
    });
    return () => {
      active = false;
      root.removeAttribute('data-readyon-palette');
      controller.dispose();
    };
  }, [scheme]);
  return <>{showStatus && <output aria-label="Theme configuration status" data-theme-status={snapshot?.primary.status}>
    {snapshot ? `Primary: ${snapshot.primary.status}; base font: ${snapshot.fonts.base.status}` : 'Applying theme'}
  </output>}{children}</>;
}
