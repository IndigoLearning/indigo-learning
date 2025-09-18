import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import GradeSelection from "@/pages/GradeSelection";
import TopicSelection from "@/pages/TopicSelection";
import PracticeSession from "@/pages/PracticeSession";
import AuthPage from "@/pages/AuthPage";
import { AuthProvider } from "@/hooks/use-auth";
import { ProtectedRoute } from "@/lib/protected-route";

function Router() {
  return (
    <Switch>
      <ProtectedRoute path="/" component={Home} />
      {/* Subject-based routes */}
      <ProtectedRoute path="/subjects/:subject/grades" component={GradeSelection} />
      <ProtectedRoute path="/subjects/:subject/topics/:grade" component={TopicSelection} />
      <ProtectedRoute path="/subjects/:subject/practice/:grade/:topic" component={PracticeSession} />
      {/* Legacy math-only routes (for backward compatibility) */}
      <ProtectedRoute path="/grades" component={GradeSelection} />
      <ProtectedRoute path="/topics/:grade" component={TopicSelection} />
      <ProtectedRoute path="/practice/:grade/:topic" component={PracticeSession} />
      <Route path="/auth" component={AuthPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
