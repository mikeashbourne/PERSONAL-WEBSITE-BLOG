import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const AboutPage: React.FC = () => {
    return (
        <div>
            <Header />
            <main>
                <h1>About</h1>
                <p>This is the about page of the personal website and blog.</p>
                <p>Here you can provide information about yourself or the purpose of the website.</p>
            </main>
            <Footer />
        </div>
    );
};

export default AboutPage;