'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { GlassCard } from '@/components/shared/GlassCard';
import { GradientBackground } from '@/components/shared/GradientBackground';
import { Shield, ArrowLeft, Eye, EyeOff, User, Crown, Briefcase, Code } from 'lucide-react';

// Test credentials with different roles and scenarios
const TEST_ACCOUNTS = [
  {
    id: 'admin',
    email: 'admin@sprintshield.ai',
    password: 'admin123',
    role: 'Admin',
    icon: Crown,
    color: 'from-purple-500 to-pink-500',
    description: 'Full access to all features',
    scenario: 'Healthy sprint with high team morale'
  },
  {
    id: 'manager',
    email: 'manager@sprintshield.ai',
    password: 'manager123',
    role: 'Project Manager',
    icon: Briefcase,
    color: 'from-blue-500 to-cyan-500',
    description: 'Team management and reporting',
    scenario: 'Sprint with workload imbalance issues'
  },
  {
    id: 'developer',
    email: 'dev@sprintshield.ai',
    password: 'dev123',
    role: 'Developer',
    icon: Code,
    color: 'from-green-500 to-emerald-500',
    description: 'Task tracking and updates',
    scenario: 'Sprint with high-risk blockers'
  },
  {
    id: 'viewer',
    email: 'viewer@sprintshield.ai',
    password: 'viewer123',
    role: 'Viewer',
    icon: User,
    color: 'from-orange-500 to-red-500',
    description: 'Read-only access',
    scenario: 'Sprint at risk of failure'
  }
];

