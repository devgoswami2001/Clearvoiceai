import { FastForward, CheckCircle, Download, Wifi, Bot, Car, ToyBrick, type LucideIcon } from "lucide-react";
import React from "react";

export const siteConfig = {
    name: "ClearVoiceAI",
    tagline: "Turn Your Text Into Natural Human-Like Speech — Instantly & FREE",
    url: "https://clearvoiceai.com", // Replace with your actual domain
    navLinks: [
        { href: "/", label: "Home" },
        { href: "/tool", label: "Tool" },
        { href: "/about", label: "About" },
        { href: "/blog", label: "Blog" },
        { href: "/contact", label: "Contact" },
    ],
    benefits: [
        {
            icon: React.createElement(Car),
            title: "Hyper-Speed Generation",
            description: "Our AI engine converts text to speech in milliseconds, not minutes.",
        },
        {
            icon: React.createElement(Bot),
            title: "Pixar-Quality AI Voices",
            description: "Access premium, natural-sounding voices that rival human speech.",
        },
        {
            icon: React.createElement(ToyBrick),
            title: "Free. For Everyone. Forever.",
            description: "Unlock all premium features without hidden fees. Supported by our community.",
        },
        {
            icon: React.createElement(Download),
            title: "Download Anytime",
            description: "Download your generated audio as an MP3 file to use in any project, anytime.",
        },
    ],
    testimonials: [
        {
            name: "Sarah L.",
            title: "3D Animator @ Pixar",
            quote: "ClearVoiceAI has been a game-changer for my workflow. The voices are incredibly natural and it saves me so much time on temp tracks. The fact that it's free is just mind-blowing!",
            image: "https://picsum.photos/seed/201/100/100",
        },
        {
            name: "Mike P.",
            title: "Sci-Fi Podcaster",
            quote: "I use ClearVoiceAI for my podcast intros and character dialogues. The quality is top-notch and the interface is so simple. It's an indispensable tool for any audio creator.",
            image: "https://picsum.photos/seed/202/100/100",
        },
        {
            name: "Dr. Evelyn Reed",
            title: "AI Ethics Researcher",
            quote: "This tool is fantastic for creating accessible research presentations. The clear, natural voices help with comprehension, and the ease of use is a huge plus for rapid prototyping.",
            image: "https://picsum.photos/seed/203/100/100",
        },
    ],
    contact: {
        email: "support@clearvoiceai.com",
        twitter: "https://twitter.com/your-username", // Replace with your actual twitter
    },
    blog: {
        posts: [
            {
                title: "Best Free Text to Speech Tools 2025",
                slug: "best-free-text-to-speech-tools-2025",
                description: "A comprehensive review of the top free TTS tools available in 2025, and why ClearVoiceAI stands out from the crowd.",
                image: "https://picsum.photos/seed/101/800/600",
                imageHint: "technology abstract",
                category: "Reviews",
                author: "Jane Doe",
                date: "July 15, 2024",
                content: "This is a placeholder for the full blog post content. In a real application, this would be fetched from a CMS and rendered as markdown.",
            },
            {
                title: "How AI is Changing Voice Technology",
                slug: "how-ai-is-changing-voice-technology",
                description: "Dive deep into the advancements in artificial intelligence that are revolutionizing the world of synthetic voices.",
                image: "https://picsum.photos/seed/102/800/600",
                imageHint: "ai technology",
                category: "Technology",
                author: "John Smith",
                date: "July 10, 2024",
                content: "This is a placeholder for the full blog post content. In a real application, this would be fetched from a CMS and rendered as markdown.",
            },
            {
                title: "Benefits of Using AI Voices for Content Creators",
                slug: "benefits-of-using-ai-voices-for-content-creators",
                description: "Discover how leveraging AI voices can save you time, reduce costs, and enhance the quality of your content.",
                image: "https://picsum.photos/seed/103/800/600",
                imageHint: "content creator",
                category: "Guides",
                author: "Alex Johnson",
                date: "July 5, 2024",
                content: "This is a placeholder for the full blog post content. In a real application, this would be fetched from a CMS and rendered as markdown.",
            },
        ],
    },
};
