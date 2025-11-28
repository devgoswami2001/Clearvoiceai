import { type Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { siteConfig } from '@/lib/constants';

type BlogPostPageProps = {
  params: {
    slug: string;
  };
};

// Generate static pages for each blog post
export async function generateStaticParams() {
  return siteConfig.blog.posts.map((post) => ({
    slug: post.slug,
  }));
}

// Generate metadata for each blog post
export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const post = siteConfig.blog.posts.find((p) => p.slug === params.slug);

  if (!post) {
    return {};
  }

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      url: `${siteConfig.url}/blog/${post.slug}`,
      images: [
        {
          url: post.image,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      images: [post.image],
    },
  };
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = siteConfig.blog.posts.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="container mx-auto max-w-4xl py-12 px-4 md:py-24 md:px-6">
      <header className="mb-12 text-center">
        <p className="text-primary font-semibold mb-2">{post.category}</p>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter">
          {post.title}
        </h1>
        <p className="mt-4 text-muted-foreground text-lg">
          Published on {post.date} by {post.author}
        </p>
      </header>
      
      <div className="relative w-full aspect-video rounded-xl overflow-hidden mb-12 glowing-border">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover"
          priority
          data-ai-hint={post.imageHint}
        />
      </div>

      <div className="prose prose-invert prose-lg max-w-none mx-auto
        prose-headings:font-bold prose-headings:tracking-tighter prose-headings:text-foreground
        prose-h2:text-3xl prose-h3:text-2xl
        prose-p:text-muted-foreground prose-a:text-primary prose-a:no-underline hover:prose-a:underline
        prose-strong:text-foreground prose-blockquote:border-l-primary prose-blockquote:text-muted-foreground">
        <p>{post.content}</p>
        
        <h2>Sub-heading for The Future of Voice</h2>
        <p>This is placeholder content for the blog post. In a real application, this would be rich markdown or HTML content. We are exploring the nuances of how artificial intelligence is reshaping the landscape of digital audio. From hyper-realistic voice generation to real-time translation, the possibilities are expanding at an exponential rate.</p>
        
        <blockquote>"The fusion of AI and voice technology is not just an innovation; it's a revolution in human-computer interaction."</blockquote>

        <h3>Key Developments in AI Voice Tech</h3>
        <p>Several key areas are seeing rapid advancement:</p>
        <ul>
            <li><strong>Voice Cloning:</strong> Creating a digital replica of a human voice from just a few seconds of audio.</li>
            <li><strong>Emotional Synthesis:</strong> AI models that can imbue generated speech with nuanced emotions like joy, sadness, and excitement.</li>
            <li><strong>Real-time Translation:</strong> Services that can translate and speak in a different language while preserving the original speaker's vocal characteristics.</li>
        </ul>
        <p>As we move towards 2025 and beyond, these technologies will become more integrated into our daily lives, from our smart home devices to the way we consume content online. ClearVoiceAI is committed to being at the forefront of this exciting field, making advanced tools accessible to everyone.</p>
      </div>
    </article>
  );
}
