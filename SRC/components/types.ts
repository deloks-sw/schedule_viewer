export interface Activity {
  ActivityID: string;
  ActivityName: string;
  Level: number;
  Levels: string[];
  Start: Date | null;
  Finish: Date | null;
  ActualStart: Date | null;
  ActualFinish: Date | null;
  LevelPath: string;
  DisplayLabel: string;
}
