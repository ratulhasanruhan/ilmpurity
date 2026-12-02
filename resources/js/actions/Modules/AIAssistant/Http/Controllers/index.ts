import AIAssistantController from './AIAssistantController'
import CourseAIController from './CourseAIController'
import GlobalAIContentController from './GlobalAIContentController'

const Controllers = {
    AIAssistantController: Object.assign(AIAssistantController, AIAssistantController),
    CourseAIController: Object.assign(CourseAIController, CourseAIController),
    GlobalAIContentController: Object.assign(GlobalAIContentController, GlobalAIContentController),
}

export default Controllers