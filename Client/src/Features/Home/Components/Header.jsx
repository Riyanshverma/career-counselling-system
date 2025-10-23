import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/Components/ui/button';
import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuLink } from '@/Components/ui/navigation-menu';

const navigationItems = [
  { name: 'Features', href: '/features' },
  { name: 'How It Works', href: '/how-it-works' },
  { name: 'About', href: '/about' },

];

const Header = () => {
  return (
    <header className="bg-black text-white px-4 sm:px-6 py-4 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-4 lg:space-x-8">
          <Link to="/" className="bebas-neue text-2xl sm:text-4xl font-bold tracking-wider">
            Trajectory
          </Link>
        </div>

        {/* Navigation Menu */}
        <div className="flex-1 flex justify-center">
          <NavigationMenu className="hidden md:flex">
            <NavigationMenuList>
              {navigationItems.map((item) => (
                <NavigationMenuItem key={item.name}>
                  <NavigationMenuLink asChild>
                    <Link
                      to="#"
                      className="text-white text-base px-3 hover:text-gray-300 transition-colors duration-200"
                    >
                      {item.name}
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-2 sm:space-x-4">
          <Link to="/login">
            <Button 
              variant="outline"
              className="text-white hover:bg-white hover:text-black text-sm border border-white transition-all duration-200"
            >
              Log in
            </Button>
          </Link>
          <Link to="/signup">
            <Button className="bg-white text-black hover:bg-gray-200 text-sm transition-all duration-200">
              Sign up
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;