import React from 'react';

interface PostPreviewProps {
    title: string;
    excerpt: string;
    slug: string;
}

const PostPreview: React.FC<PostPreviewProps> = ({ title, excerpt, slug }) => {
    return (
        <div className="post-preview">
            <h2>{title}</h2>
            <p>{excerpt}</p>
            <a href={`/blog/${slug}`}>Read more</a>
        </div>
    );
};

export default PostPreview;