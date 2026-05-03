import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { PageShell } from "../components/layout/PageShell.jsx";
import { HomePage } from "../pages/HomePage.jsx";
import { LongVideoPage } from "../pages/LongVideoPage.jsx";
import { ShortsPage } from "../pages/ShortsPage.jsx";

export function AppRouter() {
  return (
    <BrowserRouter>
      <PageShell>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/long-video" element={<LongVideoPage />} />
          <Route path="/shorts-video" element={<ShortsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </PageShell>
    </BrowserRouter>
  );
}

