import { Outlet } from 'react-router-dom';
import Header from './Header';

const Layout = () => {
  return (
    <div className="min-h-screen bg-vintage-snow">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Outlet />
      </main>
      <footer className="container mx-auto px-4 pb-6 text-center text-xs text-vintage-silver tracking-tight">
        Designed and developed by Rohit
      </footer>
    </div>
  );
};

export default Layout; 
