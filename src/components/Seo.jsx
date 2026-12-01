import { useLocation } from "react-router-dom";

const Seo = ({ title, description, keywords, image }) => {
  const location = useLocation();
  const baseUrl = "https://code-vision-five.vercel.app";
  const url = `${baseUrl}${location.pathname}`;

  const defaultTitle = "Code Vision - Interactive Algorithm Visualization";
  const defaultDescription =
    "Visualize and learn algorithms through interactive animations. Compare algorithm performance in real-time with our unique Race Mode.";
  const defaultKeywords =
    "algorithms, data structures, visualization, sorting, searching, graphs, educational tool";
  const defaultImage = "/logo.png";

  const pageTitle = title ? `${title} | Code Vision` : defaultTitle;
  const pageDescription = description || defaultDescription;
  const pageKeywords = keywords || defaultKeywords;
  const pageImage = `${baseUrl}${image || defaultImage}`;

  return (
    <>
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <meta name="keywords" content={pageKeywords} />

      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:image" content={pageImage} />

      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={url} />
      <meta property="twitter:title" content={pageTitle} />
      <meta property="twitter:description" content={pageDescription} />
      <meta property="twitter:image" content={pageImage} />

      <link rel="canonical" href={url} />
    </>
  );
};

export default Seo;
