import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';

interface Props {
    my_enrollments: Array<{
        id: number;
        enrolled_date: string;
        status: string;
        paid_fee: number;
        class: {
            id: number;
            name: string;
            code: string;
            start_time: string;
            end_time: string;
            days: string[];
            fee: number;
            level: { name: string; code: string };
            teacher: { name: string };
            room: { name: string };
        };
    }>;
    available_classes: Array<{
        id: number;
        name: string;
        code: string;
        start_time: string;
        end_time: string;
        days: string[];
        enrolled_students: number;
        max_students: number;
        fee: number;
        level: { name: string; code: string };
        teacher: { name: string };
        room: { name: string };
    }>;
    [key: string]: unknown;
}

export default function StudentDashboard({ my_enrollments, available_classes }: Props) {
    const formatDays = (days: string[]) => {
        return days.map(day => day.charAt(0).toUpperCase() + day.slice(1)).join(', ');
    };

    const formatTime = (time: string) => {
        return new Date(`2000-01-01T${time}`).toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true
        });
    };

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(amount);
    };

    const handleEnroll = (classId: number) => {
        router.post(route('enrollments.store'), {
            class_id: classId
        }, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    return (
        <AppShell>
            <Head title="Student Dashboard" />
            
            <div className="space-y-8">
                {/* Header */}
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                        🎓 Student Dashboard
                    </h1>
                    <p className="mt-2 text-gray-600 dark:text-gray-400">
                        Track your learning journey at English Booster
                    </p>
                </div>

                {/* Statistics Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white rounded-lg shadow p-6 dark:bg-gray-800">
                        <div className="flex items-center">
                            <div className="p-2 bg-blue-100 rounded-md dark:bg-blue-900">
                                <span className="text-2xl">📚</span>
                            </div>
                            <div className="ml-4">
                                <p className="text-sm text-gray-600 dark:text-gray-400">My Classes</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{my_enrollments.length}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6 dark:bg-gray-800">
                        <div className="flex items-center">
                            <div className="p-2 bg-green-100 rounded-md dark:bg-green-900">
                                <span className="text-2xl">✅</span>
                            </div>
                            <div className="ml-4">
                                <p className="text-sm text-gray-600 dark:text-gray-400">Completed</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                                    {my_enrollments.filter(e => e.status === 'completed').length}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6 dark:bg-gray-800">
                        <div className="flex items-center">
                            <div className="p-2 bg-purple-100 rounded-md dark:bg-purple-900">
                                <span className="text-2xl">🎯</span>
                            </div>
                            <div className="ml-4">
                                <p className="text-sm text-gray-600 dark:text-gray-400">Available</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{available_classes.length}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-white rounded-lg shadow p-6 dark:bg-gray-800">
                    <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
                        ⚡ Quick Actions
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Link
                            href={route('classes.index')}
                            className="flex items-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors dark:border-gray-600 dark:hover:border-blue-400 dark:hover:bg-blue-900/20"
                        >
                            <span className="text-2xl mr-3">🔍</span>
                            <span className="font-medium">Browse Classes</span>
                        </Link>
                        
                        <Link
                            href={route('enrollments.index')}
                            className="flex items-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-green-500 hover:bg-green-50 transition-colors dark:border-gray-600 dark:hover:border-green-400 dark:hover:bg-green-900/20"
                        >
                            <span className="text-2xl mr-3">📋</span>
                            <span className="font-medium">My Enrollments</span>
                        </Link>
                    </div>
                </div>

                {/* My Classes */}
                <div className="bg-white rounded-lg shadow p-6 dark:bg-gray-800">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                            📚 My Current Classes
                        </h2>
                        <Link
                            href={route('enrollments.index')}
                            className="text-indigo-600 hover:text-indigo-800 text-sm font-medium"
                        >
                            View all →
                        </Link>
                    </div>
                    
                    {my_enrollments.filter(e => e.status === 'enrolled').length === 0 ? (
                        <div className="text-center py-8">
                            <div className="text-6xl mb-4">📚</div>
                            <p className="text-gray-500 dark:text-gray-400 mb-4">No enrolled classes yet</p>
                            <Link
                                href={route('classes.index')}
                                className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-md text-sm font-medium transition-colors"
                            >
                                Browse Available Classes
                            </Link>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {my_enrollments.filter(e => e.status === 'enrolled').map((enrollment) => (
                                <div key={enrollment.id} className="border rounded-lg p-6 hover:shadow-md transition-shadow dark:border-gray-600">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                                                {enrollment.class.name}
                                            </h3>
                                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                                {enrollment.class.code} • {enrollment.class.level.name}
                                            </p>
                                        </div>
                                        <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded dark:bg-green-900 dark:text-green-300">
                                            {enrollment.status}
                                        </span>
                                    </div>
                                    
                                    <div className="space-y-2 mb-4">
                                        <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                                            <span className="mr-2">👩‍🏫</span>
                                            {enrollment.class.teacher.name}
                                        </div>
                                        <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                                            <span className="mr-2">📅</span>
                                            {formatDays(enrollment.class.days)}
                                        </div>
                                        <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                                            <span className="mr-2">🕒</span>
                                            {formatTime(enrollment.class.start_time)} - {formatTime(enrollment.class.end_time)}
                                        </div>
                                        <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                                            <span className="mr-2">🏫</span>
                                            {enrollment.class.room.name}
                                        </div>
                                    </div>
                                    
                                    <Link
                                        href={route('classes.show', enrollment.class.id)}
                                        className="inline-block w-full text-center bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
                                    >
                                        View Details
                                    </Link>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Available Classes */}
                {available_classes.length > 0 && (
                    <div className="bg-white rounded-lg shadow p-6 dark:bg-gray-800">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                                🎯 Available Classes
                            </h2>
                            <Link
                                href={route('classes.index')}
                                className="text-indigo-600 hover:text-indigo-800 text-sm font-medium"
                            >
                                View all →
                            </Link>
                        </div>
                        
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {available_classes.slice(0, 4).map((classItem) => (
                                <div key={classItem.id} className="border rounded-lg p-6 hover:shadow-md transition-shadow dark:border-gray-600">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                                                {classItem.name}
                                            </h3>
                                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                                {classItem.code} • {classItem.level.name}
                                            </p>
                                        </div>
                                        <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded dark:bg-blue-900 dark:text-blue-300">
                                            {classItem.level.code}
                                        </span>
                                    </div>
                                    
                                    <div className="space-y-2 mb-4">
                                        <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                                            <span className="mr-2">👩‍🏫</span>
                                            {classItem.teacher.name}
                                        </div>
                                        <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                                            <span className="mr-2">💰</span>
                                            {formatCurrency(classItem.fee)}
                                        </div>
                                        <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                                            <span className="mr-2">👥</span>
                                            {classItem.enrolled_students}/{classItem.max_students} enrolled
                                        </div>
                                    </div>
                                    
                                    <div className="flex gap-2">
                                        <Link
                                            href={route('classes.show', classItem.id)}
                                            className="flex-1 text-center border border-indigo-600 text-indigo-600 hover:bg-indigo-50 px-4 py-2 rounded-md text-sm font-medium transition-colors dark:hover:bg-indigo-900/20"
                                        >
                                            View Details
                                        </Link>
                                        <button
                                            onClick={() => handleEnroll(classItem.id)}
                                            className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
                                        >
                                            Enroll Now
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </AppShell>
    );
}