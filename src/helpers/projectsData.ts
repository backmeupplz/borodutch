import { UserCountData } from 'helpers/userCount'
import { proxy } from 'valtio'
import baseUrl from 'helpers/baseUrl'
import fetchJson from 'helpers/fetchJson'

export interface CountAggregation {
  _id: number | null
  count: number
}

export type CloudflareData = readonly number[]

export type ProjectCount = {
  veydrift?: number
  jevAntispam?: number
  pigeon?: number
  myground?: number
  symphony?: number
  friday?: number
  omens?: number
  deletenudesbot?: number
  shieldy?: number
  goldenBorodutch?: number
  todorant?: number
  mt?: number
  temply?: number
  arbeitBot?: number
  speller?: number
  randy?: number
  banofbot?: number
  tlgcoin?: number
  voicy?: number
  dosu?: number
  checkMyTextBot?: number
  borodutch?: number
  casBanChecker?: number
  fondu?: number
  pleaseno?: number
  resetbot?: number
  fixsleep?: number
  botfinder?: number
  borodutchclub?: number
  magicpill?: number
  commoncrypto?: number
  cryptogranny?: number
  nftru?: number
  isbotdown?: number
  videoDownloadBot?: number
  remindme?: number
  essay?: number
  unlovely?: number
  mintit?: number
  chatgpt?: number
  health?: number
  farcantasy?: number
  lightnftd?: number
}

export interface ProjectCountSummary {
  count: number
  label: string
}

export interface JevAntispamStats {
  knownChatCount: number
  privateChatCount: number
  reachableCommunityCount: number
  combinedCommunityAudience: number
  successfulDeletionCount: number
  processedMessageCount?: number
  history?: readonly JevAntispamHistoryPoint[]
}

export interface JevAntispamHistoryPoint {
  date: string
  knownChatCount: number
  processedMessageCount: number
  successfulDeletionCount: number
}

export interface VeydriftDay {
  date: string
  transactions: number
  events: number
  fleetMissions: number
  battles: number
  newPlayers: number
}

export interface RepoStats {
  stars: number
  downloads: number
}

export interface ProjectsData {
  // GitHub stars and release (GitHub + Forgejo) and package downloads
  github?: RepoStats & {
    repos: number
    projects: { [code: string]: RepoStats | undefined }
  }
  veydrift?: {
    summary: {
      players: number
      planets: number
      transactions: number
      events: number
      fleetMissions: number
      battles: number
      alliances: number
    }
    daily?: readonly VeydriftDay[]
  }
  jevAntispam?: JevAntispamStats
  shieldy?: {
    chatDaily: readonly CountAggregation[]
    chatCount: number
    userCount: number
  }
  deletenudesbot?: {
    chatDaily: readonly CountAggregation[]
    chatCount: number
  }
  tlgcoin?: {
    userDaily: readonly CountAggregation[]
    userCount: number
    coinsCount: number
  }
  banofbot?: {
    userDaily: readonly CountAggregation[]
    userCount: number
    chatDaily: readonly CountAggregation[]
    chatCount: number
    requestDaily: readonly CountAggregation[]
    requestCount: number
  }
  randym?: {
    raffleDaily: readonly CountAggregation[]
    raffleCount: number
    chatDaily: readonly CountAggregation[]
    chatCount: number
  }
  temply?: {
    userDaily: readonly CountAggregation[]
    userCount: number
    templatesCount: number
  }
  arbeitbot?: {
    jobDaily: readonly CountAggregation[]
    jobCount: number
    userDaily: readonly CountAggregation[]
    userCount: number
    website: CloudflareData
  }
  voicy?: {
    stats: {
      responseTime: { [timestamp: number]: number }
      chatCount: number
      voiceCount: number
      hourlyStats: readonly CountAggregation[]
      duration: number
      chatDailyStats: readonly CountAggregation[]
      messageStats: readonly {
        date: string
        count: number
      }[]
    }
    cloudflare: CloudflareData
  }
  fondu?: CloudflareData
  borodutch?: CloudflareData
  pleaseno?: CloudflareData
  botfinder?: CloudflareData
  fixsleep?: CloudflareData
  magicpill?: CloudflareData
  commoncrypto?: CloudflareData
  resetbot?: CloudflareData
  goldenBorodutch?: { subCount: number }
  todorant?: {
    db: {
      userDaily: readonly CountAggregation[]
      userCount: number
      todoDaily: readonly CountAggregation[]
      todoCount: number
    }
    cloudflare: CloudflareData
  }
  checkMyTextBot?: {
    userDaily: readonly CountAggregation[]
    userCount: number
  }
  videoDownloadBot?: {
    userDaily: readonly CountAggregation[]
    userCount: number
    chatDaily: readonly CountAggregation[]
    chatCount: number
  }
  mt?: {
    userDaily: readonly CountAggregation[]
    userCount: number
    orderDaily: readonly CountAggregation[]
    orderCount: number
  }
  userCountSeparate?: ProjectCount
  userCount?: UserCountData
  projectCounts?: Partial<Record<keyof ProjectCount, ProjectCountSummary>>
}

export const projectsData = proxy({
  projectsData: {} as ProjectsData,
})

// Details already loaded for an opened project are a superset of its summary entry: keep them when the summary
// lands late, or its charts lose their history
void fetchJson<ProjectsData>(`${baseUrl}/summary`, {}).then((data) => {
  projectsData.projectsData = { ...data, ...projectsData.projectsData }
})

export const projectDetails = proxy({
  failed: {} as { [code: string]: boolean },
  loaded: {} as { [code: string]: boolean },
})

const loadedProjects: { [code: string]: boolean } = {}
const loadingProjects: { [code: string]: boolean } = {}

export function loadProjectData(code: string) {
  if (loadedProjects[code] || loadingProjects[code]) {
    return
  }
  loadingProjects[code] = true
  projectDetails.failed[code] = false
  void fetchJson<ProjectsData>(`${baseUrl}/stats/${code}`, {}).then(
    (details) => {
      loadingProjects[code] = false
      if (Object.keys(details).length) {
        loadedProjects[code] = true
        projectDetails.loaded[code] = true
      } else {
        projectDetails.failed[code] = true
      }
      projectsData.projectsData = {
        ...projectsData.projectsData,
        ...details,
      }
    }
  )
}
