export interface DriveFile {
  id: number
  name: string
  ext: string
  path: string
  size: number
  mimeType: string
  createdAt: string
  updatedAt: string
  parentId: number | null
  ownerId: number
}