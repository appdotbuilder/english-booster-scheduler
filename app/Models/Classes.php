<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * App\Models\Classes
 *
 * @property int $id
 * @property string $name
 * @property string $code
 * @property int $level_id
 * @property int|null $teacher_id
 * @property int $room_id
 * @property string $start_time
 * @property string $end_time
 * @property array $days
 * @property int $max_students
 * @property int $enrolled_students
 * @property string $start_date
 * @property string $end_date
 * @property string|null $description
 * @property float $fee
 * @property string $status
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 * @property-read \App\Models\Level $level
 * @property-read \App\Models\User|null $teacher
 * @property-read \App\Models\Room $room
 * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\Enrollment> $enrollments
 * @property-read int|null $enrollments_count
 * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\User> $students
 * @property-read int|null $students_count
 * 
 * @method static \Illuminate\Database\Eloquent\Builder|Classes active()
 * @method static \Illuminate\Database\Eloquent\Builder|Classes newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|Classes newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|Classes query()
 * @method static \Illuminate\Database\Eloquent\Builder|Classes whereCode($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Classes whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Classes whereDays($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Classes whereDescription($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Classes whereEndDate($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Classes whereEndTime($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Classes whereEnrolledStudents($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Classes whereFee($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Classes whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Classes whereLevelId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Classes whereMaxStudents($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Classes whereName($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Classes whereRoomId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Classes whereStartDate($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Classes whereStartTime($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Classes whereStatus($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Classes whereTeacherId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Classes whereUpdatedAt($value)
 * @method static \Database\Factories\ClassesFactory factory($count = null, $state = [])
 * 
 * @mixin \Eloquent
 */
class Classes extends Model
{
    use HasFactory;

    /**
     * The table associated with the model.
     *
     * @var string
     */
    protected $table = 'classes';

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'code',
        'level_id',
        'teacher_id',
        'room_id',
        'start_time',
        'end_time',
        'days',
        'max_students',
        'enrolled_students',
        'start_date',
        'end_date',
        'description',
        'fee',
        'status',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'days' => 'array',
        'max_students' => 'integer',
        'enrolled_students' => 'integer',
        'fee' => 'decimal:2',
        'start_date' => 'date',
        'end_date' => 'date',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Get the level that the class belongs to.
     *
     * @return \Illuminate\Database\Eloquent\Relations\BelongsTo
     */
    public function level(): BelongsTo
    {
        return $this->belongsTo(Level::class);
    }

    /**
     * Get the teacher that teaches the class.
     *
     * @return \Illuminate\Database\Eloquent\Relations\BelongsTo
     */
    public function teacher(): BelongsTo
    {
        return $this->belongsTo(User::class, 'teacher_id');
    }

    /**
     * Get the room where the class is held.
     *
     * @return \Illuminate\Database\Eloquent\Relations\BelongsTo
     */
    public function room(): BelongsTo
    {
        return $this->belongsTo(Room::class);
    }

    /**
     * Get the enrollments for the class.
     *
     * @return \Illuminate\Database\Eloquent\Relations\HasMany
     */
    public function enrollments(): HasMany
    {
        return $this->hasMany(Enrollment::class, 'class_id');
    }

    /**
     * Get the students enrolled in the class.
     *
     * @return \Illuminate\Database\Eloquent\Relations\BelongsToMany
     */
    public function students()
    {
        return $this->belongsToMany(User::class, 'enrollments', 'class_id', 'student_id')
                    ->withPivot(['enrolled_date', 'status', 'paid_fee', 'notes'])
                    ->withTimestamps();
    }

    /**
     * Scope a query to only include active classes.
     *
     * @param  \Illuminate\Database\Eloquent\Builder  $query
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeActive($query)
    {
        return $query->where('status', 'active');
    }

    /**
     * Check if class has available spots.
     *
     * @return bool
     */
    public function hasAvailableSpots(): bool
    {
        return $this->enrolled_students < $this->max_students;
    }

    /**
     * Get available spots count.
     *
     * @return int
     */
    public function getAvailableSpotsAttribute(): int
    {
        return max(0, $this->max_students - $this->enrolled_students);
    }
}