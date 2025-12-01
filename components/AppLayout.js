import { Layout, Menu } from 'antd';
import Link from 'next/link';
import { useAppContext } from '../context/AppContext';

const { Header, Sider, Content, Footer } = Layout;

export default function AppLayout({ children }) {
  const { theme } = useAppContext();
  const isDark = theme === 'dark';

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider theme={isDark ? 'dark' : 'light'} collapsible>
        <div style={{ color: isDark ? '#fff' : '#000', padding: 16, fontWeight: 600 }}>
          BookApp
        </div>
        <Menu theme={isDark ? 'dark' : 'light'} mode="inline" defaultSelectedKeys={['home']}>
          <Menu.Item key="home">
            <Link href="/">Home</Link>
          </Menu.Item>  
          <Menu.Item key="books">
            <Link href="/books">Books</Link>
          </Menu.Item>
          <Menu.Item key="dashboard">
            <Link href="/dashboard">Dashboard</Link>
          </Menu.Item>
        </Menu>
      </Sider>
      <Layout>
        <Header style={{ background: isDark ? '#001529' : '#fff', display: 'flex', justifyContent: 'flex-end' }}>
          {children.props?.headerRight}
        </Header>
        <Content style={{ margin: '16px' }}>{children}</Content>
        <Footer style={{ textAlign: 'center' }}>Dummy Books • Next.js + Ant Design</Footer>
      </Layout>
    </Layout>
  );
}
