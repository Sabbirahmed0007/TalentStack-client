import React from 'react';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';

const JobCategories = () => {
    return (
        <div className='container px-6 py-10 mx-auto'>
            <div className='text-center mb-10'>
                <h1 className='text-3xl lg:text-4xl '>Browse Jobs By Categories</h1>
                <p className='text-sm text-gray-600'>three Categories available  for the time being. They are Web Development, Graphic Design & Digital Marketing. Browse them by categories below</p>
            </div>
            <Tabs className='space-y-4'>
                <div className='flex items-center justify-center'>

                    <TabList>
                        <Tab>Web Design & Development</Tab>
                        <Tab>Graphic Design</Tab>
                        <Tab>Digital Marketing</Tab>
                        
                    </TabList>
                </div>

                <TabPanel>
                    <h2>Web design and development content </h2>
                </TabPanel>
                <TabPanel>
                    <h2>Graphic desinging content </h2>
                </TabPanel>
                <TabPanel>
                    <h2>Digital Marketing content </h2>
                </TabPanel>
            </Tabs>
        </div>
    );
};

export default JobCategories;