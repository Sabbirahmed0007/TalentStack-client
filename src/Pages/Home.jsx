import React from 'react';
import Carousel from '../Components/Home/Banner/Carousel';
import JobCategories from '../Components/Home/Categories/JobCategories/JobCategories';

const Home = () => {
    return (
        <div>
            <title>TalentStack : Home</title>
            <div>
                
                {/* Banner */}
                <div>
                    <Carousel></Carousel>
                </div>

                {/* Job categories */}
                <div>
                    <JobCategories></JobCategories>
                </div>
            </div>
        </div>
    );
};

export default Home;