export default function LoginPage() {
  const router = useRouter();
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState('Developer');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      // Check test accounts first
      const testAccount = TEST_ACCOUNTS.find(
        acc => acc.email === email && acc.password === password
      );

      if (testAccount) {
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('userRole', testAccount.role);
        localStorage.setItem('userEmail', testAccount.email);
        localStorage.setItem('userScenario', testAccount.scenario);
        router.push('/dashboard');
        return;
      }

      // Check custom registered accounts
      const registeredAccounts = JSON.parse(localStorage.getItem('registeredAccounts') || '[]');
      const customAccount = registeredAccounts.find(
        (acc: any) => acc.email === email && acc.password === password
      );

      if (customAccount) {
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('userRole', customAccount.role);
        localStorage.setItem('userEmail', customAccount.email);
        localStorage.setItem('userScenario', 'Custom user scenario');
        router.push('/dashboard');
      } else {
        setError('Invalid credentials. Please check your email and password or sign up.');
        setIsLoading(false);
      }
    }, 1000);
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsLoading(true);

    // Validation
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      setIsLoading(false);
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long');
      setIsLoading(false);
      return;
    }

    // Simulate API call
    setTimeout(() => {
      // Check if email already exists
      const registeredAccounts = JSON.parse(localStorage.getItem('registeredAccounts') || '[]');
      const testAccountExists = TEST_ACCOUNTS.some(acc => acc.email === email);
      const customAccountExists = registeredAccounts.some((acc: any) => acc.email === email);

      if (testAccountExists || customAccountExists) {
        setError('An account with this email already exists. Please login instead.');
        setIsLoading(false);
        return;
      }

      // Create new account
      const newAccount = {
        email,
        password,
        fullName,
        role,
        createdAt: new Date().toISOString()
      };

      registeredAccounts.push(newAccount);
      localStorage.setItem('registeredAccounts', JSON.stringify(registeredAccounts));

      setSuccess('Account created successfully! You can now sign in.');
      setIsLoading(false);
      
      // Clear form and switch to login
      setTimeout(() => {
        setIsSignUp(false);
        setPassword('');
        setConfirmPassword('');
        setFullName('');
        setSuccess('');
      }, 2000);
    }, 1000);
  };

  const fillCredentials = (account: typeof TEST_ACCOUNTS[0]) => {
    setEmail(account.email);
    setPassword(account.password);
    setSelectedAccount(account.id);
    setError('');
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      <GradientBackground />
      
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Back Button */}
            <Button
              variant="ghost"
              onClick={() => router.push('/')}
              className="mb-6 text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>

            <div className="grid lg:grid-cols-2 gap-6">
              {/* Login Form */}
              <GlassCard className="p-8">
                {/* Logo and Title */}
                <div className="text-center mb-8">
                  <div className="flex justify-center mb-4">
                    <div className="p-3 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 backdrop-blur-sm">
                      <Shield className="w-10 h-10 text-blue-400" />
                    </div>
                  </div>
                  <h1 className="text-3xl font-bold text-white mb-2">
                    {isSignUp ? 'Create Account' : 'Welcome Back'}
                  </h1>
                  <p className="text-white/60">
                    {isSignUp ? 'Sign up to get started' : 'Sign in to access your dashboard'}
                  </p>
                </div>

                {/* Form */}
                <form onSubmit={isSignUp ? handleSignUp : handleLogin} className="space-y-4">
                  {/* Email Input */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-white/80 mb-2">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      required
                      className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all"
                    />
                  </div>

                  {/* Password Input */}
                  <div>
                    <label htmlFor="password" className="block text-sm font-medium text-white/80 mb-2">
                      Password
                    </label>
                    <div className="relative">
                      <input
                        id="password"
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        required
                        className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all pr-12"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/60 transition-colors"
                      >
                        {showPassword ? (
                          <EyeOff className="w-5 h-5" />
                        ) : (
                          <Eye className="w-5 h-5" />
                        )}
                      </button>
                    </div>
                  {/* Confirm Password (Sign Up Only) */}
                  {isSignUp && (
                    <div>
                      <label htmlFor="confirmPassword" className="block text-sm font-medium text-white/80 mb-2">
                        Confirm Password
                      </label>
                      <div className="relative">
                        <input
                          id="confirmPassword"
                          type={showConfirmPassword ? 'text' : 'password'}
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          placeholder="Confirm your password"
                          required
                          className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all pr-12"
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/60 transition-colors"
                        >
                          {showConfirmPassword ? (
                            <EyeOff className="w-5 h-5" />
                          ) : (
                            <Eye className="w-5 h-5" />
                          )}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Full Name (Sign Up Only) */}
                  {isSignUp && (
                    <div>
                      <label htmlFor="fullName" className="block text-sm font-medium text-white/80 mb-2">
                        Full Name
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Enter your full name"
                        required
                        className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all"
                      />
                    </div>
                  )}

                  {/* Role Selection (Sign Up Only) */}
                  {isSignUp && (
                    <div>
                      <label htmlFor="role" className="block text-sm font-medium text-white/80 mb-2">
                        Role
                      </label>
                      <select
                        id="role"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all"
                      >
                        <option value="Developer" className="bg-gray-900">Developer</option>
                        <option value="Project Manager" className="bg-gray-900">Project Manager</option>
                        <option value="Viewer" className="bg-gray-900">Viewer</option>
                      </select>
                    </div>
                  )}

                  {/* Success Message */}
                  <AnimatePresence>
                    {success && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="p-3 rounded-lg bg-green-500/10 border border-green-500/20 text-green-300 text-sm"
                      >
                        {success}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  </div>

                  {/* Error Message */}
                  <AnimatePresence>
                    {error && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-300 text-sm"
                      >
                        {error}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-medium py-3 rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <span className="flex items-center justify-center">
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        {isSignUp ? 'Creating account...' : 'Signing in...'}
                      </span>
                    ) : (
                      isSignUp ? 'Create Account' : 'Sign In'
                    )}
                  </Button>
                </form>

                {/* Toggle Sign In/Sign Up */}
                <div className="mt-6 text-center">
                  <button
                    type="button"
                    onClick={() => {
                      setIsSignUp(!isSignUp);
                      setError('');
                      setSuccess('');
                      setPassword('');
                      setConfirmPassword('');
                      setFullName('');
                    }}
                    className="text-sm text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    {isSignUp ? (
                      <>Already have an account? <span className="font-semibold">Sign In</span></>
                    ) : (
                      <>Don't have an account? <span className="font-semibold">Sign Up</span></>
                    )}
                  </button>
                </div>

                {/* Additional Info */}
                {!isSignUp && (
                  <div className="mt-4 text-center text-sm text-white/50">
                    <p>Or use test credentials below</p>
                  </div>
                )}
              </GlassCard>

              {/* Test Accounts */}
              <div className="space-y-4">
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-bold text-white mb-2">
                    Test Accounts
                  </h2>
                  <p className="text-white/60">
                    Click any account to auto-fill credentials
                  </p>
                </div>

                {TEST_ACCOUNTS.map((account, index) => (
                  <motion.div
                    key={account.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <GlassCard
                      className={`p-6 cursor-pointer transition-all duration-300 hover:scale-[1.02] ${
                        selectedAccount === account.id
                          ? 'ring-2 ring-blue-500/50 bg-blue-500/5'
                          : 'hover:bg-white/5'
                      }`}
                      onClick={() => fillCredentials(account)}
                    >
                      <div className="flex items-start gap-4">
                        <div className={`p-3 rounded-xl bg-gradient-to-br ${account.color} flex-shrink-0`}>
                          <account.icon className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="text-lg font-semibold text-white">
                              {account.role}
                            </h3>
                            {selectedAccount === account.id && (
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="w-2 h-2 rounded-full bg-blue-400"
                              />
                            )}
                          </div>
                          <p className="text-sm text-white/60 mb-3">
                            {account.description}
                          </p>
                          <div className="space-y-1 text-xs">
                            <div className="flex items-center gap-2">
                              <span className="text-white/40">Email:</span>
                              <code className="text-blue-300 bg-blue-500/10 px-2 py-0.5 rounded">
                                {account.email}
                              </code>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-white/40">Password:</span>
                              <code className="text-purple-300 bg-purple-500/10 px-2 py-0.5 rounded">
                                {account.password}
                              </code>
                            </div>
                          </div>
                          <div className="mt-3 pt-3 border-t border-white/10">
                            <p className="text-xs text-white/50">
                              <span className="text-white/70 font-medium">Scenario:</span> {account.scenario}
                            </p>
                          </div>
                        </div>
                      </div>
                    </GlassCard>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

// Made with Bob
