import { Outlet } from 'react-router-dom';
import profileData from '../data/profileData';
import socialData from '../data/socialData';
import Navbar from '../components/Navbar';
import SidebarProfile from '../components/SidebarProfile';
import ContactCard from '../components/ContactCard';
import SocialLinks from '../components/SocialLinks';

function MainLayout() {
  return (
    <div className="site-wrapper">
      <div className="main-container">
        <aside className="sidebar glass-panel">
          <SidebarProfile profile={profileData} />
          <ContactCard profile={profileData} />
          <SocialLinks items={socialData} />
        </aside>

        <main className="main-content glass-panel">
          <Navbar />
          {/* Routed pages share a common shell to preserve the original one-page feel. */}
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default MainLayout;
