import Front from './Front'
import Tutor from './Tutor'
import Admin from './Admin'

const Controllers = {
    Front: Object.assign(Front, Front),
    Tutor: Object.assign(Tutor, Tutor),
    Admin: Object.assign(Admin, Admin),
}

export default Controllers