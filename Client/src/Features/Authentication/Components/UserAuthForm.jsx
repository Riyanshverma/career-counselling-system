import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/Components/ui/button';
import { Input } from '@/Components/ui/input';
import { Label } from '@/Components/ui/label';
import { Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';

const UserAuthForm = ({ mode }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();

  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm({
    mode: 'onChange',
    defaultValues: {
      email: '',
      password: '',
      ...(mode === 'signup' && {
        first_name: '',
        last_name: '',
        confirmPassword: ''
      })
    }
  });

  const password = watch('password');

  const onSubmit = async (data) => {
    try {
      const formattedData = {
        email: data.email,
        password: data.password,
        firstName: data.first_name,
        lastName: data.last_name
      };

      const endpoint = mode === 'signup' 
        ? 'http://localhost:5000/api/auth/signup' 
        : 'http://localhost:5000/api/auth/signin';

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify(formattedData)
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Something went wrong');
      }

      navigate('/user/dashboard');
      toast.success(mode === 'signup' ? 'Account created successfully!' : 'Welcome back!');
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="w-full arimo">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {mode === 'signup' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="first_name">First Name</Label>
              <Input
                id="first_name"
                type="text"
                placeholder="First name"
                {...register('first_name', {
                  required: 'First name is required',
                  minLength: { value: 2, message: 'At least 2 characters' }
                })}
              />
              {errors.first_name && (
                <p className="text-red-500 text-sm mt-1">{errors.first_name.message}</p>
              )}
            </div>
            <div>
              <Label htmlFor="last_name">Last Name</Label>
              <Input
                id="last_name"
                type="text"
                placeholder="Last name"
                {...register('last_name', {
                  required: 'Last name is required',
                  minLength: { value: 2, message: 'At least 2 characters' }
                })}
              />
              {errors.last_name && (
                <p className="text-red-500 text-sm mt-1">{errors.last_name.message}</p>
              )}
            </div>
          </div>
        )}

        <div>
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            placeholder="m@example.com"
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: 'Invalid email address'
              }
            })}
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="password">Password</Label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              {...register('password', {
                required: 'Password is required',
                minLength: { value: 6, message: 'At least 6 characters' },
                pattern: {
                  value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
                  message: 'Must contain uppercase, lowercase and number'
                }
              })}
            />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              onClick={() => setShowPassword((prev) => !prev)}
              tabIndex={-1}
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </Button>
          </div>
          {errors.password && (
            <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
          )}
        </div>

        {mode === 'signup' && (
          <div>
            <Label htmlFor="confirmPassword">Confirm Password</Label>
            <div className="relative">
              <Input
                id="confirmPassword"
                type={showConfirmPassword ? 'text' : 'password'}
                placeholder="Confirm password"
                {...register('confirmPassword', {
                  required: 'Please confirm your password',
                  validate: value =>
                    value === password || 'Passwords do not match'
                })}
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                tabIndex={-1}
              >
                {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </Button>
            </div>
            {errors.confirmPassword && (
              <p className="text-red-500 text-sm mt-1">{errors.confirmPassword.message}</p>
            )}
          </div>
        )}

        <Button
          type="submit"
          className="w-full bg-black text-white hover:bg-gray-800 rounded-lg py-2 mt-2"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Processing...' : (mode === 'signup' ? 'Create account' : 'Log in')}
        </Button>
      </form>

      <div className="mt-8 text-center text-gray-600">
        {mode === 'signup' ? (
          <>
            Already have an account?{' '}
            <Link to="/user/login" className="text-black font-medium hover:underline">
              Log in
            </Link>
          </>
        ) : (
          <>
            Don&apos;t have an account?{' '}
            <Link to="/user/signup" className="text-black font-medium hover:underline">
              Get started
            </Link>
            <span className="mx-2 text-black">|</span>
            <Link to="/user/forgot-password" className="text-black font-medium hover:underline">
              Forgot password?
            </Link>
          </>
        )}
      </div>
      {mode !== 'signup' && (
        <div className="mt-6 mx-auto max-w-md bg-gray-100 rounded-lg shadow p-3 text-center">
          <h4 className="text-lg font-semibold text-black mb-2">Demo Credentials</h4>
          <div className="flex flex-col items-center gap-2 text-gray-700 text-sm">
            <div>
              <span className="font-medium">Email:</span> tempuser@gmail.com
            </div>
            <div>
              <span className="font-medium">Password:</span> Aa1111
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserAuthForm;