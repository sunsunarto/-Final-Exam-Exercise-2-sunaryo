import { Switch } from 'antd';
import { useAppContext } from '../context/AppContext';

export default function ThemeSwitcher() {
  const { theme, setTheme } = useAppContext();
  const isDark = theme === 'dark';

  return (
    <div style={{ paddingRight: 16 }}>
      <span style={{ marginRight: 8 }}>{isDark ? 'Dark' : 'Light'} Theme</span>
      <Switch checked={isDark} onChange={(checked) => setTheme(checked ? 'dark' : 'light')} />
    </div>
  );
}
