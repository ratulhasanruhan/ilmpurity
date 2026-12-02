import PhysicalClassFrontController from './PhysicalClassFrontController'
import PhysicalClassPaymentSubmissionController from './PhysicalClassPaymentSubmissionController'
import PhysicalClassController from './PhysicalClassController'
import PhysicalClassRegistrationController from './PhysicalClassRegistrationController'
import PhysicalClassPaymentController from './PhysicalClassPaymentController'

const Controllers = {
    PhysicalClassFrontController: Object.assign(PhysicalClassFrontController, PhysicalClassFrontController),
    PhysicalClassPaymentSubmissionController: Object.assign(PhysicalClassPaymentSubmissionController, PhysicalClassPaymentSubmissionController),
    PhysicalClassController: Object.assign(PhysicalClassController, PhysicalClassController),
    PhysicalClassRegistrationController: Object.assign(PhysicalClassRegistrationController, PhysicalClassRegistrationController),
    PhysicalClassPaymentController: Object.assign(PhysicalClassPaymentController, PhysicalClassPaymentController),
}

export default Controllers