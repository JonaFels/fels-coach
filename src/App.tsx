import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { CMSProvider } from "@/contexts/CMSContext";
import { ScrollToTop } from "@/components/ScrollToTop";
import { HashBookingTrigger } from "@/components/HashBookingTrigger";
import { Toaster } from "@/components/ui/toaster";




import { useAppTracking } from "@/hooks/useTracking";
// Eager: Startseite (LCP-kritisch) + 404
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Angebote from "./pages/Angebote";
import Familienaufstellung from "./pages/Familienaufstellung";
import FamilienaufstellungOnline from "./pages/FamilienaufstellungOnline";

import Kontakt from "./pages/Kontakt";
import UeberMich from "./pages/UeberMich";
import Datenschutz from "./pages/Datenschutz";
import Impressum from "./pages/Impressum";
import AGB from "./pages/AGB";
import Links from "./pages/Links";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import AdminLogin from "./pages/admin/Login";
import AdminDashboard from "./pages/admin/Dashboard";
import Start from "./pages/Start";
import Appointment from "./pages/Appointment";


import { ProtectedRoute } from "./components/admin/ProtectedRoute";

// Separate component for tracking (needs Router context)
const AppTracking = () => {
  useAppTracking();
  return null;
};

// Routen separat, damit sie beim Vorrendern (scripts/prerender.js) mit
// einem StaticRouter gerendert werden können.
export const AppRoutes = () => (
  <>
        <AppTracking />
        <ScrollToTop />
        <HashBookingTrigger>
          <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/index" element={<Index />} />
              <Route path="/en" element={<Index />} />
              {/* Englische Seiten (Zuordnung in src/lib/i18nRoutes.ts) */}
              <Route path="/en/process-pricing" element={<Angebote />} />
              <Route path="/en/family-constellation-freiburg" element={<Familienaufstellung />} />
              <Route path="/en/online-family-constellation" element={<FamilienaufstellungOnline />} />
              <Route path="/en/about" element={<UeberMich />} />
              <Route path="/en/contact" element={<Kontakt />} />
              <Route path="/en/blog" element={<Blog />} />
              <Route path="/en/blog/:slug" element={<BlogPost />} />
              <Route path="/en/imprint" element={<Impressum />} />
              <Route path="/en/privacy" element={<Datenschutz />} />
              <Route path="/en/terms" element={<AGB />} />
              <Route path="/ablauf-preise" element={<Angebote />} />
              <Route path="/angebote" element={<Navigate to="/ablauf-preise" replace />} />
              <Route path="/systemische-familienaufstellung-freiburg" element={<Familienaufstellung />} />
              <Route path="/systemische-beratung-freiburg" element={<Navigate to="/systemische-familienaufstellung-freiburg" replace />} />
              <Route path="/familienaufstellung-online" element={<FamilienaufstellungOnline />} />
              <Route path="/kontakt" element={<Kontakt />} />
              <Route path="/ueber-mich" element={<UeberMich />} />
              <Route path="/datenschutz" element={<Datenschutz />} />
              <Route path="/impressum" element={<Impressum />} />
              <Route path="/agb" element={<AGB />} />
              <Route path="/links" element={<Links />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="/termine" element={<Start />} />
              <Route path="/appointments" element={<Appointment />} />
              <Route path="/appointment" element={<Navigate to="/appointments" replace />} />
              <Route path="/termin" element={<Navigate to="/termine" replace />} />
              <Route path="/start" element={<Navigate to="/termine" replace />} />
              <Route path="/admin/login" element={<AdminLogin />} />

              <Route
                path="/admin"
                element={
                  <ProtectedRoute>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
          </Routes>
        </HashBookingTrigger>
  </>
);

const App = () => (
  <BrowserRouter>
    <CMSProvider>
      <LanguageProvider>
        <Toaster />
        <AppRoutes />
      </LanguageProvider>
    </CMSProvider>
  </BrowserRouter>
);

export default App;
