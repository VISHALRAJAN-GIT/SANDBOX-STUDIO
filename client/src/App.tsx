import { lazy, Suspense, useEffect } from "react";
import { Route, Switch, useLocation } from "wouter";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { ScrollToTop } from "@/components/site";
import NotFound from "@/pages/NotFound";

const HomePage = lazy(() => import("./pages/pages").then((m) => ({ default: m.HomePage })));
const ServicePage = lazy(() => import("./pages/pages").then((m) => ({ default: m.ServicePage })));
const WorkPage = lazy(() => import("./pages/pages").then((m) => ({ default: m.WorkPage })));
const ContactPage = lazy(() => import("./pages/pages").then((m) => ({ default: m.ContactPage })));
const LegalPage = lazy(() => import("./pages/pages").then((m) => ({ default: m.LegalPage })));
const JournalPage = lazy(() => import("./pages/journal").then((m) => ({ default: m.JournalPage })));
const ArticlePage = lazy(() => import("./pages/journal").then((m) => ({ default: m.ArticlePage })));
const EstimatorPage = lazy(() => import("./pages/forms").then((m) => ({ default: m.EstimatorPage })));
const AuditsPage = lazy(() => import("./pages/forms").then((m) => ({ default: m.AuditsPage })));

function PageFallback() {
  return (
    <div className="grid min-h-screen place-items-center bg-[#050505]">
      <div className="flex flex-col items-center gap-4">
        <span className="block h-4 w-4 rotate-45 rounded-[3px] border-2 border-white/70 animate-pulse" />
        <p className="text-xs uppercase tracking-[0.3em] text-white/40">Sandbox Web Studio</p>
      </div>
    </div>
  );
}

function TitleManager() {
  const [loc] = useLocation();
  useEffect(() => {
    const base = "Sandbox Web Studio — Custom Websites, eCommerce & Automation in Chennai";
    if (loc === "/") document.title = base;
    else if (loc === "/estimator") document.title = "Project Cost Estimator — Sandbox Web Studio";
    else if (loc === "/audits") document.title = "Free SEO & Automation Audits — Sandbox Web Studio";
    else if (loc === "/contact") document.title = "Start a Project — Sandbox Web Studio, Chennai";
    else if (loc === "/journal") document.title = "Journal — Notes from the Studio | Sandbox Web Studio";
  }, [loc]);
  return null;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/services/:slug" component={ServicePage} />
      <Route path="/work/:slug" component={WorkPage} />
      <Route path="/journal" component={JournalPage} />
      <Route path="/journal/:slug" component={ArticlePage} />
      <Route path="/estimator" component={EstimatorPage} />
      <Route path="/audits" component={AuditsPage} />
      <Route path="/contact" component={ContactPage} />
      <Route path="/privacy">{() => <LegalPage kind="privacy" />}</Route>
      <Route path="/terms">{() => <LegalPage kind="terms" />}</Route>
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <Toaster theme="dark" />
          <TitleManager />
          <ScrollToTop />
          <Suspense fallback={<PageFallback />}>
            <Router />
          </Suspense>
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
