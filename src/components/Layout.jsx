
import Navbar from './Navbar';
import Footer from './Footer';

const Layout = ({ children }) => {
  return (
    // Ensure min-h-screen is here, but do not use overflow-hidden
    <div className="min-h-screen flex flex-col">
      <Navbar /> 
      <main className="flex-grow w-full">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;