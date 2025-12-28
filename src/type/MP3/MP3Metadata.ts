export interface Mp3Meta {
  title?: string
  artist?: string
  album?: string
  albumArtist?: string
  genre?: string[]
  year?: number
  duration: number
  bitrate?: number
  sampleRate?: number
  channels?: number
  codec?: string
  isVBR?: boolean
}