import { lazy, Suspense } from "react";
import { Routes, Route, Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import Layout from "./components/Layout";
import ErrorBoundary from "./components/ErrorBoundary";

const Home = lazy(() => import("./components/Home"));
const SortingVisualizer = lazy(() => import("./components/sorting/SortingVisualizer"));
const SearchVisualizer = lazy(() => import("./components/searching/SearchVisualizer"));
const GraphVisualizer = lazy(() => import("./components/graph/GraphVisualizer"));
const DPVisualizer = lazy(() => import("./components/dp/DPVisualizer"));
const GreedyVisualizer = lazy(() => import("./components/greedy/GreedyVisualizer"));
const BacktrackingVisualizer = lazy(() => import("./components/backtracking/BacktrackingVisualizer"));
const TreeVisualizer = lazy(() => import("./components/tree/TreeVisualizer"));
const MathVisualizer = lazy(() => import("./components/mathematical/MathVisualizer"));
const RaceMode = lazy(() => import("./components/race/RaceMode"));
const Faq = lazy(() => import("./components/FAQ"));

const App = () => {
  // Enhanced structured data for SEO
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Code Vision",
    description:
      "Interactive platform to visualize and understand algorithms through animations and step-by-step explanations",
    applicationCategory: "EducationalApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    author: {
      "@type": "Person",
      name: "Manasvi Bharti",
    },
    keywords:
      "algorithms, data structures, visualization, sorting, searching, graphs, dynamic programming, educational tool",
    url: "https://code-vision-five.vercel.app/",
    softwareVersion: "1.0.0",
  };

  return (
    <div className="flex flex-col w-screen">
      <Helmet>
        {/* Basic Meta Tags */}
        <title>
          Code Vision - Interactive Algorithm Visualization Platform
        </title>
        <meta
          name="description"
          content="Visualize and learn algorithms through interactive animations. Compare algorithm performance in real-time with our unique Race Mode."
        />
        <meta
          name="keywords"
          content="algorithm visualization, sorting algorithms, searching algorithms, data structures, computer science, educational tool"
        />

        {/* Open Graph Meta Tags */}
        <meta
          property="og:title"
          content="Code Vision - Interactive Visualization"
        />
        <meta
          property="og:description"
          content="Learn algorithms through interactive visualizations and real-time comparisons."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content="https://code-vision-five.vercel.app/"
        />
        <meta property="og:image" content="/logo.png" />

        {/* Twitter Card Meta Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Code Vision" />
        <meta
          name="twitter:description"
          content="Interactive algorithm visualization platform for educational purposes."
        />
        <meta name="twitter:image" content="/logo.png" />

        {/* Canonical URL */}
        <link
          rel="canonical"
          href="https://code-vision-five.vercel.app/"
        />

        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>
      <ErrorBoundary>
        <Suspense
          fallback={
            <div className="flex items-center justify-center min-h-[70vh] text-sky-400">
              Loading visualizer...
            </div>
          }
        >
          <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="sorting/:algorithm" element={<SortingVisualizer />} />
            <Route path="searching/:algorithm" element={<SearchVisualizer />} />
            <Route path="graph/:algorithm" element={<GraphVisualizer />} />
            <Route
              path="dynamic-programming/:algorithm"
              element={<DPVisualizer />}
            />
            <Route
              path="greedy-algorithm/:algorithm"
              element={<GreedyVisualizer />}
            />
            <Route
              path="backtracking/:algorithm"
              element={<BacktrackingVisualizer />}
            />
            <Route
              path="tree-algorithms/:algorithm"
              element={<TreeVisualizer />}
            />
            <Route
              path="mathematical-algorithms/:algorithm"
              element={<MathVisualizer />}
            />
            <Route path="race-mode" element={<RaceMode />} />
            <Route path="faq" element={<Faq />} />
            <Route
              path="*"
              element={
                <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center text-white bg-slate-900">
                  <h2 className="text-4xl font-bold text-sky-400 mb-3">404</h2>
                  <p className="text-gray-300 mb-6">
                    The page you&apos;re looking for doesn&apos;t exist.
                  </p>
                  <Link
                    to="/"
                    className="px-5 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-medium transition-colors"
                  >
                    Back to Home
                  </Link>
                </div>
              }
            />
          </Route>
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </div>
  );
};

export default App;
