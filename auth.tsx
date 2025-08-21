import { useState, useEffect } from "react";
import { useLocation, Link } from "wouter";
import { useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useAuth } from "@/hooks/useAuth";
import type { UpsertUser } from "@shared/schema";

export default function AuthPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("login");

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated && !authLoading) {
      setLocation("/home");
    }
  }, [isAuthenticated, authLoading, setLocation]);

  const [loginForm, setLoginForm] = useState({
    username: "",
    password: "",
  });

  const [signupForm, setSignupForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    firstName: "",
    lastName: "",
  });

  const loginMutation = useMutation({
    mutationFn: async (data: { username: string; password: string }) => {
      try {
        const response = await fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
          credentials: "include",
        });

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({ message: "Login failed" }));
          throw new Error(errorData.message || "Login failed");
        }

        return response.json();
      } catch (error) {
        console.error("Login error:", error);
        throw error;
      }
    },
    onSuccess: async (userData) => {
      // Set the user data directly in the cache
      queryClient.setQueryData(["/api/auth/user"], userData);
      
      // Invalidate and refetch to ensure fresh data
      await queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
      
      toast({
        title: "Welcome back!",
        description: "Successfully logged in to NEXT PLAY™",
      });
      
      // Small delay to ensure session is established
      setTimeout(() => {
        setLocation("/home");
      }, 100);
    },
    onError: (error: Error) => {
      console.error("Login mutation error:", error);
      toast({
        title: "Login Failed",
        description: error.message || "Invalid username or password",
        variant: "destructive",
      });
    },
  });

  const signupMutation = useMutation({
    mutationFn: async (data: Omit<UpsertUser, "subscriptionTier">) => {
      try {
        const response = await fetch("/api/auth/signup", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
          credentials: "include",
        });

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({ message: "Signup failed" }));
          throw new Error(errorData.message || "Signup failed");
        }

        return response.json();
      } catch (error) {
        console.error("Signup error:", error);
        throw error;
      }
    },
    onSuccess: async (userData) => {
      // Set the user data directly in the cache
      queryClient.setQueryData(["/api/auth/user"], userData);
      
      // Invalidate and refetch to ensure fresh data
      await queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
      
      toast({
        title: "Account Created!",
        description: "Welcome to NEXT PLAY™ - Your championship journey begins!",
      });
      
      // Small delay to ensure session is established
      setTimeout(() => {
        setLocation("/home");
      }, 100);
    },
    onError: (error: Error) => {
      console.error("Signup mutation error:", error);
      toast({
        title: "Signup Failed",
        description: error.message || "Failed to create account",
        variant: "destructive",
      });
    },
  });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await loginMutation.mutateAsync(loginForm);
    } catch (error) {
      // Error is handled by onError in the mutation
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (signupForm.password !== signupForm.confirmPassword) {
      toast({
        title: "Password Mismatch",
        description: "Passwords do not match",
        variant: "destructive",
      });
      return;
    }

    if (signupForm.password.length < 6) {
      toast({
        title: "Weak Password",
        description: "Password must be at least 6 characters",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    try {
      await signupMutation.mutateAsync({
        username: signupForm.username,
        email: signupForm.email,
        password: signupForm.password,
        firstName: signupForm.firstName || undefined,
        lastName: signupForm.lastName || undefined,
      });
    } catch (error) {
      // Error is handled by onError in the mutation
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex flex-col">
      <div className="flex-1 flex">
        {/* Left Side - Auth Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-4 md:p-8">
          <Card className="w-full max-w-md bg-black/90 border-2 border-yellow-400/50 shadow-2xl">
            <CardHeader className="space-y-1 pb-4 pt-6">
              <Link href="/" data-testid="auth-logo-home-link">
                <img 
                  src="/logo.png" 
                  alt="NEXT PLAY™" 
                  className="h-16 mx-auto mb-4 cursor-pointer hover:opacity-80 transition-opacity"
                  data-testid="auth-logo"
                />
              </Link>
              <CardTitle className="text-center text-2xl font-bold text-yellow-400">
                Welcome to NEXT PLAY™
              </CardTitle>
              <p className="text-center text-xs text-gray-400">
                Your AI-Powered Path to Fantasy Championship
              </p>
            </CardHeader>
            
            <CardContent className="px-6 pb-6">
              {/* Tab Buttons */}
              <div className="grid w-full grid-cols-2 gap-2 mb-8">
                <Button
                  type="button"
                  onClick={() => setActiveTab("login")}
                  className={`h-12 text-base font-bold border-2 ${
                    activeTab === "login"
                      ? "bg-yellow-400 text-black border-yellow-400 hover:bg-yellow-300"
                      : "bg-gray-800/50 text-yellow-400 border-yellow-400/50 hover:bg-gray-700"
                  }`}
                  data-testid="tab-login"
                >
                  Login
                </Button>
                <Button
                  type="button"
                  onClick={() => setActiveTab("signup")}
                  className={`h-12 text-base font-bold border-2 ${
                    activeTab === "signup"
                      ? "bg-yellow-400 text-black border-yellow-400 hover:bg-yellow-300"
                      : "bg-gray-800/50 text-yellow-400 border-yellow-400/50 hover:bg-gray-700"
                  }`}
                  data-testid="tab-signup"
                >
                  Sign Up
                </Button>
              </div>
              
              {/* LOGIN FORM */}
              {activeTab === "login" && (
                <form onSubmit={handleLogin} className="space-y-6">
                  <div>
                    <Label htmlFor="login-username" className="text-yellow-400 text-sm font-bold block mb-2">
                      Username or Email
                    </Label>
                    <Input
                      id="login-username"
                      type="text"
                      value={loginForm.username}
                      onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
                      className="bg-black/50 border-2 border-yellow-400/50 text-white h-12 text-base font-bold focus:border-yellow-400"
                      placeholder="Enter username or email"
                      required
                      data-testid="input-login-username"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="login-password" className="text-yellow-400 text-sm font-bold block mb-2">
                      Password
                    </Label>
                    <Input
                      id="login-password"
                      type="password"
                      value={loginForm.password}
                      onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                      className="bg-black/50 border-2 border-yellow-400/50 text-white h-12 text-base font-bold focus:border-yellow-400"
                      placeholder="Enter password"
                      required
                      data-testid="input-login-password"
                    />
                  </div>
                  
                  {/* TOS/Privacy Notice for Login */}
                  <div className="text-center pt-2">
                    <p className="text-xs text-yellow-400 font-bold">
                      Double-check your TOS/Privacy for risk language.
                    </p>
                  </div>
                  
                  <div className="pt-4">
                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-300 hover:to-yellow-400 text-black font-bold h-12 text-base border-2 border-yellow-400 hover:border-yellow-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300"
                      disabled={isLoading}
                      data-testid="button-login"
                    >
                      {isLoading ? "Logging in..." : "Login to NEXT PLAY™"}
                    </Button>
                  </div>
                </form>
              )}
              
              {/* SIGNUP FORM */}
              {activeTab === "signup" && (
                <div className="max-h-[450px] overflow-y-auto pr-2">
                  <form onSubmit={handleSignup} className="space-y-5">
                    {/* Name fields */}
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <Label htmlFor="signup-firstName" className="text-yellow-400 text-sm font-bold block mb-2">
                          First Name
                        </Label>
                        <Input
                          id="signup-firstName"
                          type="text"
                          value={signupForm.firstName}
                          onChange={(e) => setSignupForm({ ...signupForm, firstName: e.target.value })}
                          className="bg-black/50 border-2 border-yellow-400/50 text-white h-11 text-base font-bold focus:border-yellow-400"
                          placeholder="First"
                          data-testid="input-signup-firstName"
                        />
                      </div>
                      <div>
                        <Label htmlFor="signup-lastName" className="text-yellow-400 text-sm font-bold block mb-2">
                          Last Name
                        </Label>
                        <Input
                          id="signup-lastName"
                          type="text"
                          value={signupForm.lastName}
                          onChange={(e) => setSignupForm({ ...signupForm, lastName: e.target.value })}
                          className="bg-black/50 border-2 border-yellow-400/50 text-white h-11 text-base font-bold focus:border-yellow-400"
                          placeholder="Last"
                          data-testid="input-signup-lastName"
                        />
                      </div>
                    </div>
                    
                    {/* Username */}
                    <div>
                      <Label htmlFor="signup-username" className="text-yellow-400 text-sm font-bold block mb-2">
                        Username *
                      </Label>
                      <Input
                        id="signup-username"
                        type="text"
                        value={signupForm.username}
                        onChange={(e) => setSignupForm({ ...signupForm, username: e.target.value })}
                        className="bg-black/50 border-2 border-yellow-400/50 text-white h-11 text-base font-bold focus:border-yellow-400"
                        placeholder="Choose username"
                        required
                        data-testid="input-signup-username"
                      />
                    </div>
                    
                    {/* Email */}
                    <div>
                      <Label htmlFor="signup-email" className="text-yellow-400 text-sm font-bold block mb-2">
                        Email *
                      </Label>
                      <Input
                        id="signup-email"
                        type="email"
                        value={signupForm.email}
                        onChange={(e) => setSignupForm({ ...signupForm, email: e.target.value })}
                        className="bg-black/50 border-2 border-yellow-400/50 text-white h-11 text-base font-bold focus:border-yellow-400"
                        placeholder="Enter email"
                        required
                        data-testid="input-signup-email"
                      />
                    </div>
                    
                    {/* Password */}
                    <div>
                      <Label htmlFor="signup-password" className="text-yellow-400 text-sm font-bold block mb-2">
                        Password * (6+ chars)
                      </Label>
                      <Input
                        id="signup-password"
                        type="password"
                        value={signupForm.password}
                        onChange={(e) => setSignupForm({ ...signupForm, password: e.target.value })}
                        className="bg-black/50 border-2 border-yellow-400/50 text-white h-11 text-base font-bold focus:border-yellow-400"
                        placeholder="Create password"
                        required
                        data-testid="input-signup-password"
                      />
                    </div>
                    
                    {/* Confirm Password */}
                    <div>
                      <Label htmlFor="signup-confirmPassword" className="text-yellow-400 text-sm font-bold block mb-2">
                        Confirm Password *
                      </Label>
                      <Input
                        id="signup-confirmPassword"
                        type="password"
                        value={signupForm.confirmPassword}
                        onChange={(e) => setSignupForm({ ...signupForm, confirmPassword: e.target.value })}
                        className="bg-black/50 border-2 border-yellow-400/50 text-white h-11 text-base font-bold focus:border-yellow-400"
                        placeholder="Confirm password"
                        required
                        data-testid="input-signup-confirmPassword"
                      />
                    </div>
                    
                    {/* Legal Agreement */}
                    <div className="flex items-start space-x-2 pt-2">
                      <input
                        type="checkbox"
                        id="legal-agree"
                        required
                        className="mt-1 w-4 h-4 accent-yellow-400"
                        data-testid="checkbox-legal-agree"
                      />
                      <label htmlFor="legal-agree" className="text-xs text-yellow-300 font-bold">
                        I am 18+ and understand this is for entertainment only
                      </label>
                    </div>
                    
                    {/* TOS/Privacy Notice */}
                    <div className="text-center pt-2">
                      <p className="text-xs text-yellow-400 font-bold">
                        Double-check your TOS/Privacy for risk language.
                      </p>
                    </div>
                    
                    {/* Submit Button */}
                    <div className="pt-4 pb-2">
                      <Button
                        type="submit"
                        className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-300 hover:to-yellow-400 text-black font-bold h-12 text-base border-2 border-yellow-400 hover:border-yellow-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300"
                        disabled={isLoading}
                        data-testid="button-signup"
                      >
                        {isLoading ? "Creating..." : "Join NEXT PLAY™"}
                      </Button>
                    </div>
                  </form>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right Side - Hero Section */}
        <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-black via-gray-900 to-black items-center justify-center p-8">
          <div className="text-center max-w-lg">
            <h2 className="text-5xl font-bold text-white mb-6 drop-shadow-[0_0_30px_rgba(255,255,255,0.5)]">
              Dominate Your League
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              AI-powered predictions, real-time analytics, and championship-winning strategies
            </p>
            <div className="space-y-4">
              <div className="flex items-center space-x-3 text-left">
                <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center">
                  <span className="text-black font-bold">✓</span>
                </div>
                <span className="text-white">GPT-4 Powered Player Analysis</span>
              </div>
              <div className="flex items-center space-x-3 text-left">
                <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center">
                  <span className="text-black font-bold">✓</span>
                </div>
                <span className="text-white">Real-Time Injury Updates</span>
              </div>
              <div className="flex items-center space-x-3 text-left">
                <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center">
                  <span className="text-black font-bold">✓</span>
                </div>
                <span className="text-white">Advanced Statistical Models</span>
              </div>
              <div className="flex items-center space-x-3 text-left">
                <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center">
                  <span className="text-black font-bold">✓</span>
                </div>
                <span className="text-white">Championship Guarantee</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trademark Notice - Small text at bottom */}
      <div className="w-full bg-black/90 border-t border-gray-800 px-4 py-3">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-xs text-gray-500 leading-relaxed">
            <strong>Trademark Claim & Notice</strong><br/>
            <strong>Mark:</strong> NEXT PLAY™ | <strong>Owner:</strong> NEXT PLAY Fantasy AI LLC | <strong>First Use Date:</strong> January 14, 2025<br/>
            <strong>Goods/Services:</strong> Fantasy sports analytics platform; AI-powered player predictions, draft assistance, trade evaluation, and related digital tools for fantasy sports leagues.<br/>
            <strong>Description of Mark:</strong> The mark consists of the words NEXT PLAY in stylized lettering with a distinctive teal/gold/black color scheme. 
            In certain uses, the mark is accompanied by a circular or badge-style logo containing a sports ball graphic relevant to the specific sport.<br/>
            <strong>Claim of Rights:</strong> The owner asserts common law trademark rights in the above-identified mark through continuous use in commerce. 
            The owner intends to seek federal registration with the USPTO and reserves all rights under applicable trademark laws.<br/>
            <strong>Notice to Third Parties:</strong> Any unauthorized use of the NEXT PLAY™ name, logo, or associated trade dress in connection with fantasy sports, 
            sports analytics, or related goods and services is strictly prohibited and may result in legal action.<br/>
            © 2025 NEXT PLAY Fantasy AI LLC. All rights reserved. NEXT PLAY™ is a trademark of NEXT PLAY Fantasy AI LLC.
          </p>
        </div>
      </div>
    </div>
  );
}