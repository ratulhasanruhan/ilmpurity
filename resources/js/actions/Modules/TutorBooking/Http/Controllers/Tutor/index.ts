import ProfileController from './ProfileController'
import BookingController from './BookingController'
import EarningsController from './EarningsController'

const Tutor = {
    ProfileController: Object.assign(ProfileController, ProfileController),
    BookingController: Object.assign(BookingController, BookingController),
    EarningsController: Object.assign(EarningsController, EarningsController),
}

export default Tutor