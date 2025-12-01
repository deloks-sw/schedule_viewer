import * as XLSX from "xlsx";
import { Activity } from "../components/types";
import { createDisplayLabel } from "./formatLabels";

export function parseExcel(file: File): Promise<Activity[]> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      const data = new Uint8Array(e.target!.result as ArrayBuffer);
      const workbook = XLSX.read(data, { type: "array" });

      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      const json: any[] = XLSX.utils.sheet_to_json(sheet);

      const activities: Activity[] = json.map((row) => {
        const level = Number(row["Level"]) || 0;

        // WBS Levels
        const Levels = Array.from({ length: 9 }).map(
          (_, i) => row[`Level ${i}`] || ""
        );

        const labelBase =
          row["Activity Name"] ||
          Levels.reverse().find((v) => v && v.length > 0) ||
          row["Activity ID"];

        return {
          ActivityID: row["Activity ID"] || "",
          ActivityName: row["Activity Name"] || "",
          Level: level,
          Levels,
          Start: row["Start"] ? new Date(row["Start"]) : null,
          Finish: row["Finish"] ? new Date(row["Finish"]) : null,
          ActualStart: row["Actual Start"] ? new Date(row["Actual Start"]) : null,
          ActualFinish: row["Actual Finish"] ? new Date(row["Actual Finish"]) : null,
          LevelPath: Levels.filter((v) => v).join(" / "),
          DisplayLabel: createDisplayLabel(level, labelBase),
        };
      });

      resolve(activities);
    };

    reader.onerror = reject;
    reader.readAsArrayBuffer(file);
  });
}
