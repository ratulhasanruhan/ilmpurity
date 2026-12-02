import TutorDirectoryController from './TutorDirectoryController'
import TutorProfileController from './TutorProfileController'
import SlotController from './SlotController'
import SubjectController from './SubjectController'
import SubjectRequestController from './SubjectRequestController'
import FavouriteController from './FavouriteController'
import BookingController from './BookingController'
import ReviewController from './ReviewController'
import RecordingController from './RecordingController'

const Front = {
    TutorDirectoryController: Object.assign(TutorDirectoryController, TutorDirectoryController),
    TutorProfileController: Object.assign(TutorProfileController, TutorProfileController),
    SlotController: Object.assign(SlotController, SlotController),
    SubjectController: Object.assign(SubjectController, SubjectController),
    SubjectRequestController: Object.assign(SubjectRequestController, SubjectRequestController),
    FavouriteController: Object.assign(FavouriteController, FavouriteController),
    BookingController: Object.assign(BookingController, BookingController),
    ReviewController: Object.assign(ReviewController, ReviewController),
    RecordingController: Object.assign(RecordingController, RecordingController),
}

export default Front