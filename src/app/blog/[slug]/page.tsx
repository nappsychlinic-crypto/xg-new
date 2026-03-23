import { Metadata } from "next";
import contentService from "@/services/contentService";
import BlogDetailClient from "@/components/BlogDetailClient";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

interface Props {
    params: { slug: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const post = await contentService.fetchBySlug(slug);
    
    if (!post) {
        return {
            title: "Post Not Found | Xaregrowth",
        };
    }

    return {
        title: `${post.title} | Xaregrowth Insights`,
        description: post.excerpt || `Read about ${post.title} in ${post.category}`,
        openGraph: {
            title: post.title,
            description: post.excerpt,
            type: "article",
            url: `https://xaregrowth.com/blog/${post.slug}`,
        },
    };
}

export default async function BlogDetailPage({ params }: Props) {
    const { slug } = await params;
    const post = await contentService.fetchBySlug(slug);

    if (!post) {
        return (
            <Section className="py-32 text-center text-foreground mt-20">
                <div className="max-w-md mx-auto">
                    <h2 className="text-3xl font-bold mb-4">Post Not Found</h2>
                    <p className="text-muted-foreground mb-8">
                        The article you're looking for doesn't exist or has been moved.
                    </p>
                    <Link href="/knowledge-centre" passHref>
                        <Button variant="outline" className="rounded-xl">
                            <ChevronLeft className="mr-2 h-4 w-4" />
                            Back to Knowledge Centre
                        </Button>
                    </Link>
                </div>
            </Section>
        );
    }

    return <BlogDetailClient post={post} />;
}
