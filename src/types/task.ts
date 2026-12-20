export interface Task {
  id: string
  userId: string
  title: string
  description: string
  completed: boolean
}
export interface TaskInput {
  title: string
  description: string
}