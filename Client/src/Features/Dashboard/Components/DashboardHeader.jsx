import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/Components/ui/button';
import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuLink } from '@/Components/ui/navigation-menu';
import { toast } from 'sonner';
import { authService } from '@/Services';
import { useDispatch } from 'react-redux';
import { userLogOut } from '@/Redux/user.slice';

const DashboardHeader = ({ onTestPage, onTestResultPage, onJobInterestPage, onRoadMapPage }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch()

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
      dispatch(userLogOut())
      navigate('/user/login')
    }
  };

  const handleTabClick = (event) => {
    if (onTestPage || onTestResultPage || onJobInterestPage || onRoadMapPage) {
      event.preventDefault()
      navigate('/user/dashboard')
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
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link
                      to="#"
                      className={`text-base px-2 py-3 rounded-md ${(!onTestPage && !onTestResultPage && !onJobInterestPage && !onRoadMapPage) ? "bg-white text-black" : "hover:text-emerald-500"}`}
                      onClick={(event) => handleTabClick(event)}
                    >
                      Test Results
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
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

export default DashboardHeader;
