import SettingsController from './SettingsController'
import SubjectController from './SubjectController'
import SubjectRequestController from './SubjectRequestController'
import DashboardController from './DashboardController'
import BookingController from './BookingController'
import ReportController from './ReportController'
import FinanceController from './FinanceController'
import ReviewController from './ReviewController'
import TutorController from './TutorController'

const Admin = {
    SettingsController: Object.assign(SettingsController, SettingsController),
    SubjectController: Object.assign(SubjectController, SubjectController),
    SubjectRequestController: Object.assign(SubjectRequestController, SubjectRequestController),
    DashboardController: Object.assign(DashboardController, DashboardController),
    BookingController: Object.assign(BookingController, BookingController),
    ReportController: Object.assign(ReportController, ReportController),
    FinanceController: Object.assign(FinanceController, FinanceController),
    ReviewController: Object.assign(ReviewController, ReviewController),
    TutorController: Object.assign(TutorController, TutorController),
}

export default Admin