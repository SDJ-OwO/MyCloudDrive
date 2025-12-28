export interface Folder {
  id: number | null
  name: string
  parentId: number | null
  pathNames: string[] 
  pathIds: number[]
  createdAt: string | null
  updatedAt: string | null
}