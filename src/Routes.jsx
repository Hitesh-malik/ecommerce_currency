import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import Home from './pages/home';
import XYCoinEcosystemCenter from './pages/xy-coin-ecosystem-center';
import CommunityContentHub from './pages/community-content-hub';
import CreatorStudioDashboard from './pages/creator-studio-dashboard';
import IntegratedShopExperience from './pages/integrated-shop-experience';
import SocialAccountCenter from './pages/social-account-center';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<Home />} />
        <Route path="/xy-coin-ecosystem-center" element={<XYCoinEcosystemCenter />} />
        <Route path="/community-content-hub" element={<CommunityContentHub />} />
        <Route path="/creator-studio-dashboard" element={<CreatorStudioDashboard />} />
        <Route path="/integrated-shop-experience" element={<IntegratedShopExperience />} />
        <Route path="/social-account-center" element={<SocialAccountCenter />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;