'use client';

import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();

  const handleLogin = (role: string, redirectPath: string) => {
    // We are saving the role in a cookie so the middleware can read it
    document.cookie = `user_role=${role}; path=/`;
    router.push(redirectPath);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="w-full max-w-md space-y-4 rounded-lg bg-white p-8 shadow-md">
        <h1 className="text-2xl font-bold text-center">WorkSphere Login</h1>
        <p className="text-sm text-center text-gray-500">Select a role to simulate login:</p>
        
        <button 
          onClick={() => handleLogin('platform_admin', '/platform')}
          className="w-full rounded bg-purple-600 px-4 py-2 text-white hover:bg-purple-700"
        >
          Login as Platform Admin
        </button>
        
        <button 
          onClick={() => handleLogin('org_owner', '/org')}
          className="w-full rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          Login as Org Owner
        </button>
      </div>
    </div>
  );
}