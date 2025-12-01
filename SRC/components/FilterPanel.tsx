import React from "react";

interface Props {
  maxLevel: number;
  setMaxLevel: (n: number) => void;
  branchLevel: number;
  setBranchLevel: (n: number) => void;
  branchList: string[];
  branchName: string;
  setBranchName: (s: string) => void;
  search: string;
  setSearch: (s: string) => void;
}

export default function FilterPanel({
  maxLevel,
  setMaxLevel,
  branchLevel,
  setBranchLevel,
  branchList,
  branchName,
  setBranchName,
  search,
  setSearch,
}: Props) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <label>
        최대 Level:
        <select
          value={maxLevel}
          onChange={(e) => setMaxLevel(Number(e.target.value))}
        >
          {[0,1,2,3,4,5,6,7,8].map(l => (
            <option key={l} value={l}>{l}</option>
          ))}
        </select>
      </label>

      <label style={{ marginLeft: "20px" }}>
        브랜치 Level:
        <select
          value={branchLevel}
          onChange={(e) => setBranchLevel(Number(e.target.value))}
        >
          {[0,1,2,3,4,5,6,7,8].map(l => (
            <option key={l} value={l}>{l}</option>
          ))}
        </select>
      </label>

      <label style={{ marginLeft: "20px" }}>
        브랜치명:
        <select
          value={branchName}
          onChange={(e) => setBranchName(e.target.value)}
        >
          <option value="">(전체)</option>
          {branchList.map((b, i) => (
            <option key={i} value={b}>{b}</option>
          ))}
        </select>
      </label>

      <label style={{ marginLeft: "20px" }}>
        검색:
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Activity 검색"
        />
      </label>
    </div>
  );
}
