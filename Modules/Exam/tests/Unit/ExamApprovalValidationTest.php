<?php

use Illuminate\Database\Eloquent\Collection;
use Modules\Exam\Models\Exam;
use Modules\Exam\Models\ExamOutcome;
use Modules\Exam\Models\ExamQuestion;
use Modules\Exam\Models\ExamRequirement;
use Modules\Exam\Services\ExamService;

/**
 * Builds an in-memory Exam with relations attached via `setRelation()`, so
 * the validator's counting logic can be tested without touching the database
 * or needing model factories (Exam's modules ship none).
 */
function makeExam(array $overrides = []): Exam
{
    $exam = new Exam(array_merge([
        'title' => 'Sample Exam',
    ], $overrides));

    $exam->setRelation('questions', new Collection);
    $exam->setRelation('outcomes', new Collection);
    $exam->setRelation('requirements', new Collection);

    return $exam;
}

it('is not approve-able when every requirement is missing', function () {
    $exam = makeExam();

    $result = app(ExamService::class)->validateExamForApproval($exam);

    expect($result['approve_able'])->toBeFalse()
        ->and($result['validation_messages'])->toContain('Exam thumbnail is missing')
        ->and($result['validation_messages'])->toContain('Exam needs at least 1 question')
        ->and($result['validation_messages'])->toContain('Exam outcomes are missing')
        ->and($result['validation_messages'])->toContain('Exam requirements are missing')
        ->and($result['counts'])->toBe([
            'questions_count' => 0,
            'outcomes_count' => 0,
            'requirements_count' => 0,
        ]);
});

it('is approve-able once every minimum requirement is met', function () {
    $exam = makeExam(['thumbnail' => 'exams/thumb.jpg']);
    $exam->setRelation('questions', new Collection([new ExamQuestion]));
    $exam->setRelation('outcomes', new Collection([new ExamOutcome]));
    $exam->setRelation('requirements', new Collection([new ExamRequirement]));

    $result = app(ExamService::class)->validateExamForApproval($exam);

    expect($result['approve_able'])->toBeTrue()
        ->and($result['validation_messages'])->toBe([])
        ->and($result['counts'])->toBe([
            'questions_count' => 1,
            'outcomes_count' => 1,
            'requirements_count' => 1,
        ]);
});

it('reports exactly which requirement is missing when only one is unmet', function () {
    $exam = makeExam(['thumbnail' => 'exams/thumb.jpg']);
    $exam->setRelation('questions', new Collection([new ExamQuestion]));
    $exam->setRelation('outcomes', new Collection([new ExamOutcome]));
    // requirements left empty

    $result = app(ExamService::class)->validateExamForApproval($exam);

    expect($result['approve_able'])->toBeFalse()
        ->and($result['validation_messages'])->toBe(['Exam requirements are missing'])
        ->and($result['has_requirements'])->toBe([
            'thumbnail' => true,
            'min_questions' => true,
            'outcomes' => true,
            'requirements' => false,
        ]);
});
