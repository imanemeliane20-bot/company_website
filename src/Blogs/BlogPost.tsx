
import { useEffect, useRef, useState } from "react";
import {
  Link,
  Navigate,
  useParams,
} from "react-router-dom";

import {
  ArrowUpRight,
  Eye,
  Link as LinkIcon,
  Send,
  Check
} from "lucide-react";


import { FaFacebookF, FaLinkedin } from "react-icons/fa";
import MoreButton from "../Elements/MoreButton";
import ShareModel from "../Elements/ShareModel";
import { blogPosts } from "../Data/blogPosts";
import SEO from "../Elements/SEO";

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();

  const article = blogPosts.find((post) => post.slug === slug);


  const [sharePost, setSharePost] = useState<
    typeof blogPosts[number] | null
  >(null);

 
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  // Keep track of preview URLs to release browser memory.
  const objectUrls = useRef<Set<string>>(new Set());

  useEffect(() => {
    return () => {
      objectUrls.current.forEach((url) => URL.revokeObjectURL(url));
      objectUrls.current.clear();
    };
  }, []);

  if (!article) {
    return <Navigate to="/blogs" replace />;
  }

  const relatedArticles = blogPosts
    .filter(
      (post) =>
        post.id !== article.id &&
        post.category === article.category
    )
    .slice(0, 3);

  const shareUrl =
    typeof window !== "undefined" ? window.location.href : "";

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };
  return (
    <section className="min-h-screen bg-white text-dark">
      <SEO
  title={article.title}
  description={article.description}
  path={`/blogs/${article.slug}`}
  image={article.image}
  type="article"
/>
      <div className="max-w-240 mx-auto px-5 md:px-8 py-10 md:py-16">

        {/* Article container */}
        <article className="border border-dark p-5 sm:p-8 md:p-10">

          {/* Article metadata */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-3 font-Kalam text-xs text-dark/70">
              <span>{article.date}</span>
              <span>·</span>
              <span>{article.readTime}</span>
              <span>·</span>
              <span className="text-accent">{article.category}</span>
            </div>

            {/* More options */}
            <div className="relative">
              <MoreButton
                onClick={() => {
                  setIsMenuOpen((current) => !current);
                }}
              />

              {isMenuOpen && (
                <div className="absolute right-0 top-full mt-2 z-50 w-48 bg-text border border-dark/20 shadow-xl p-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSharePost(article);
                      setIsMenuOpen(false);
                      setCopied(false);
                    }}
                    className="flex items-center gap-3 w-full text-left font-Kalam text-sm hover:text-dark/80 cursor-pointer"
                  >
                    <Send size={17} />
                    Share Post
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Article title */}
          <h1 className="font-Kalam text-accent text-3xl lg:text-4xl font-bold leading-tight mb-7">
            {article.title}
          </h1>

          {/* Introduction */}
          <p className="font-Kalam text-dark/90 text-sm md:text-base leading-8 mb-8">
            {article.description}
          </p>

          {/* Article sections */}
          <div className="space-y-8">
            {article.sections.map((section, index) => (
              <section key={`${article.id}-${index}`}>

                <h2 className="font-Kalam text-accent text-xl md:text-2xl font-bold mb-4">
                  {section.heading}
                </h2>

                <div className="space-y-4">
                  {section.paragraphs.map((paragraph, paragraphIndex) => (
                    <p
                      key={paragraphIndex}
                      className="font-Kalam text-dark/85 text-sm leading-7"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                {/* Bullet list */}
                {section.bullets && (
                  <ul className="list-disc pl-6 mt-5 space-y-3">
                    {section.bullets.map((bullet, bulletIndex) => (
                      <li
                        key={bulletIndex}
                        className="font-Kalam text-dark/85 text-sm leading-7 pl-1"
                      >
                        {bullet}
                      </li>
                    ))}
                  </ul>
                )}

                {/* Article image */}
                {section.image && (
                  <figure className="my-8 mx-10">
                    <img
                      src={section.image}
                      alt={section.imageCaption || section.heading}
                      loading="lazy"
                      className="w-full max-h-110"
                    />

                    {section.imageCaption && (
                      <figcaption className="font-Kalam text-dark/50 text-xs text-center mt-3">
                        {section.imageCaption}
                      </figcaption>
                    )}
                  </figure>
                )}

              </section>
            ))}
          </div>

          {/* Article footer */}
          <div className="mt-12 pt-6 border-t border-dark/20">

            {/* Social sharing */}
            <div className="flex items-center gap-6 mb-6">
              <a
                href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer text-dark flex items-center justify-center text-xl"
                aria-label="Share on X"
              >
                𝕏
              </a>

              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noreferrer"
                className="font-Kalam text-sm transition-colors"
              >
                <FaFacebookF className="text-[#4267B2]" />
              </a>

              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noreferrer"
                className="font-Kalam text-sm"
              >
                <FaLinkedin size={19} className="text-[#0077B5] bg-white" />
              </a>

              <button
                type="button"
                onClick={copyLink}
                aria-label="Copy article link"
                className="flex items-center gap-2 cursor-pointer font-Kalam text-sm text-[#4267B2]"
              >
                {copied ? <Check /> : <LinkIcon size={17} />}
              </button>
            </div>

            {/* Article statistics */}
            <div className="flex flex-wrap items-center gap-6 border-t border-dark/20 pt-5">

              <div className="flex items-center gap-2 text-dark/60">
                <Eye size={19} strokeWidth={1.6} />
                <span className="font-Kalam text-sm">
                  {article.views} views
                </span>
              </div>
            </div>
          </div>
        </article>

        {/* Related articles */}
        {relatedArticles.length > 0 && (
          <section className="mt-16">

            <div className="mb-8">
              <p className="font-Kalam text-accent text-lg">
                Keep exploring
              </p>

              <h2 className="font-Kalam text-dark text-3xl font-bold">
                Related Articles
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedArticles.map((post) => (
                <Link
                  key={post.id}
                  to={`/blog/${post.slug}`}
                  className="group border border-dark/30 hover:border-accent transition-colors"
                >
                  <div className="aspect-4/3 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>

                  <div className="p-4">
                    <p className="font-Kalam text-accent text-xs mb-2">
                      {post.category}
                    </p>

                    <h3 className="font-Kalam text-dark text-lg leading-relaxed">
                      {post.title}
                    </h3>

                    <span className="flex items-center gap-2 text-accent font-Kalam text-sm mt-4">
                      Read article
                      <ArrowUpRight size={16} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Share modal */}
      {sharePost && (
        <ShareModel
          sharePost={sharePost}
          setSharePost={setSharePost}
          copied={copied}
          setCopied={setCopied}
        />
      )}

    </section>
  );
}
