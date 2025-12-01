import React, { useState } from "react";
import FileUploader from "./components/FileUploader";
import FilterPanel from "./components/FilterPanel";
import GanttChart from "./components/GanttChart";
import { parseExcel } from "./utils/parseExcel";
import { Activity } from "./components/types";

export default function App() {
  const [rawData, setRawData] = useState<Activity[]>([]);
  const [filtered, setFiltered] = useState<Activity[]>([]);

  const [maxLevel, setMaxLevel] = useState<number>(8);
  const [branchLevel, setBranchLevel] = useState<number>(0);
  const [branchName, setBranchName] = useState<string>("");
  const [search, setSearch] = useState<string>("");

  const handleFile = async (file: File) => {
    const rows = await parseExcel(file);
    setRawData(rows);
    setFiltered(rows);
  };

  // 필터링 적용
  const applyFilter = () => {
    let data = rawData.filter((a) => a.Level <= maxLevel);

    if (branchName) {
      data = data.filter((a) => a.Levels[branchLevel] === branchName);
    }

    if (search.trim()) {
      const s = search.trim().toLowerCase();
      data = data.filter(
        (a) =>
          a.ActivityName.toLowerCase().includes(s) ||
          a.LevelPath.toLowerCase().includes(s)
      );
    }

    setFiltered(data);
  };

  React.useEffect(() => {
    applyFilter();
  }, [maxLevel, branchLevel, branchName, search, rawData]);

  const branchList = Array.from(
    new Set(rawData.map((a) => a.Levels[branchLevel]).filter((v) => v))
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>P6 Plan / Actual Gantt Viewer (React)</h2>

      <FileUploader onFileLoaded={handleFile} />

      <FilterPanel
        maxLevel={maxLevel}
        setMaxLevel={setMaxLevel}
        branchLevel={branchLevel}
        setBranchLevel={setBranchLevel}
        branchList={branchList}
        branchName={branchName}
        setBranchName={setBranchName}
        search={search}
        setSearch={setSearch}
      />

      <GanttChart data={filtered} />
    </div>
  );
}
