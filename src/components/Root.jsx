import React from 'react';
import Header from './Header';
import Footer from './Footer';
import MainContent from './MainContent';
import Sidebar from './Sidebar';

const Root = () => {
    return (

        <div>

            <div className=''>
                <Header />
                <div className='flex gap-4'>
                    <Sidebar />
                    <MainContent />
                </div>
                <Footer />
            </div>
        </div>
    );
};

export default Root;