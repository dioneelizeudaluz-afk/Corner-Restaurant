import { Outlet } from 'react-router-dom';
import Header from './Header';
import BottomNav from './BottomNav';
import Footer from './Footer';

export default function Layout() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#0A0A0A' }}>
      <Header />
      <main style={{ flexGrow: 1, paddingTop: '70px' }}>
        <Outlet />
      </main>
      <Footer />
      <BottomNav />
    </div>
  );
}