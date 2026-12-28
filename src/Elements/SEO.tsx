import { Helmet } from "react-helmet-async";

type SEOProps = {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
};

const SITE_URL =
  "https://companywebsite-brown.vercel.app";

const SEO = ({
  title,
  description,
  path,
  image = "/og-image.png",
  type = "website",
}: SEOProps) => {
  const fullTitle = `${title} | Approach`;
  const canonicalURL = new URL(path, SITE_URL).href;
  const imageURL = new URL(image, SITE_URL).href;

  return (
    <Helmet>
      {/* Basic SEO */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />

      {/* Canonical URL */}
      <link rel="canonical" href={canonicalURL} />

      {/* Open Graph */}
      <meta property="og:site_name" content="Approach" />
      <meta property="og:title" content={fullTitle} />
      <meta
        property="og:description"
        content={description}
      />
      <meta property="og:url" content={canonicalURL} />
      <meta property="og:type" content={type} />
      <meta property="og:image" content={imageURL} />

      {/* Twitter / X */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta
        name="twitter:description"
        content={description}
      />
      <meta name="twitter:image" content={imageURL} />
    </Helmet>
  );
};

export default SEO;