import 'antd/dist/reset.css';
import '../styles/globals.css';
import { AppProvider } from '../context/AppContext';
import AppLayout from '../components/AppLayout';
import ThemeSwitcher from '../components/ThemeSwitcher';

function MyApp({ Component, pageProps }) {
  const headerRight = <ThemeSwitcher />;

  return (
    <AppProvider>
      <AppLayout>
        <Component {...pageProps} headerRight={headerRight} />
      </AppLayout>
    </AppProvider>
  );
}

export default MyApp;
