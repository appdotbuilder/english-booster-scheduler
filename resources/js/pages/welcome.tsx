import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';

export default function Welcome() {
    const { auth } = usePage<SharedData>().props;

    return (
        <>
            <Head title="English Booster - Class Scheduling System">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />
            </Head>
            <div className="flex min-h-screen flex-col items-center bg-gradient-to-br from-blue-50 to-indigo-100 p-6 text-gray-800 lg:justify-center lg:p-8 dark:from-gray-900 dark:to-blue-900 dark:text-gray-100">
                <header className="mb-6 w-full max-w-[335px] text-sm lg:max-w-5xl">
                    <nav className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div className="text-2xl">🇬🇧</div>
                            <span className="font-bold text-lg text-indigo-600 dark:text-indigo-400">English Booster</span>
                        </div>
                        <div className="flex items-center gap-4">
                            {auth.user ? (
                                <Link
                                    href={route('dashboard')}
                                    className="inline-block rounded-lg bg-indigo-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-indigo-700 transition-colors"
                                >
                                    Dashboard
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        href={route('login')}
                                        className="inline-block rounded-lg border border-indigo-200 px-5 py-2 text-sm font-medium text-indigo-600 hover:bg-indigo-50 transition-colors dark:border-indigo-700 dark:text-indigo-400 dark:hover:bg-indigo-900"
                                    >
                                        Log in
                                    </Link>
                                    <Link
                                        href={route('register')}
                                        className="inline-block rounded-lg bg-indigo-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-indigo-700 transition-colors"
                                    >
                                        Register
                                    </Link>
                                </>
                            )}
                        </div>
                    </nav>
                </header>

                <div className="flex w-full items-center justify-center lg:grow">
                    <main className="flex w-full max-w-[335px] flex-col lg:max-w-6xl lg:flex-row lg:items-center lg:gap-16">
                        {/* Hero Content */}
                        <div className="flex-1 lg:pr-8">
                            <div className="text-center lg:text-left">
                                <h1 className="mb-6 text-4xl font-bold text-gray-900 lg:text-6xl dark:text-white">
                                    📚 English Booster
                                    <span className="block text-lg font-normal text-gray-600 mt-2 dark:text-gray-300">
                                        Sidoarjo Language Institute
                                    </span>
                                </h1>
                                
                                <p className="mb-8 text-xl text-gray-600 lg:text-2xl dark:text-gray-300">
                                    🚀 Smart class scheduling system for English language courses
                                </p>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                                    <div className="bg-white rounded-xl p-6 shadow-lg dark:bg-gray-800">
                                        <div className="text-3xl mb-3">👨‍💼</div>
                                        <h3 className="font-bold text-lg mb-2">For Administrators</h3>
                                        <p className="text-gray-600 dark:text-gray-400">Complete control over classes, teachers, students, and scheduling</p>
                                    </div>
                                    
                                    <div className="bg-white rounded-xl p-6 shadow-lg dark:bg-gray-800">
                                        <div className="text-3xl mb-3">👩‍🏫</div>
                                        <h3 className="font-bold text-lg mb-2">For Teachers</h3>
                                        <p className="text-gray-600 dark:text-gray-400">View your assigned classes and student enrollment details</p>
                                    </div>
                                    
                                    <div className="bg-white rounded-xl p-6 shadow-lg dark:bg-gray-800">
                                        <div className="text-3xl mb-3">🎓</div>
                                        <h3 className="font-bold text-lg mb-2">For Students</h3>
                                        <p className="text-gray-600 dark:text-gray-400">Browse available classes and manage your enrollments</p>
                                    </div>
                                    
                                    <div className="bg-white rounded-xl p-6 shadow-lg dark:bg-gray-800">
                                        <div className="text-3xl mb-3">📅</div>
                                        <h3 className="font-bold text-lg mb-2">Smart Scheduling</h3>
                                        <p className="text-gray-600 dark:text-gray-400">Efficient class management with room and time optimization</p>
                                    </div>
                                </div>

                                {!auth.user && (
                                    <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                                        <Link
                                            href={route('register')}
                                            className="inline-block rounded-lg bg-indigo-600 px-8 py-4 text-lg font-medium text-white hover:bg-indigo-700 transition-colors shadow-lg"
                                        >
                                            🚀 Start Learning Today
                                        </Link>
                                        <Link
                                            href={route('login')}
                                            className="inline-block rounded-lg border-2 border-indigo-600 px-8 py-4 text-lg font-medium text-indigo-600 hover:bg-indigo-600 hover:text-white transition-colors"
                                        >
                                            📖 Already a Member?
                                        </Link>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Feature Preview */}
                        <div className="flex-1 mt-12 lg:mt-0">
                            <div className="bg-white rounded-2xl shadow-2xl p-8 dark:bg-gray-800">
                                <h2 className="text-2xl font-bold mb-6 text-center">🎯 Key Features</h2>
                                
                                <div className="space-y-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center dark:bg-green-900">
                                            ✅
                                        </div>
                                        <span>Multi-level English courses (A1-C2)</span>
                                    </div>
                                    
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center dark:bg-blue-900">
                                            🏫
                                        </div>
                                        <span>Room and resource management</span>
                                    </div>
                                    
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center dark:bg-purple-900">
                                            👥
                                        </div>
                                        <span>Student enrollment tracking</span>
                                    </div>
                                    
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center dark:bg-orange-900">
                                            📊
                                        </div>
                                        <span>Real-time dashboard analytics</span>
                                    </div>
                                    
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center dark:bg-pink-900">
                                            🔐
                                        </div>
                                        <span>Role-based access control</span>
                                    </div>
                                </div>

                                <div className="mt-8 p-4 bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg dark:from-indigo-900/20 dark:to-blue-900/20">
                                    <p className="text-center text-sm text-gray-600 dark:text-gray-400">
                                        <strong>🌟 Ready to use!</strong> Complete scheduling system with user management and enrollment tracking.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </main>
                </div>

                <footer className="mt-12 text-center text-sm text-gray-500 dark:text-gray-400">
                    <div className="mb-4">
                        <span className="text-2xl">🏢</span>
                        <div>English Booster Institute, Sidoarjo</div>
                        <div>Professional English Language Education</div>
                    </div>
                    Built with ❤️ by{" "}
                    <a 
                        href="https://app.build" 
                        target="_blank" 
                        className="font-medium text-indigo-600 hover:underline dark:text-indigo-400"
                    >
                        app.build
                    </a>
                </footer>
            </div>
        </>
    );
}