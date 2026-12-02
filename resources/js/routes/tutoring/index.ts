import tutors from './tutors'
import subjects from './subjects'
import subjectRequests from './subject-requests'
import favourites from './favourites'
import profile from './profile'
import bookings from './bookings'
import checkout from './checkout'
import reviews from './reviews'
import recordings from './recordings'
import reschedules from './reschedules'
import tutor from './tutor'
import admin from './admin'

const tutoring = {
    tutors: Object.assign(tutors, tutors),
    subjects: Object.assign(subjects, subjects),
    subjectRequests: Object.assign(subjectRequests, subjectRequests),
    favourites: Object.assign(favourites, favourites),
    profile: Object.assign(profile, profile),
    bookings: Object.assign(bookings, bookings),
    checkout: Object.assign(checkout, checkout),
    reviews: Object.assign(reviews, reviews),
    recordings: Object.assign(recordings, recordings),
    reschedules: Object.assign(reschedules, reschedules),
    tutor: Object.assign(tutor, tutor),
    admin: Object.assign(admin, admin),
}

export default tutoring