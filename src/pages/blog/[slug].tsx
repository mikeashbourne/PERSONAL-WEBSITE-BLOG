import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { Post } from '../../types/post';

const BlogPost = () => {
    const router = useRouter();
    const { slug } = router.query;
    const [post, setPost] = useState<Post | null>(null);

    useEffect(() => {
        if (slug) {
            fetch(`/posts/${slug}.json`)
                .then((response) => response.json())
                .then((data) => setPost(data))
                .catch((error) => console.error('Error fetching post:', error));
        }
    }, [slug]);

    if (!post) {
        return <div>Loading...</div>;
    }

    return (
        <div>
            <Header />
            <article>
                <h1>{post.title}</h1>
                <time>{new Date(post.date).toLocaleDateString()}</time>
                <div dangerouslySetInnerHTML={{ __html: post.content }} />
            </article>
            <Footer />
        </div>
    );
};

export default BlogPost;