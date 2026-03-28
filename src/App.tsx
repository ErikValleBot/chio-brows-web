/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Navbar, Footer } from "./components/Layout";
import LandingPage from "./pages/LandingPage";
import ShopPage from "./pages/ShopPage";
import CourseCatalog from "./pages/CourseCatalog";
import CourseDetailPage from "./pages/CourseDetailPage";
import StudentPanel from "./pages/StudentPanel";
import { motion, AnimatePresence } from "motion/react";

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-background selection:bg-secondary/30 selection:text-secondary">
        <Navbar />
        <main className="flex-grow">
          <AnimatePresence mode="wait">
            <Routes>
              <Route
                path="/"
                element={
                  <PageWrapper>
                    <LandingPage />
                  </PageWrapper>
                }
              />
              <Route
                path="/shop"
                element={
                  <PageWrapper>
                    <ShopPage />
                  </PageWrapper>
                }
              />
              <Route
                path="/courses"
                element={
                  <PageWrapper>
                    <CourseCatalog />
                  </PageWrapper>
                }
              />
              <Route
                path="/courses/:id"
                element={
                  <PageWrapper>
                    <CourseDetailPage />
                  </PageWrapper>
                }
              />
              <Route
                path="/student-panel"
                element={
                  <PageWrapper>
                    <StudentPanel />
                  </PageWrapper>
                }
              />
            </Routes>
          </AnimatePresence>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
