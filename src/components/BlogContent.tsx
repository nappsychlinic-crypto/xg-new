"use client";

import React, { useRef, useEffect } from "react";

interface BlogContentProps {
    content: string;
    className?: string;
}

const BlogContent: React.FC<BlogContentProps> = ({ content, className }) => {
    const rootRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (rootRef.current) {
            // Get or create Shadow DOM
            let shadow = rootRef.current.shadowRoot;
            if (!shadow) {
                shadow = rootRef.current.attachShadow({ mode: "open" });
            }

            // Clear existing content in the shadow root
            shadow.innerHTML = "";

            // Create a wrapper div
            const wrapper = document.createElement("div");
            wrapper.className = "blog-content-inner";
            wrapper.innerHTML = content;

            // Add basic styles to the shadow DOM
            const style = document.createElement("style");
            style.textContent = `
                .blog-content-inner {
                    font-family: inherit;
                    line-height: 1.8;
                    color: inherit;
                    font-size: 1rem;
                }
                .blog-content-inner p {
                    margin-bottom: 1.5rem;
                }
                .blog-content-inner h1, .blog-content-inner h2, .blog-content-inner h3 {
                    margin-top: 2rem;
                    margin-bottom: 1rem;
                    font-weight: 700;
                    line-height: 1.3;
                }
                .blog-content-inner img {
                    max-width: 100%;
                    height: auto;
                    border-radius: 0.75rem;
                    margin: 2rem 0;
                }
                .blog-content-inner ul, .blog-content-inner ol {
                    margin-bottom: 1.5rem;
                    padding-left: 1.5rem;
                }
                .blog-content-inner li {
                    margin-bottom: 0.5rem;
                }
                .blog-content-inner a {
                    color: #3b82f6;
                    text-decoration: underline;
                }
                .blog-content-inner blockquote {
                    border-left: 4px solid #3b82f6;
                    padding-left: 1.5rem;
                    margin: 2rem 0;
                    font-style: italic;
                    color: #64748b;
                }
            `;

            shadow.appendChild(style);
            shadow.appendChild(wrapper);
        }
    }, [content]);

    return <div ref={rootRef} className={className} />;
};

export default BlogContent;
