import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/useAuth";
// import { AnimatedFootball } from "@/components/AnimatedFootball"; // Removed distracting animation
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { OnboardingTour } from "@/components/OnboardingTour";
import { LiveScoreTicker } from "@/components/LiveScoreTicker";
import { ThemeToggle } from "@/components/ThemeToggle";
import { FreeTrial } from "@/components/FreeTrial";
import { MobileOptimized } from "@/components/MobileOptimized";
import { ExitIntentModal } from "@/components/ExitIntentModal";
import { FreeToSilverNudge } from "@/components/FreeToSilverNudge";
import Landing from "@/pages/landing";
import Home from "@/pages/home";
import Predictions from "@/pages/predictions";
import Players from "@/pages/players";
import News from "@/pages/news";
import Draft from "@/pages/draft";
import Watchlist from "@/pages/watchlist";
import Analytics from "@/pages/analytics";
import Streaming from "@/pages/streaming";
import GameDayHub from "@/pages/game-day-hub";
import Subscribe from "@/pages/subscribe";
import Betting from "@/pages/betting";
import Tools from "@/pages/tools";
import AuthPage from "@/pages/auth";
import Terms from "@/pages/terms";
import Privacy from "@/pages/privacy";
import Disclaimer from "@/pages/disclaimer";
import Legal from "@/pages/legal";
import LeagueAnalyzer from "@/pages/league-analyzer";
import TradeAnalyzer from "@/pages/trade-analyzer";
import Championships from "@/pages/championships";
import BeatTheAI from "@/pages/beat-the-ai";
import CommandCenter from "@/pages/command-center";
import SportsDataPage from "@/pages/sportsdata-page";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/home" component={Home} />
      <Route path="/dashboard" component={Home} />
      <Route path="/auth" component={AuthPage} />
      <Route path="/predictions" component={Predictions} />
      <Route path="/players" component={Players} />
      <Route path="/news" component={News} />
      <Route path="/draft" component={Draft} />
      <Route path="/watchlist" component={Watchlist} />
      <Route path="/analytics" component={Analytics} />
      <Route path="/streaming" component={GameDayHub} />
      <Route path="/game-day" component={GameDayHub} />
      <Route path="/betting" component={Betting} />
      <Route path="/tools" component={Tools} />
      <Route path="/subscribe" component={Subscribe} />
      <Route path="/league-analyzer" component={LeagueAnalyzer} />
      <Route path="/trade-analyzer" component={TradeAnalyzer} />
      <Route path="/championships" component={Championships} />
      <Route path="/beat-the-ai" component={BeatTheAI} />
      <Route path="/command-center" component={CommandCenter} />
      <Route path="/sportsdata" component={SportsDataPage} />
      <Route path="/terms" component={Terms} />
      <Route path="/privacy" component={Privacy} />
      <Route path="/disclaimer" component={Disclaimer} />
      <Route path="/legal" component={Legal} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          {/* <AnimatedFootball /> Removed distracting animation */}
          {/* <LiveScoreTicker /> REMOVED - Was covering navigation/logo */}
          <MobileOptimized />
          {/* <StickyMobileCTA /> REMOVED - Too many CTAs */}
          {/* <FloatingCTA /> REMOVED - Too many CTAs */}
          <ExitIntentModal />
          <FreeToSilverNudge />
          <Toaster />
          <Router />
          <OnboardingTour />
          <FreeTrial />
        </TooltipProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;
