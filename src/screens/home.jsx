import React from 'react';
import FetchCourseData from '../hooks.js';
import CoursesCard from '../components/courseCard.jsx';
import { BookOpen, Users, Award, Star } from 'lucide-react';

const HomePage = () => {
    const courses = FetchCourseData();

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <header className="bg-indigo-900 py-16 px-6">
                <div className="max-w-7xl mx-auto text-center">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
                        Master New Skills Today
                    </h1>
                    <p className="text-indigo-100 text-lg max-w-2xl mx-auto mb-8">
                        Join over 5,000 students learning web development, design, and business from industry experts.
                    </p>
                    
                    {/* Quick Stats */}
                    <div className="flex flex-wrap justify-center gap-8 text-indigo-200">
                        <div className="flex items-center gap-2">
                            <BookOpen size={20} />
                            <span>150+ Courses</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Users size={20} />
                            <span>Expert Mentors</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Award size={20} />
                            <span>Certificates</span>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-6 py-12">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">Featured Courses</h2>
                        <p className="text-gray-600">Hand-picked selections for your career growth</p>
                    </div>
                    <button className="text-indigo-600 font-semibold hover:underline">
                        View all
                    </button>
                </div>

                {/* Course Grid */}
                {courses.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {courses.map((data) => (
                            <CoursesCard data={data} key={data.id} />
                        ))}
                    </div>
                ) : (
                    /* Loading State Skeleton */
                    <div className="flex flex-col items-center justify-center py-20">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
                        <p className="mt-4 text-gray-500 font-medium">Loading your future...</p>
                    </div>
                )}
            </main>
        </div>
    );
};

export default HomePage;