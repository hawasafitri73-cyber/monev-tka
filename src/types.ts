export interface Indicator {
  id: string;
  name: string;
  description: string;
  aspectId: string;
  suggestions: string[];
}

export interface Aspect {
  id: string;
  name: string;
  indicators: Indicator[];
}

export interface MonevReport {
  id: string;
  createdAt: string;
  tanggalMonev: string;
  tahunAjaran: string;
  namaKepalaSekolah: string;
  nipKepalaSekolah: string;
  pangkatGolongan: string;
  namaSekolah: string;
  scores: Record<string, number | null>; // id indicator -> score (1-4) or null
  findings: Record<string, string>; // id indicator -> finding text
  manuallyEditedAnalysis?: string;
  manuallyEditedRecommendations?: string;
}
