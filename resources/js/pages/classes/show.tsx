import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';

interface Props {
    class: {
        id: number;
        name: string;
        code: string;
        start_time: string;
        end_time: string;
        days: string[];
        enrolled_students: number;
        max_students: number;
        fee: number;
        status: string;
        start_date: string;
        end_date: string;
        description: string | null;
        level: { name: string; code: string; description: string };
        teacher: { name: string; email: string } | null;
        room: { name: string; location: string; capacity: number; facilities: string };
        enrollments: Array<{
            id: number;
            enrolled_date: string;
            status: string;
            student: { name: string; email: string };
        }>;
    };
    is_enrolled: boolean;
    can_enroll: boolean;
    can_manage: boolean;
    is_teacher: boolean;
    [key: string]: unknown;
}

export default function ClassShow({ class: classItem, is_enrolled, can_enroll, can_manage, is_teacher }: Props) {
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

    const formatDate = (date: string) => {
        return new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'active':
                return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
            case 'inactive':
                return 'bg-gray-100 text-gray-800 dark:bg-gray-600 dark:text-gray-300';
            case 'completed':
                return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
            default:
                return 'bg-gray-100 text-gray-800 dark:bg-gray-600 dark:text-gray-300';
        }
    };

    const handleEnroll = () => {
        router.post(route('enrollments.store'), {
            class_id: classItem.id
        }, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    const handleDelete = () => {
        if (confirm('Are you sure you want to delete this class? This action cannot be undone.')) {
            router.delete(route('classes.destroy', classItem.id));
        }
    };

    const availableSpots = classItem.max_students - classItem.enrolled_students;
    const enrollmentPercentage = (classItem.enrolled_students / classItem.max_students) * 100;

    return (
        <AppShell>
            <Head title={`${classItem.name} - Class Details`} />
            
            <div className="space-y-6">
                {/* Breadcrumb */}
                <nav className="flex text-sm text-gray-600 dark:text-gray-400">
                    <Link href={route('classes.index')} className="hover:text-gray-900 dark:hover:text-gray-200">
                        Classes
                    </Link>
                    <span className="mx-2">/</span>
                    <span className="text-gray-900 dark:text-gray-200">{classItem.name}</span>
                </nav>

                {/* Header */}
                <div className="flex justify-between items-start">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                                {classItem.name}
                            </h1>
                            <span className={`px-3 py-1 text-sm font-medium rounded-full ${getStatusColor(classItem.status)}`}>
                                {classItem.status}
                            </span>
                        </div>
                        <p className="text-gray-600 dark:text-gray-400">
                            {classItem.code} • {classItem.level.name} ({classItem.level.code})
                        </p>
                    </div>
                    
                    <div className="flex gap-2">
                        {can_enroll && (
                            <button
                                onClick={handleEnroll}
                                className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                            >
                                ✅ Enroll Now
                            </button>
                        )}
                        
                        {is_enrolled && (
                            <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-lg font-medium dark:bg-blue-900 dark:text-blue-200">
                                ✅ Enrolled
                            </span>
                        )}
                        
                        {can_manage && (
                            <>
                                <Link
                                    href={route('classes.edit', classItem.id)}
                                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                                >
                                    ✏️ Edit
                                </Link>
                                <button
                                    onClick={handleDelete}
                                    className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                                >
                                    🗑️ Delete
                                </button>
                            </>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Main Information */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Class Details */}
                        <div className="bg-white rounded-lg shadow p-6 dark:bg-gray-800">
                            <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
                                📚 Class Information
                            </h2>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <h3 className="font-medium text-gray-900 dark:text-white mb-3">Schedule</h3>
                                    <div className="space-y-2">
                                        <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                                            <span className="mr-3">📅</span>
                                            <span>{formatDays(classItem.days)}</span>
                                        </div>
                                        <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                                            <span className="mr-3">🕒</span>
                                            <span>{formatTime(classItem.start_time)} - {formatTime(classItem.end_time)}</span>
                                        </div>
                                        <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                                            <span className="mr-3">📍</span>
                                            <span>{classItem.room.name} - {classItem.room.location}</span>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <h3 className="font-medium text-gray-900 dark:text-white mb-3">Duration</h3>
                                    <div className="space-y-2">
                                        <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                                            <span className="mr-3">🚀</span>
                                            <span>Starts: {formatDate(classItem.start_date)}</span>
                                        </div>
                                        <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                                            <span className="mr-3">🏁</span>
                                            <span>Ends: {formatDate(classItem.end_date)}</span>
                                        </div>
                                        <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                                            <span className="mr-3">💰</span>
                                            <span className="font-medium text-indigo-600 dark:text-indigo-400">
                                                {formatCurrency(classItem.fee)}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {classItem.description && (
                                <div className="mt-6">
                                    <h3 className="font-medium text-gray-900 dark:text-white mb-2">Description</h3>
                                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                                        {classItem.description}
                                    </p>
                                </div>
                            )}
                        </div>

                        {/* Level Information */}
                        <div className="bg-white rounded-lg shadow p-6 dark:bg-gray-800">
                            <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
                                📊 Level Details
                            </h2>
                            
                            <div className="flex items-center gap-3 mb-3">
                                <span className="bg-indigo-100 text-indigo-800 px-3 py-1 text-sm font-medium rounded-full dark:bg-indigo-900 dark:text-indigo-300">
                                    {classItem.level.code}
                                </span>
                                <span className="text-lg font-medium text-gray-900 dark:text-white">
                                    {classItem.level.name}
                                </span>
                            </div>
                            
                            {classItem.level.description && (
                                <p className="text-gray-600 dark:text-gray-400">
                                    {classItem.level.description}
                                </p>
                            )}
                        </div>

                        {/* Students List (for teacher/admin) */}
                        {(is_teacher || can_manage) && (
                            <div className="bg-white rounded-lg shadow p-6 dark:bg-gray-800">
                                <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
                                    👥 Enrolled Students ({classItem.enrollments.length})
                                </h2>
                                
                                {classItem.enrollments.length === 0 ? (
                                    <p className="text-gray-500 dark:text-gray-400 text-center py-4">
                                        No students enrolled yet
                                    </p>
                                ) : (
                                    <div className="space-y-3">
                                        {classItem.enrollments.map((enrollment) => (
                                            <div key={enrollment.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg dark:bg-gray-700">
                                                <div>
                                                    <p className="font-medium text-gray-900 dark:text-white">
                                                        {enrollment.student.name}
                                                    </p>
                                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                                        {enrollment.student.email}
                                                    </p>
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                                        Enrolled: {formatDate(enrollment.enrolled_date)}
                                                    </p>
                                                    <span className={`inline-block px-2 py-1 text-xs rounded-full ${
                                                        enrollment.status === 'enrolled' 
                                                            ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' 
                                                            : 'bg-gray-100 text-gray-800 dark:bg-gray-600 dark:text-gray-200'
                                                    }`}>
                                                        {enrollment.status}
                                                    </span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Teacher Info */}
                        <div className="bg-white rounded-lg shadow p-6 dark:bg-gray-800">
                            <h3 className="text-lg font-bold mb-4 text-gray-900 dark:text-white">
                                👩‍🏫 Teacher
                            </h3>
                            
                            {classItem.teacher ? (
                                <div>
                                    <p className="font-medium text-gray-900 dark:text-white">
                                        {classItem.teacher.name}
                                    </p>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                        {classItem.teacher.email}
                                    </p>
                                </div>
                            ) : (
                                <p className="text-gray-500 dark:text-gray-400">
                                    No teacher assigned
                                </p>
                            )}
                        </div>

                        {/* Room Info */}
                        <div className="bg-white rounded-lg shadow p-6 dark:bg-gray-800">
                            <h3 className="text-lg font-bold mb-4 text-gray-900 dark:text-white">
                                🏫 Room Details
                            </h3>
                            
                            <div className="space-y-2">
                                <div>
                                    <p className="font-medium text-gray-900 dark:text-white">
                                        {classItem.room.name}
                                    </p>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                        {classItem.room.location}
                                    </p>
                                </div>
                                
                                <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                                    <span className="mr-2">🪑</span>
                                    <span>Capacity: {classItem.room.capacity} people</span>
                                </div>
                                
                                {classItem.room.facilities && (
                                    <div>
                                        <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                            Facilities:
                                        </p>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">
                                            {classItem.room.facilities}
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Enrollment Stats */}
                        <div className="bg-white rounded-lg shadow p-6 dark:bg-gray-800">
                            <h3 className="text-lg font-bold mb-4 text-gray-900 dark:text-white">
                                📈 Enrollment Status
                            </h3>
                            
                            <div className="space-y-4">
                                <div>
                                    <div className="flex justify-between text-sm mb-1">
                                        <span className="text-gray-600 dark:text-gray-400">Enrolled</span>
                                        <span className="font-medium text-gray-900 dark:text-white">
                                            {classItem.enrolled_students}/{classItem.max_students}
                                        </span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-3 dark:bg-gray-700">
                                        <div 
                                            className="bg-indigo-600 h-3 rounded-full transition-all duration-300"
                                            style={{ width: `${enrollmentPercentage}%` }}
                                        ></div>
                                    </div>
                                </div>
                                
                                <div className="grid grid-cols-2 gap-4 text-center">
                                    <div className="p-3 bg-green-50 rounded-lg dark:bg-green-900/20">
                                        <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                                            {classItem.enrolled_students}
                                        </p>
                                        <p className="text-xs text-green-600 dark:text-green-400">
                                            Enrolled
                                        </p>
                                    </div>
                                    <div className="p-3 bg-blue-50 rounded-lg dark:bg-blue-900/20">
                                        <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                                            {availableSpots}
                                        </p>
                                        <p className="text-xs text-blue-600 dark:text-blue-400">
                                            Available
                                        </p>
                                    </div>
                                </div>

                                {availableSpots === 0 && (
                                    <div className="p-3 bg-red-50 rounded-lg text-center dark:bg-red-900/20">
                                        <p className="text-sm font-medium text-red-800 dark:text-red-200">
                                            🚫 Class is Full
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppShell>
    );
}