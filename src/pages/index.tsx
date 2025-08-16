import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import PostPreview from '../components/PostPreview';
import { Post } from '../types/post';
import examplePost from '../posts/example-post.md';

const HomePage: React.FC = () => {
    const posts: Post[] = [
        {
            title: 'Example Post',
            slug: 'example-post',
            content: examplePost,
            date: '2023-10-01',
        },
        // Add more posts here
    ];

    return (
        <div>
            <Header />
            <main>
                <h1>Welcome to My Blog</h1>
                <section>
                    {posts.map((post) => (
                        <PostPreview key={post.slug} post={post} />
                    ))}
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default HomePage;