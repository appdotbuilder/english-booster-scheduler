import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';

interface Props {
    stats: {
        total_classes: number;
        active_classes: number;
        total_students: number;
        total_teachers: number;
        total_enrollments: number;
        total_levels: number;
        total_rooms: number;
    };
    recent_classes: Array<{
        id: number;
        name: string;
        code: string;
        status: string;
        enrolled_students: number;
        max_students: number;
        level: { name: string; code: string };
        teacher: { name: string } | null;
        room: { name: string };
    }>;
    recent_enrollments: Array<{
        id: number;
        enrolled_date: string;
        status: string;
        student: { name: string };
        class: {
            name: string;
            code: string;
            level: { name: string };
        };
    }>;
    [key: string]: unknown;
}

export default function AdminDashboard({ stats, recent_classes, recent_enrollments }: Props) {
    return (
        <AppShell>
            <Head title="Admin Dashboard" />
            
            <div className="space-y-8">
                {/* Header */}
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                        🎯 Admin Dashboard
                    </h1>
                    <p className="mt-2 text-gray-600 dark:text-gray-400">
                        Complete overview of English Booster system
                    </p>
                </div>

                {/* Statistics Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="bg-white rounded-lg shadow p-6 dark:bg-gray-800">
                        <div className="flex items-center">
                            <div className="p-2 bg-blue-100 rounded-md dark:bg-blue-900">
                                <span className="text-2xl">📚</span>
                            </div>
                            <div className="ml-4">
                                <p className="text-sm text-gray-600 dark:text-gray-400">Total Classes</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.total_classes}</p>
                            </div>
                        </div>
                        <div className="mt-2 text-sm text-gray-500">
                            {stats.active_classes} active classes
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6 dark:bg-gray-800">
                        <div className="flex items-center">
                            <div className="p-2 bg-green-100 rounded-md dark:bg-green-900">
                                <span className="text-2xl">🎓</span>
                            </div>
                            <div className="ml-4">
                                <p className="text-sm text-gray-600 dark:text-gray-400">Total Students</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.total_students}</p>
                            </div>
                        </div>
                        <div className="mt-2 text-sm text-gray-500">
                            {stats.total_enrollments} enrollments
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6 dark:bg-gray-800">
                        <div className="flex items-center">
                            <div className="p-2 bg-purple-100 rounded-md dark:bg-purple-900">
                                <span className="text-2xl">👩‍🏫</span>
                            </div>
                            <div className="ml-4">
                                <p className="text-sm text-gray-600 dark:text-gray-400">Teachers</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.total_teachers}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6 dark:bg-gray-800">
                        <div className="flex items-center">
                            <div className="p-2 bg-orange-100 rounded-md dark:bg-orange-900">
                                <span className="text-2xl">🏫</span>
                            </div>
                            <div className="ml-4">
                                <p className="text-sm text-gray-600 dark:text-gray-400">Resources</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                                    {stats.total_rooms + stats.total_levels}
                                </p>
                            </div>
                        </div>
                        <div className="mt-2 text-sm text-gray-500">
                            {stats.total_rooms} rooms, {stats.total_levels} levels
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-white rounded-lg shadow p-6 dark:bg-gray-800">
                    <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
                        ⚡ Quick Actions
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Link
                            href={route('classes.create')}
                            className="flex items-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-indigo-500 hover:bg-indigo-50 transition-colors dark:border-gray-600 dark:hover:border-indigo-400 dark:hover:bg-indigo-900/20"
                        >
                            <span className="text-2xl mr-3">➕</span>
                            <span className="font-medium">Create New Class</span>
                        </Link>
                        
                        <Link
                            href={route('classes.index')}
                            className="flex items-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-green-500 hover:bg-green-50 transition-colors dark:border-gray-600 dark:hover:border-green-400 dark:hover:bg-green-900/20"
                        >
                            <span className="text-2xl mr-3">📋</span>
                            <span className="font-medium">Manage Classes</span>
                        </Link>
                        
                        <Link
                            href={route('enrollments.index')}
                            className="flex items-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-colors dark:border-gray-600 dark:hover:border-purple-400 dark:hover:bg-purple-900/20"
                        >
                            <span className="text-2xl mr-3">👥</span>
                            <span className="font-medium">View Enrollments</span>
                        </Link>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Recent Classes */}
                    <div className="bg-white rounded-lg shadow p-6 dark:bg-gray-800">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                                🆕 Recent Classes
                            </h2>
                            <Link
                                href={route('classes.index')}
                                className="text-indigo-600 hover:text-indigo-800 text-sm font-medium"
                            >
                                View all →
                            </Link>
                        </div>
                        <div className="space-y-3">
                            {recent_classes.map((classItem) => (
                                <div key={classItem.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg dark:bg-gray-700">
                                    <div>
                                        <p className="font-medium text-gray-900 dark:text-white">
                                            {classItem.name}
                                        </p>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">
                                            {classItem.level.name} • {classItem.teacher?.name || 'No teacher assigned'}
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm font-medium">
                                            {classItem.enrolled_students}/{classItem.max_students}
                                        </p>
                                        <span className={`inline-block px-2 py-1 text-xs rounded-full ${
                                            classItem.status === 'active' 
                                                ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' 
                                                : 'bg-gray-100 text-gray-800 dark:bg-gray-600 dark:text-gray-200'
                                        }`}>
                                            {classItem.status}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Recent Enrollments */}
                    <div className="bg-white rounded-lg shadow p-6 dark:bg-gray-800">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                                📝 Recent Enrollments
                            </h2>
                            <Link
                                href={route('enrollments.index')}
                                className="text-indigo-600 hover:text-indigo-800 text-sm font-medium"
                            >
                                View all →
                            </Link>
                        </div>
                        <div className="space-y-3">
                            {recent_enrollments.map((enrollment) => (
                                <div key={enrollment.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg dark:bg-gray-700">
                                    <div>
                                        <p className="font-medium text-gray-900 dark:text-white">
                                            {enrollment.student.name}
                                        </p>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">
                                            {enrollment.class.name} ({enrollment.class.level.name})
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm text-gray-600 dark:text-gray-400">
                                            {new Date(enrollment.enrolled_date).toLocaleDateString()}
                                        </p>
                                        <span className={`inline-block px-2 py-1 text-xs rounded-full ${
                                            enrollment.status === 'enrolled' 
                                                ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' 
                                                : 'bg-gray-100 text-gray-800 dark:bg-gray-600 dark:text-gray-200'
                                        }`}>
                                            {enrollment.status}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </AppShell>
    );
}