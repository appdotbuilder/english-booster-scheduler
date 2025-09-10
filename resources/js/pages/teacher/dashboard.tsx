import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';

interface Props {
    my_classes: Array<{
        id: number;
        name: string;
        code: string;
        start_time: string;
        end_time: string;
        days: string[];
        enrolled_students: number;
        max_students: number;
        level: { name: string; code: string };
        room: { name: string };
        students: Array<{ name: string; email: string }>;
    }>;
    upcoming_classes: Array<{
        id: number;
        name: string;
        start_date: string;
        level: { name: string };
    }>;
    total_students: number;
    [key: string]: unknown;
}

export default function TeacherDashboard({ my_classes, upcoming_classes, total_students }: Props) {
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

    return (
        <AppShell>
            <Head title="Teacher Dashboard" />
            
            <div className="space-y-8">
                {/* Header */}
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                        👩‍🏫 Teacher Dashboard
                    </h1>
                    <p className="mt-2 text-gray-600 dark:text-gray-400">
                        Manage your classes and track student progress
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
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{my_classes.length}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6 dark:bg-gray-800">
                        <div className="flex items-center">
                            <div className="p-2 bg-green-100 rounded-md dark:bg-green-900">
                                <span className="text-2xl">🎓</span>
                            </div>
                            <div className="ml-4">
                                <p className="text-sm text-gray-600 dark:text-gray-400">Total Students</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{total_students}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6 dark:bg-gray-800">
                        <div className="flex items-center">
                            <div className="p-2 bg-purple-100 rounded-md dark:bg-purple-900">
                                <span className="text-2xl">🚀</span>
                            </div>
                            <div className="ml-4">
                                <p className="text-sm text-gray-600 dark:text-gray-400">Upcoming</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{upcoming_classes.length}</p>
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
                            <span className="text-2xl mr-3">📋</span>
                            <span className="font-medium">View My Classes</span>
                        </Link>
                        
                        <Link
                            href={route('enrollments.index')}
                            className="flex items-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-green-500 hover:bg-green-50 transition-colors dark:border-gray-600 dark:hover:border-green-400 dark:hover:bg-green-900/20"
                        >
                            <span className="text-2xl mr-3">👥</span>
                            <span className="font-medium">Student Enrollments</span>
                        </Link>
                    </div>
                </div>

                {/* My Classes */}
                <div className="bg-white rounded-lg shadow p-6 dark:bg-gray-800">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                            📚 My Classes
                        </h2>
                        <Link
                            href={route('classes.index')}
                            className="text-indigo-600 hover:text-indigo-800 text-sm font-medium"
                        >
                            View all →
                        </Link>
                    </div>
                    
                    {my_classes.length === 0 ? (
                        <div className="text-center py-8">
                            <div className="text-6xl mb-4">📚</div>
                            <p className="text-gray-500 dark:text-gray-400">No classes assigned yet</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {my_classes.map((classItem) => (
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
                                            <span className="mr-2">📅</span>
                                            {formatDays(classItem.days)}
                                        </div>
                                        <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                                            <span className="mr-2">🕒</span>
                                            {formatTime(classItem.start_time)} - {formatTime(classItem.end_time)}
                                        </div>
                                        <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                                            <span className="mr-2">🏫</span>
                                            {classItem.room.name}
                                        </div>
                                        <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                                            <span className="mr-2">👥</span>
                                            {classItem.enrolled_students}/{classItem.max_students} students
                                        </div>
                                    </div>
                                    
                                    <Link
                                        href={route('classes.show', classItem.id)}
                                        className="inline-block w-full text-center bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
                                    >
                                        View Details
                                    </Link>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Upcoming Classes */}
                {upcoming_classes.length > 0 && (
                    <div className="bg-white rounded-lg shadow p-6 dark:bg-gray-800">
                        <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
                            🚀 Upcoming Classes
                        </h2>
                        <div className="space-y-3">
                            {upcoming_classes.map((classItem) => (
                                <div key={classItem.id} className="flex justify-between items-center p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg dark:from-blue-900/20 dark:to-indigo-900/20">
                                    <div>
                                        <p className="font-medium text-gray-900 dark:text-white">
                                            {classItem.name}
                                        </p>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">
                                            {classItem.level.name}
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
                                            Starts {new Date(classItem.start_date).toLocaleDateString()}
                                        </p>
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