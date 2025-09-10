import React, { useState } from 'react';
import MessageBox from '../components/MessageBox';

const HomePage = () => {
    const [message, setMessage] = useState('');
    const [isMessageBoxVisible, setMessageBoxVisible] = useState(false);

    const showMessage = (text) => {
        setMessage(text);
        setMessageBoxVisible(true);
    };

    const handleCloseMessage = () => {
        setMessageBoxVisible(false);
    };

    return (
        <>
            <MessageBox message={message} isVisible={isMessageBoxVisible} onClose={handleCloseMessage} />
            
            {/* Hero Section */}
            <section className="bg-gradient-to-r from-green-500 to-green-700 text-white py-24 px-6 rounded-b-[4rem] mb-16 shadow-xl">
                <div className="container mx-auto text-center">
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight mb-4">
                        Connecting Surplus Food to a Sustainable Future
                    </h1>
                    <p className="text-lg md:text-xl font-light mb-8 max-w-3xl mx-auto">
                        Transforming waste into wealth. Our platform links food donors with NGOs and converts unusable waste into valuable manure for farmers.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                        <button onClick={() => showMessage('You have successfully signed up as a food donor!')} className="bg-white text-green-700 font-bold py-3 px-8 rounded-full shadow-lg hover:bg-gray-100 transition-colors transform hover:scale-105">
                            I Have Food to Donate
                        </button>
                        <button onClick={() => showMessage('You have successfully signed up as an organization!')} className="bg-transparent border-2 border-white text-white font-bold py-3 px-8 rounded-full hover:bg-white hover:text-green-700 transition-colors transform hover:scale-105">
                            I Need Food
                        </button>
                    </div>
                </div>
            </section>
            
            {/* Solutions Section (example content) */}
             <section id="howitworks" className="py-16 px-6">
                <div className="container mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">Our Two-Pronged Solution</h2>
                    {/* The rest of the solutions section from your HTML would go here */}
                </div>
            </section>

            {/* Final CTA Section */}
            <section className="bg-secondary_bg py-16 px-6 rounded-t-3xl">
                <div className="container mx-auto text-center">
                    <h2 className="text-3xl font-bold mb-4">Ready to Make a Difference?</h2>
                    <button onClick={() => showMessage('Thank you for joining our community!')} className="bg-secondary text-white font-bold py-4 px-10 rounded-full shadow-lg hover:bg-green-700 transition-colors transform hover:scale-105">
                        Start Your Impact Today
                    </button>
                </div>
            </section>
        </>
    );
};

export default HomePage;