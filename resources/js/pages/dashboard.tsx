import React from 'react';
import { Head, usePage } from '@inertiajs/react';
import { type SharedData } from '@/types';

export default function Dashboard() {
    const { auth } = usePage<SharedData>().props;
    const user = auth.user;

    // Redirect based on user role - this will be handled by the DashboardController
    // This component serves as a fallback
    
    return (
        <>
            <Head title="Dashboard" />
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6 dark:from-gray-900 dark:to-blue-900">
                <div className="max-w-4xl mx-auto">
                    <div className="bg-white rounded-lg shadow-lg p-8 text-center dark:bg-gray-800">
                        <div className="text-6xl mb-4">🚀</div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                            Welcome to English Booster!
                        </h1>
                        <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
                            Hello {user?.name}, you're successfully logged in.
                        </p>
                        <p className="text-gray-500 dark:text-gray-500">
                            Loading your personalized dashboard...
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}