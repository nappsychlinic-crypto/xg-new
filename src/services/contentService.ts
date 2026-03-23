import { apiClient, API_ENDPOINTS } from '@/config/api';

export interface Post {
    id: string | number;
    title: string;
    excerpt: string;
    content: string;
    date: string;
    category: string;
    contentType: 'TEXT' | 'VIDEO' | 'AUDIO';
    slug: string;
    isPaidContent: boolean;
    articleTypes: string[];
    dateCreatedLocal: string;
    seoText?: string;
    gradient?: string; // Optional for UI mapping
}

const contentService = {
    async list(): Promise<Post[]> {
        try {
            const response = await apiClient.get(API_ENDPOINTS.CONTENT);
            const data = response.data;

            // Map the API data structure to our Post interface
            // Sort by recent first (dateCreatedLocal)
            return (data as any[])
                .map(item => this.mapPost(item))
                .sort((a, b) => new Date(b.dateCreatedLocal).getTime() - new Date(a.dateCreatedLocal).getTime());
        } catch (error) {
            console.error('Error fetching content:', error);
            return [];
        }
    },

    async fetchBySlug(slug: string): Promise<Post | null> {
        try {
            // Legacy endpoint for fetching by slug is /api/content/slug/{slug}
            // The response is wrapped: { data: Post, message: string, ... }
            const response = await apiClient.get(`${API_ENDPOINTS.CONTENT}slug/${slug}`);
            return this.mapPost(response.data.data);
        } catch (error) {
            console.error(`Error fetching post by slug ${slug}:`, error);
            return null;
        }
    },

    mapPost(item: any): Post {
        return {
            id: item.uniqueId,
            title: item.title || 'Untitled',
            excerpt: item.seoText || (item.content && item.content.substring(0, 150)) || 'No description available.',
            content: item.content || '',
            date: new Date(item.dateCreatedLocal || Date.now()).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            }),
            category: item.category || 'GENERAL',
            contentType: item.contentType || 'TEXT',
            slug: item.slug,
            isPaidContent: !!item.isPaidContent,
            articleTypes: item.articleTypes || [],
            dateCreatedLocal: item.dateCreatedLocal || new Date().toISOString(),
            seoText: item.seoText
        };
    },

    getRecentPosts(allPosts: Post[], articleCount: number = 3, audioCount: number = 3, videoCount: number = 3): Post[] {
        // Filter by type and sort by date descending
        const articles = allPosts
            .filter(p => p.contentType === 'TEXT')
            .sort((a, b) => new Date(b.dateCreatedLocal).getTime() - new Date(a.dateCreatedLocal).getTime())
            .slice(0, articleCount);

        const audio = allPosts
            .filter(p => p.contentType === 'AUDIO')
            .sort((a, b) => new Date(b.dateCreatedLocal).getTime() - new Date(a.dateCreatedLocal).getTime())
            .slice(0, audioCount);

        const video = allPosts
            .filter(p => p.contentType === 'VIDEO')
            .sort((a, b) => new Date(b.dateCreatedLocal).getTime() - new Date(a.dateCreatedLocal).getTime())
            .slice(0, videoCount);

        // Define gradients for consistent feel
        const gradients = [
            "from-blue-500/10 to-cyan-500/10",
            "from-purple-500/10 to-pink-500/10",
            "from-orange-500/10 to-red-500/10",
            "from-green-500/10 to-emerald-500/10",
            "from-indigo-500/10 to-blue-500/10",
            "from-teal-500/10 to-cyan-500/10",
            "from-pink-500/10 to-rose-500/10",
            "from-amber-500/10 to-yellow-500/10",
            "from-lime-500/10 to-green-500/10",
        ];

        return [...articles, ...audio, ...video].map((post, index) => ({
            ...post,
            gradient: gradients[index % gradients.length]
        }));
    }
};

export default contentService;
