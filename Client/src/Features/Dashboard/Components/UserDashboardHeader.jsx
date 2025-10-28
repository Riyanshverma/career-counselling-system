import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/Components/ui/button';
import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuLink } from '@/Components/ui/navigation-menu';

const navigationItems = [
  { name: 'Home', key: 'home' },
  { name: 'Test Result', key: 'test-results' },
];

const UserDashboardHeader = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/user/login');
  };

  return (
    <header className="bg-black text-white p-4 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-8">
          <Link to="/dashboard" className="bebas-neue text-4xl tracking-wider">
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
                      to={item.href}
                      className="text-white text-base px-2 py-3 hover:bg-white hover:text-black rounded-md"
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
          <Link to="/dashboard/take-test">
            <Button
              variant="outline"
              className="text-white hover:bg-white hover:text-black text-base font-normal bg-transparent"
            >
              Take Test
            </Button>
          </Link>
          <span className="h-8 w-px bg-white mx-2" />
          <Button
            variant="outline"
            className="bg-white text-black hover:bg-transparent hover:text-white text-base font-normal"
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
