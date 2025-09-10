<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateClassRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return auth()->user()->isAdmin();
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'name' => 'required|string|max:255',
            'code' => [
                'required',
                'string',
                'max:20',
                Rule::unique('classes', 'code')->ignore($this->route('class')),
            ],
            'level_id' => 'required|exists:levels,id',
            'teacher_id' => 'nullable|exists:users,id',
            'room_id' => 'required|exists:rooms,id',
            'start_time' => 'required|date_format:H:i',
            'end_time' => 'required|date_format:H:i|after:start_time',
            'days' => 'required|array|min:1',
            'days.*' => 'required|string|in:monday,tuesday,wednesday,thursday,friday,saturday,sunday',
            'max_students' => 'required|integer|min:1|max:50',
            'start_date' => 'required|date',
            'end_date' => 'required|date|after:start_date',
            'description' => 'nullable|string',
            'fee' => 'required|numeric|min:0',
            'status' => 'required|string|in:active,inactive,completed',
        ];
    }

    /**
     * Get custom error messages for validator errors.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'name.required' => 'Class name is required.',
            'code.required' => 'Class code is required.',
            'code.unique' => 'This class code is already taken.',
            'level_id.required' => 'Please select a level.',
            'level_id.exists' => 'Selected level is invalid.',
            'teacher_id.exists' => 'Selected teacher is invalid.',
            'room_id.required' => 'Please select a room.',
            'room_id.exists' => 'Selected room is invalid.',
            'start_time.required' => 'Start time is required.',
            'end_time.required' => 'End time is required.',
            'end_time.after' => 'End time must be after start time.',
            'days.required' => 'Please select at least one day.',
            'days.min' => 'Please select at least one day.',
            'max_students.required' => 'Maximum students is required.',
            'max_students.min' => 'Maximum students must be at least 1.',
            'start_date.required' => 'Start date is required.',
            'end_date.required' => 'End date is required.',
            'end_date.after' => 'End date must be after start date.',
            'fee.required' => 'Class fee is required.',
            'fee.min' => 'Class fee must be at least 0.',
        ];
    }
}