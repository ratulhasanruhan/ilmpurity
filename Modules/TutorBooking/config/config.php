<?php

use Modules\TutorBooking\Tick\DeclineUnansweredRequestsTask;
use Modules\TutorBooking\Tick\ExpireHoldsTask;
use Modules\TutorBooking\Tick\ExpireRescheduleRequestsTask;
use Modules\TutorBooking\Tick\FinishSessionsTask;
use Modules\TutorBooking\Tick\ProcessGroupSessionsTask;
use Modules\TutorBooking\Tick\ReleaseEscrowTask;
use Modules\TutorBooking\Tick\SendRemindersTask;

return [
    'name' => 'TutorBooking',

    /*
    |--------------------------------------------------------------------------
    | Setting defaults
    |--------------------------------------------------------------------------
    |
    | Administrators override these from Dashboard -> Tutoring -> Settings.
    | Only the overridden values are stored, so a default changed in a later
    | plugin release reaches every site that never customised it.
    |
    */
    'defaults' => [
        'booking' => [
            // Session lengths (minutes) a student may choose from.
            'durations' => [30, 45, 60, 90],
            'default_duration' => 60,
            // Minutes an unpaid booking holds its slot before it is released.
            'hold_minutes' => 10,
            // The soonest bookable slot, in minutes from now.
            'min_notice_minutes' => 60,
            // Gap kept free between two sessions of the same tutor.
            'buffer_minutes' => 0,
            // How long before the start the session room opens.
            'early_join_minutes' => 10,
            // Minutes after the start before a missing party is a no-show.
            'no_show_grace_minutes' => 15,
            // auto: payment confirms the booking. manual: the tutor accepts it.
            'approval_mode' => 'auto',
            // Hours a tutor has to answer a request before it is rejected.
            'request_response_hours' => 24,
            // How far ahead a student can book, in days.
            'max_advance_days' => 60,
        ],

        'sessions' => [
            // Domain of the Jitsi Meet server used for session rooms.
            'jitsi_domain' => 'meet.jit.si',
        ],

        'recordings' => [
            // Let tutors attach recordings (as links) to completed sessions.
            'enabled' => true,
        ],

        'tutors' => [
            // Whether new tutors may apply.
            'applications_open' => true,
        ],

        'money' => [
            // Days earnings stay in escrow after a session completes.
            'escrow_buffer_days' => 3,
            // Platform commission in percent; null follows the site's instructor revenue share.
            'commission_percent' => null,
            // Refund percentage by how far ahead of the start the booking is cancelled.
            'refund_tiers' => [
                ['hours_before' => 24, 'refund_percent' => 100],
                ['hours_before' => 12, 'refund_percent' => 50],
                ['hours_before' => 0, 'refund_percent' => 0],
            ],
            // Let a new student take their first session free.
            'free_first_session' => false,
        ],
    ],

    /*
    |--------------------------------------------------------------------------
    | Tick tasks
    |--------------------------------------------------------------------------
    |
    | Time-based work (hold expiry, no-shows, escrow release, reminders). Each
    | class implements Modules\TutorBooking\Contracts\TickTask and must be
    | idempotent, because overlapping web requests and manual runs can all
    | trigger them. No cron is needed.
    |
    */
    'tick_tasks' => [
        ExpireHoldsTask::class,
        DeclineUnansweredRequestsTask::class,
        ExpireRescheduleRequestsTask::class,
        FinishSessionsTask::class,
        SendRemindersTask::class,
        ReleaseEscrowTask::class,
        ProcessGroupSessionsTask::class,
    ],

    // Minutes between offered start times (09:00, 09:30...).
    'slot_step_minutes' => 30,

    // Seconds between web-fallback ticks.
    'tick_interval' => 60,
];
