import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/Components/ui/button';
import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuLink } from '@/Components/ui/navigation-menu';
import { toast } from 'sonner';
import { authService } from '@/Services';

const navigationItems = [
  { name: 'Home', key: 'home' },
  { name: 'Test Results', key: 'test-results' },
];

const UserDashboardHeader = ({ activeTab, setActiveTab, onTestPage, onTestResultPage }) => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      const result = await authService.logOut()
      if(!result.success) {
        throw new Error(result.message)
      }
      toast.success(result.message)
    } catch(error) {
      toast.error(error.message)
    } finally {
      navigate('/user/login')
    }
  };

  const handleTabClick = (key, event) => {
    if (onTestPage || onTestResultPage) {
      event.preventDefault()
      navigate('/user/dashboard', { state: { tab: key } })
    } else {
      setActiveTab(key)
    }
  }

  return (
    <header className="bg-black text-white p-4 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-8">
          <Link to="/user/dashboard" className="bebas-neue text-4xl tracking-wider hover:text-emerald-500">
            Trajectory
          </Link>
        </div>

        {/* Navigation Menu */}
        <div className="flex-1 flex justify-center">
          <NavigationMenu className="flex">
            <NavigationMenuList className="arimo gap-4">
              {navigationItems.map((item) => (
                <NavigationMenuItem key={item.name}>
                  <NavigationMenuLink asChild>
                    <Link
                      to="#"
                      className={`text-base px-2 py-3 rounded-md ${activeTab === item.key ? "bg-white text-black" : "hover:text-emerald-500"}`}
                      onClick={(event) => handleTabClick(item.key, event)}
                    >
                      {item.name}
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        <div className="arimo flex items-center space-x-2 sm:space-x-4">
          <Link to="/user/take-test">
            <Button
              variant="outline"
              className="text-white hover:bg-white hover:text-black text-base bg-transparent"
            >
              Take Test
            </Button>
          </Link>
          <span className="h-8 w-px bg-white mx-2" />
          <Button
            variant="outline"
            className="bg-white text-black hover:bg-transparent hover:text-white text-base"
            onClick={handleLogout}
          >
            Logout
          </Button>
        </div>
      </div>
    </header>
  );
};

export default UserDashboardHeader;
