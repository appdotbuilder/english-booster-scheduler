import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';

interface ClassItem {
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
    level: { name: string; code: string };
    teacher: { name: string } | null;
    room: { name: string };
}

interface Props {
    classes: {
        data: ClassItem[];
        links: Array<{ url: string | null; label: string; active: boolean }>;
        meta: {
            current_page: number;
            last_page: number;
            per_page: number;
            total: number;
        };
    };
    can_manage: boolean;
    [key: string]: unknown;
}

export default function ClassIndex({ classes, can_manage }: Props) {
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
            <Head title="Classes" />
            
            <div className="space-y-6">
                {/* Header */}
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                            📚 Classes
                        </h1>
                        <p className="mt-2 text-gray-600 dark:text-gray-400">
                            {can_manage 
                                ? 'Manage all English classes'
                                : 'Browse available English classes'
                            }
                        </p>
                    </div>
                    {can_manage && (
                        <Link
                            href={route('classes.create')}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
                        >
                            ➕ Create Class
                        </Link>
                    )}
                </div>

                {/* Classes Grid */}
                {classes.data.length === 0 ? (
                    <div className="text-center py-12">
                        <div className="text-6xl mb-4">📚</div>
                        <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-2">
                            No classes found
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 mb-6">
                            {can_manage 
                                ? 'Start by creating your first class.'
                                : 'Check back later for new classes.'
                            }
                        </p>
                        {can_manage && (
                            <Link
                                href={route('classes.create')}
                                className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
                            >
                                Create First Class
                            </Link>
                        )}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                        {classes.data.map((classItem) => (
                            <div key={classItem.id} className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow p-6 dark:bg-gray-800">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                                            {classItem.name}
                                        </h3>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">
                                            {classItem.code}
                                        </p>
                                    </div>
                                    <div className="flex flex-col items-end gap-1">
                                        <span className={`inline-block px-2.5 py-0.5 text-xs font-medium rounded-full ${getStatusColor(classItem.status)}`}>
                                            {classItem.status}
                                        </span>
                                        <span className="bg-indigo-100 text-indigo-800 text-xs font-medium px-2.5 py-0.5 rounded dark:bg-indigo-900 dark:text-indigo-300">
                                            {classItem.level.code}
                                        </span>
                                    </div>
                                </div>

                                <div className="space-y-2 mb-4">
                                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                                        <span className="mr-2">📊</span>
                                        <span className="font-medium">{classItem.level.name}</span>
                                    </div>
                                    
                                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                                        <span className="mr-2">👩‍🏫</span>
                                        {classItem.teacher?.name || 'No teacher assigned'}
                                    </div>
                                    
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
                                    
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-gray-600 dark:text-gray-400">
                                            <span className="mr-1">👥</span>
                                            {classItem.enrolled_students}/{classItem.max_students}
                                        </span>
                                        <span className="font-medium text-indigo-600 dark:text-indigo-400">
                                            {formatCurrency(classItem.fee)}
                                        </span>
                                    </div>

                                    {/* Progress bar for enrollment */}
                                    <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                                        <div 
                                            className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
                                            style={{ 
                                                width: `${(classItem.enrolled_students / classItem.max_students) * 100}%` 
                                            }}
                                        ></div>
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="flex gap-2">
                                    <Link
                                        href={route('classes.show', classItem.id)}
                                        className="flex-1 text-center border border-gray-300 text-gray-700 hover:bg-gray-50 px-4 py-2 rounded-md text-sm font-medium transition-colors dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
                                    >
                                        View Details
                                    </Link>
                                    
                                    {can_manage ? (
                                        <Link
                                            href={route('classes.edit', classItem.id)}
                                            className="flex-1 text-center bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
                                        >
                                            Edit
                                        </Link>
                                    ) : classItem.status === 'active' && classItem.enrolled_students < classItem.max_students && (
                                        <button
                                            onClick={() => handleEnroll(classItem.id)}
                                            className="flex-1 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
                                        >
                                            Enroll
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Pagination */}
                {classes.meta.last_page > 1 && (
                    <div className="flex justify-center">
                        <nav className="flex items-center gap-2">
                            {classes.links.map((link, index) => {
                                if (link.url === null) {
                                    return (
                                        <span
                                            key={index}
                                            className="px-3 py-2 text-sm text-gray-400 cursor-not-allowed"
                                            dangerouslySetInnerHTML={{ __html: link.label }}
                                        />
                                    );
                                }

                                return (
                                    <Link
                                        key={index}
                                        href={link.url}
                                        className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                                            link.active
                                                ? 'bg-indigo-600 text-white'
                                                : 'text-gray-700 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-700'
                                        }`}
                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                    />
                                );
                            })}
                        </nav>
                    </div>
                )}
            </div>
        </AppShell>
    );
}