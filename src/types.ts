export type IDRRegion = {
    start: number   // 0-based, inclusive
    end: number     // 0-based, inclusive
    source?: string
  }
  
export type ProteinData = {
  accession: string
  name: string
  organism: string
  sequence: string
  length: number
  idrRegions: IDRRegion[]
  hasIdr: boolean
}
  