import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { BlogPost } from '../../data/blogPosts';
import { getAllPosts, getPostBySlug } from '../../data/blogPosts';

function formatDate(iso?: string) {
	if (!iso) return '';
	const d = new Date(iso);
	return d.toLocaleDateString(undefined, {
		year: 'numeric',
		month: 'short',
		day: 'numeric',
	});
}

export async function generateStaticParams() {
	const posts = getAllPosts();
	return posts.map((p) => ({ slug: p.slug }));
}

interface Props {
	// params may be a Promise that resolves to { slug }
	params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
	// Await the params promise and extract slug
	const { slug } = await params;

	// Use the helper to fetch the post by slug
	const post = getPostBySlug(slug);

	// Return a minimal metadata object if not found
	if (!post) {
		return { title: 'Post Not Found' };
	}

	// Build a short description, fallback to excerpt or trimmed content (single-line)
	const description =
		post.excerpt || (post.content ? post.content.replace(/\s+/g, ' ').trim().slice(0, 160) : '');

	// Build Open Graph image information if available
	const openGraphImages = post.featuredImage ? [{ url: post.featuredImage }] : undefined;

	return {
		title: post.title,
		description,
		openGraph: {
			title: post.title,
			description,
			images: openGraphImages,
		},
		twitter: {
			card: 'summary_large_image',
			title: post.title,
			description,
			images: post.featuredImage ? [post.featuredImage] : undefined,
		},
	};
}

export default async function BlogPostPage({ params }: Props) {
	const { slug } = await params;
	const post = getPostBySlug(slug) as BlogPost | undefined;

	if (!post) {
		// Next.js app router helper to render the 404 page
		notFound();
	}

	return (
		<article className="max-w-3xl mx-auto p-6">
			<div className="relative w-full h-64 sm:h-80 mb-6 bg-slate-800 rounded-lg overflow-hidden">
				<Image
					src={post.featuredImage || '/placeholder.jpg'}
					alt={post.title}
					fill
					className="object-cover"
				/>
			</div>

			<h1 className="text-3xl font-bold mb-2">{post.title}</h1>
			<div className="text-sm text-slate-400 mb-6">{formatDate(post.createdAt)}</div>

			<pre className="prose prose-invert">
				{post.content.split('\n\n').map((block, i) => (
					<p key={i}>{block}</p>
				))}
			</pre>

			<div className="mt-8">
				<Link href="/blog" className="text-sm text-sky-400 hover:underline">
					← Back to all posts
				</Link>
			</div>
		</article>
	);
}