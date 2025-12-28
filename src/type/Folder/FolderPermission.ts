export type Permission = 'read' | 'write' | 'owner'

export interface FolderPermission {
  permission: Permission
  shared: boolean
  shareId?: string
  shareExpireAt?: string
}