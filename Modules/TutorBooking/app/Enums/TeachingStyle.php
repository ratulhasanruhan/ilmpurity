<?php

namespace Modules\TutorBooking\Enums;

enum TeachingStyle: string
{
    case Conversational = 'conversational';
    case Structured = 'structured';
    case ExamFocused = 'exam_focused';
    case ProjectBased = 'project_based';
    case Mixed = 'mixed';

    public function label(): string
    {
        return match ($this) {
            self::Conversational => 'Conversational',
            self::Structured => 'Structured',
            self::ExamFocused => 'Exam focused',
            self::ProjectBased => 'Project based',
            self::Mixed => 'A mix',
        };
    }

    /**
     * @return array<int, string>
     */
    public static function values(): array
    {
        return array_map(fn (self $style) => $style->value, self::cases());
    }
}
