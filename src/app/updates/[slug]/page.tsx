import { getUpdates } from "@/lib/contentParser";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Calendar, User, ArrowLeft, Tag } from "lucide-react";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const allUpdates = getUpdates();
  return allUpdates.map((update) => ({
    slug: update.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const allUpdates = getUpdates();
  const update = allUpdates.find((u) => u.slug === resolvedParams.slug);
  
  if (!update) {
    return {
      title: "Update Not Found",
    };
  }

  return {
    title: `${update.title} | We Do Charity`,
    description: update.excerpt,
    openGraph: {
      title: update.title,
      description: update.excerpt,
      images: update.images ? [{ url: update.images[0] }] : undefined,
    },
  };
}

const MarkdownRenderer = ({ content }: { content: string }) => {
  const blocks = content.trim().split(/\\n\\n+/);
  return (
    <div className="space-y-6 text-gray-700 dark:text-gray-300 leading-relaxed text-lg font-sans">
      {blocks.map((block, idx) => {
        if (block.startsWith('# ')) {
          return <h1 key={idx} className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mt-12 mb-6 tracking-tight">{block.replace('# ', '')}</h1>;
        }
        if (block.startsWith('## ')) {
          return <h2 key={idx} className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mt-10 mb-5">{block.replace('## ', '')}</h2>;
        }
        if (block.startsWith('### ')) {
          return <h3 key={idx} className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">{block.replace('### ', '')}</h3>;
        }
        if (block.startsWith('> ')) {
          return <blockquote key={idx} className="pl-6 border-l-4 border-blue-500 italic text-xl md:text-2xl font-medium my-8 text-gray-600 dark:text-gray-400 py-2">{block.replace('> ', '')}</blockquote>;
        }
        if (block.startsWith('- ')) {
          const items = block.split('\\n').map(line => line.replace('- ', ''));
          return (
            <ul key={idx} className="list-disc list-inside space-y-3 my-6 text-gray-700 dark:text-gray-300">
              {items.map((item, i) => (
                <li key={i} className="pl-2" dangerouslySetInnerHTML={{ __html: item.replace(/\\*\\*(.*?)\\*\\*/g, '<strong class="font-bold text-gray-900 dark:text-white">$1</strong>') }} />
              ))}
            </ul>
          );
        }
        if (block.match(/^\\d+\\. /)) {
          const items = block.split('\\n').map(line => line.replace(/^\\d+\\. /, ''));
          return (
            <ol key={idx} className="list-decimal list-inside space-y-3 my-6 text-gray-700 dark:text-gray-300">
              {items.map((item, i) => (
                <li key={i} className="pl-2" dangerouslySetInnerHTML={{ __html: item.replace(/\\*\\*(.*?)\\*\\*/g, '<strong class="font-bold text-gray-900 dark:text-white">$1</strong>') }} />
              ))}
            </ol>
          );
        }
        return <p key={idx} className="mb-6" dangerouslySetInnerHTML={{ __html: block.replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-gray-900 dark:text-white">$1</strong>') }} />;
      })}
    </div>
  );
};

export default async function UpdatePage({ params }: Props) {
  const resolvedParams = await params;
  const allUpdates = getUpdates();
  const update = allUpdates.find((u) => u.slug === resolvedParams.slug);

  if (!update) {
    notFound();
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Announcements": return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300";
      case "Field Report": return "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300";
      case "Financials": return "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300";
      case "Milestone": return "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300";
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300";
    }
  };

  return (
    <article className="min-h-screen pb-24 font-sans">
      {/* Header section with optional cover image */}
      <header className="relative w-full pt-24 pb-16 overflow-hidden">
        {update.images && update.images.length > 0 ? (
          <>
            <div className="absolute inset-0 z-0">
              <Image 
                src={update.images[0]} 
                alt={update.title}
                fill
                className="object-cover opacity-20 dark:opacity-10"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white dark:to-black" />
            </div>
          </>
        ) : (
          <div className="absolute inset-0 z-0 bg-gradient-to-b from-blue-50 to-white dark:from-zinc-900 dark:to-black" />
        )}
        
        <div className="container mx-auto px-4 relative z-10 max-w-4xl">
          <Link href="/updates" className="inline-flex items-center text-sm font-bold text-blue-600 dark:text-blue-400 hover:underline mb-8 transition-colors group">
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to Updates
          </Link>
          
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <span className={`text-sm font-bold px-4 py-1.5 rounded-full ${getCategoryColor(update.category)}`}>
              {update.category}
            </span>
            <div className="flex items-center text-gray-600 dark:text-gray-400 font-medium text-sm">
              <Calendar className="w-4 h-4 mr-2" />
              {new Date(update.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
            </div>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-gray-900 dark:text-white tracking-tight leading-tight mb-8">
            {update.title}
          </h1>

          <div className="flex items-center">
            <div className="w-12 h-12 bg-gray-200 dark:bg-zinc-800 rounded-full flex items-center justify-center mr-4 shadow-inner">
              <User className="w-6 h-6 text-gray-500 dark:text-gray-400" />
            </div>
            <div>
              <p className="text-gray-900 dark:text-white font-bold">{update.author}</p>
              <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">Author</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 max-w-4xl relative z-10">
        <div className="bg-white dark:bg-zinc-900/50 backdrop-blur-xl border border-gray-100 dark:border-zinc-800 rounded-[2rem] p-8 md:p-12 shadow-2xl -mt-8">
          <MarkdownRenderer content={update.content} />
          
          {/* Tags */}
          {update.tags && update.tags.length > 0 && (
            <div className="mt-12 pt-8 border-t border-gray-100 dark:border-zinc-800 flex flex-wrap items-center gap-3">
              <Tag className="w-5 h-5 text-gray-400 mr-2" />
              {update.tags?.map((tag: string) => (
                <span key={tag} className="bg-gray-100 dark:bg-zinc-800 text-gray-700 dark:text-gray-300 text-sm font-bold px-4 py-2 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </main>
    </article>
  );
}
