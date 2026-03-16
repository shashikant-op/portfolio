import { useState } from "react";

const days = [
  {
    title: "Introduction & Data Models",
    subtitle: "Build your foundation — understand what DBMS is and why it matters",
    duration: "4-5 hrs", difficulty: "Easy", type: "Theory + Basics",
    topics: [
      { t: "What is DBMS?", s: "Database vs File System, Advantages of DBMS, Applications" },
      { t: "Database Users & Administrators", s: "End users, Application programmers, DBA roles" },
      { t: "Data Models Overview", s: "Relational, Hierarchical, Network, Object-oriented models" },
      { t: "3-Schema Architecture", s: "External, Conceptual, Internal schema — data independence" },
      { t: "Database Languages", s: "DDL, DML, DCL, TCL — overview and purpose" },
    ],
    practice: [
      "Draw the 3-tier schema architecture from memory",
      "List 5 real-world applications of DBMS with their data model type",
      "Compare DBMS vs file system with a table of differences",
      "Write definitions of DDL, DML, DCL in your own words",
    ],
    resources: [
      { type: "Book", name: "Korth — Chapter 1" },
      { type: "Book", name: "Navathe — Chapter 1 & 2" },
      { type: "Video", name: "GATE Smashers DBMS Playlist" },
      { type: "Notes", name: "Make handwritten notes for schema types" },
    ],
    tip: "This day is all about building vocabulary. Don't skip it — every later topic assumes you know this terminology.",
  },
  {
    title: "ER Model & ER Diagrams",
    subtitle: "Learn to design databases visually using Entity-Relationship diagrams",
    duration: "5-6 hrs", difficulty: "Medium", type: "Concepts + Drawing",
    topics: [
      { t: "Entities & Attributes", s: "Strong vs Weak entity, Simple, Composite, Multivalued, Derived attributes" },
      { t: "Relationships & Cardinality", s: "1:1, 1:N, M:N, participation constraints — total & partial" },
      { t: "Weak Entities & Identifying Relationships", s: "Partial key, discriminator" },
      { t: "Extended ER (EER)", s: "Specialization, Generalization, Aggregation" },
      { t: "ER to Relational Mapping", s: "Converting ER diagrams to relation schemas" },
    ],
    practice: [
      "Draw ER diagram for: University (Students, Courses, Faculty, Departments)",
      "Draw ER diagram for: Hospital (Patients, Doctors, Wards, Treatments)",
      "Convert your university ER diagram to relational schema tables",
      "Identify all weak entities and their identifying relationships in both diagrams",
    ],
    resources: [
      { type: "Book", name: "Korth — Chapter 6" },
      { type: "Book", name: "Navathe — Chapter 3" },
      { type: "Tool", name: "draw.io for ER diagram practice" },
      { type: "PYQs", name: "GATE 2018-2023 ER questions" },
    ],
    tip: "Practice drawing ER diagrams on paper — exam questions always ask you to design or identify issues in ER diagrams.",
  },
  {
    title: "Relational Model & Relational Algebra",
    subtitle: "The mathematical foundation of all relational databases",
    duration: "5-6 hrs", difficulty: "Medium-Hard", type: "Theory + Math",
    topics: [
      { t: "Relational Model Concepts", s: "Relation, Tuple, Attribute, Domain, Schema, Instance" },
      { t: "Keys", s: "Super key, Candidate key, Primary key, Foreign key, Alternate key" },
      { t: "Relational Algebra Operations", s: "Select (σ), Project (π), Union (∪), Intersection (∩), Difference (−)" },
      { t: "Join Operations", s: "Cartesian Product, Natural Join, Theta Join, Equi-join, Outer Joins" },
      { t: "Division & Rename", s: "Division operator, Rename (ρ) — important for GATE" },
    ],
    practice: [
      "Given tables: Employee(EID, Name, Dept, Salary) — write RA for: employees earning > 50000",
      "Write RA query to find employees who work in ALL departments",
      "Solve 10 relational algebra problems from previous GATE papers",
      "Practice converting English queries to RA expressions",
    ],
    resources: [
      { type: "Book", name: "Korth — Chapter 2 & 3" },
      { type: "Book", name: "Navathe — Chapter 8" },
      { type: "Video", name: "Abdul Bari DBMS — RA playlist" },
      { type: "PYQs", name: "GATE 2015-2023 RA questions" },
    ],
    tip: "Relational Algebra is heavily tested in GATE and university exams. Master the division operator — it trips most students up.",
  },
  {
    title: "SQL — Basics to Intermediate",
    subtitle: "Structured Query Language — the most essential practical skill in DBMS",
    duration: "6-7 hrs", difficulty: "Medium", type: "Practical + Syntax",
    topics: [
      { t: "DDL Commands", s: "CREATE TABLE, ALTER, DROP, TRUNCATE with constraints (PK, FK, UNIQUE, CHECK, NOT NULL)" },
      { t: "DML Commands", s: "INSERT, UPDATE, DELETE with conditions" },
      { t: "SELECT Queries", s: "WHERE, ORDER BY, GROUP BY, HAVING, DISTINCT" },
      { t: "Aggregate Functions", s: "COUNT, SUM, AVG, MIN, MAX with GROUP BY and HAVING" },
      { t: "Joins in SQL", s: "INNER JOIN, LEFT/RIGHT/FULL OUTER JOIN, SELF JOIN, CROSS JOIN" },
    ],
    practice: [
      "Create tables for Student(SID, Name, Dept, CGPA) and Marks(MID, SID, Subject, Score)",
      "Write SQL: Find students with CGPA > 8.5 ordered by CGPA descending",
      "Write SQL: Find department-wise average CGPA where avg > 7.5",
      "Write SQL: Find students who scored highest in each subject",
    ],
    resources: [
      { type: "Platform", name: "SQLZoo.net — free practice" },
      { type: "Platform", name: "LeetCode SQL problems (Easy)" },
      { type: "Book", name: "Korth — Chapter 4" },
      { type: "Tool", name: "DB Fiddle for testing queries" },
    ],
    tip: "Type every query yourself — don't just read. SQL is muscle memory. Aim to write 20+ queries today.",
  },
  {
    title: "Advanced SQL",
    subtitle: "Subqueries, views, and transaction control — the power features of SQL",
    duration: "5-6 hrs", difficulty: "Hard", type: "Practical + Logic",
    topics: [
      { t: "Subqueries", s: "Nested queries, Correlated subqueries, EXISTS / NOT EXISTS, IN / NOT IN" },
      { t: "Set Operations", s: "UNION, INTERSECT, EXCEPT — with and without ALL" },
      { t: "Views", s: "CREATE VIEW, updatable vs non-updatable views, WITH CHECK OPTION" },
      { t: "TCL & DCL", s: "COMMIT, ROLLBACK, SAVEPOINT, GRANT, REVOKE" },
      { t: "Stored Procedures & Triggers", s: "Basic PL/SQL: CREATE PROCEDURE, CREATE TRIGGER syntax" },
    ],
    practice: [
      "Write SQL using EXISTS: Find students who have marks in ALL subjects",
      "Write a correlated subquery: Find employees earning more than their department average",
      "Create a view for 'top students' (CGPA > 9) and query it",
      "Write a BEFORE INSERT trigger to validate data",
    ],
    resources: [
      { type: "Platform", name: "LeetCode SQL Medium problems" },
      { type: "Platform", name: "HackerRank SQL track" },
      { type: "Book", name: "Korth — Chapter 4 & 5" },
      { type: "Video", name: "TechTFQ YouTube — SQL subqueries" },
    ],
    tip: "Correlated subqueries and EXISTS/NOT EXISTS are the most common advanced SQL topics in university exams. Practice them heavily.",
  },
  {
    title: "Normalization",
    subtitle: "Design efficient, redundancy-free databases using normal forms",
    duration: "6-7 hrs", difficulty: "Hard", type: "Theory + Analysis",
    topics: [
      { t: "Functional Dependencies (FD)", s: "Trivial vs Non-trivial FD, Armstrong's Axioms, Closure of attributes" },
      { t: "1NF, 2NF, 3NF", s: "Definitions, violations, step-by-step decomposition with examples" },
      { t: "BCNF (Boyce-Codd Normal Form)", s: "Stricter than 3NF, when 3NF ≠ BCNF, decomposition" },
      { t: "4NF & 5NF", s: "Multivalued dependencies, Join dependencies (conceptual)" },
      { t: "Canonical Cover & Minimal FD Set", s: "Finding minimal cover — key for GATE" },
    ],
    practice: [
      "Given: R(A,B,C,D,E) with FDs {AB→C, C→D, D→E} — find all normal form violations",
      "Decompose R into BCNF and verify dependency preservation",
      "Find the canonical cover for a given set of FDs",
      "Solve 5 normalization problems from GATE PYQs",
    ],
    resources: [
      { type: "Book", name: "Korth — Chapter 7 (must-read)" },
      { type: "Book", name: "Navathe — Chapter 14" },
      { type: "Video", name: "GATE Smashers — Normalization full series" },
      { type: "PYQs", name: "GATE 2010-2023 normalization questions" },
    ],
    tip: "Normalization is the #1 topic in GATE DBMS. Spend extra time here. Make a one-page cheat sheet of all normal form conditions.",
  },
  {
    title: "Transaction Management",
    subtitle: "ACID properties, concurrency control, and keeping data consistent",
    duration: "5-6 hrs", difficulty: "Hard", type: "Theory + Logic",
    topics: [
      { t: "Transactions & ACID", s: "Atomicity, Consistency, Isolation, Durability — with examples" },
      { t: "Transaction States", s: "Active, Partially Committed, Committed, Failed, Aborted" },
      { t: "Schedules", s: "Serial, Serializable, Conflict serializability, View serializability" },
      { t: "Concurrency Control Protocols", s: "Lock-based (2PL), Timestamp-based, Optimistic protocols" },
      { t: "Deadlock", s: "Deadlock prevention, detection, avoidance — Wait-for graph" },
    ],
    practice: [
      "Given 3 transactions T1, T2, T3 — determine if a schedule is conflict serializable",
      "Draw the precedence graph for a given schedule",
      "Identify deadlock in a wait-for graph and suggest resolution",
      "Explain with example why Strict 2PL prevents cascading rollbacks",
    ],
    resources: [
      { type: "Book", name: "Korth — Chapter 15 & 16" },
      { type: "Book", name: "Navathe — Chapter 20 & 21" },
      { type: "Video", name: "Abdul Bari — Transactions & 2PL" },
      { type: "PYQs", name: "GATE 2012-2023 transaction questions" },
    ],
    tip: "Draw precedence graphs for EVERY schedule you encounter. It's the fastest way to check conflict serializability and GATE loves this topic.",
  },
  {
    title: "Indexing & File Organization",
    subtitle: "How databases physically store and retrieve data efficiently",
    duration: "5-6 hrs", difficulty: "Medium-Hard", type: "Theory + Concepts",
    topics: [
      { t: "File Organization", s: "Heap, Sequential, Hashed, Clustered files — access patterns" },
      { t: "Indexing Basics", s: "Primary index, Secondary index, Dense vs Sparse index" },
      { t: "Multilevel Indexing", s: "Why multilevel? Index on index — fan-out concept" },
      { t: "B-Tree & B+ Tree", s: "Structure, insertion, deletion, why databases use B+ trees" },
      { t: "Hashing", s: "Static hashing, Dynamic hashing (Extendible), Hash vs B+ tree comparison" },
    ],
    practice: [
      "Draw a B+ tree of order 3 by inserting: 10, 20, 5, 15, 25, 30, 8, 12",
      "Calculate: Given 10,000 records, block size 512B, record size 50B — how many blocks needed?",
      "Compare dense vs sparse index with a diagram",
      "Explain when to use B+ tree index vs hash index",
    ],
    resources: [
      { type: "Book", name: "Korth — Chapter 11 & 12" },
      { type: "Book", name: "Navathe — Chapter 17" },
      { type: "Visual", name: "visualgo.net — B-tree visualizer" },
      { type: "PYQs", name: "GATE questions on B+ tree height" },
    ],
    tip: "B+ tree is extremely important for GATE. Practice insertion and deletion by hand. Know how to calculate tree height given n records.",
  },
  {
    title: "Query Processing & Optimization",
    subtitle: "How databases execute and optimize your SQL queries internally",
    duration: "4-5 hrs", difficulty: "Medium", type: "Theory + Analysis",
    topics: [
      { t: "Query Processing Steps", s: "Parsing → Translation → Optimization → Evaluation" },
      { t: "Query Evaluation Techniques", s: "Selection algorithms, Sorting (external merge sort), Projection" },
      { t: "Join Algorithms", s: "Nested Loop Join, Block Nested Loop, Merge Join, Hash Join — cost analysis" },
      { t: "Query Optimization", s: "Rule-based vs Cost-based optimization, Equivalence rules" },
      { t: "Cost Estimation", s: "I/O cost model, statistics (histograms, selectivity)" },
    ],
    practice: [
      "Calculate cost of Nested Loop Join vs Block Nested Loop Join for given relations",
      "Apply equivalence rules to optimize a given query expression tree",
      "Compare merge join and hash join — when is each better?",
      "Draw the query evaluation plan for a SELECT-JOIN-WHERE query",
    ],
    resources: [
      { type: "Book", name: "Korth — Chapter 13 & 14" },
      { type: "Book", name: "Navathe — Chapter 18" },
      { type: "Video", name: "CMU Database lectures (YouTube)" },
      { type: "Notes", name: "Summarize join cost formulas on one page" },
    ],
    tip: "Focus on join cost calculations and knowing which join algorithm is best in which scenario — this is a common exam question type.",
  },
  {
    title: "Recovery, NoSQL & Revision",
    subtitle: "Complete the picture: crash recovery, modern databases, and full revision",
    duration: "6-7 hrs", difficulty: "Medium", type: "Mixed",
    topics: [
      { t: "Database Recovery", s: "Log-based recovery, Undo/Redo logs, Checkpointing, ARIES algorithm" },
      { t: "NoSQL Databases", s: "Types: Document (MongoDB), Key-Value (Redis), Column (Cassandra), Graph (Neo4j)" },
      { t: "CAP Theorem", s: "Consistency, Availability, Partition tolerance — trade-offs" },
      { t: "Distributed Databases", s: "Fragmentation, Replication, 2-Phase Commit protocol" },
      { t: "Full Revision", s: "Revise all 9 days: ER → RA → SQL → Normalization → Transactions → Indexing" },
    ],
    practice: [
      "Given a crash log with UNDO/REDO entries — recover the database state",
      "Compare SQL vs NoSQL for 3 different use cases (e-commerce, social media, analytics)",
      "Solve a mixed problem: Design ER → Convert to tables → Normalize to BCNF → Write SQL",
      "Attempt 1 full GATE mock test section on DBMS (15 questions)",
    ],
    resources: [
      { type: "Book", name: "Korth — Chapter 17 (Recovery)" },
      { type: "Platform", name: "GATE Overflow — previous year DBMS" },
      { type: "Mock Test", name: "Made Easy / Testbook GATE DBMS mock" },
      { type: "Summary", name: "Create a 2-page DBMS formula sheet" },
    ],
    tip: "Day 10 is about synthesis. Don't learn new things — connect everything together. The integrated practice problem (ER → SQL) is the most valuable exercise.",
  },
];

// ── colour tokens matching portfolio dark theme ───────────────────────────────
const C = {
  bg:        "transparent",
  surface:   "rgba(255,255,255,0.04)",
  border:    "rgba(255,255,255,0.08)",
  text:      "#e8e6f0",
  muted:     "#8b8a99",
  accent1:   "#6366f1",
  accent2:   "#a855f7",
  accentTxt: "#c4b5fd",
  green:     "#22c55e",
  greenBg:   "rgba(34,197,94,0.12)",
  amber:     "#f59e0b",
  amberBg:   "rgba(245,158,11,0.10)",
  teal:      "#2dd4bf",
  tealBg:    "rgba(45,212,191,0.10)",
};

const gradientText = {
  background: "linear-gradient(135deg, #818cf8 0%, #a78bfa 50%, #e879f9 100%)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
};

const glassCard = {
  background: C.surface,
  border: `1px solid ${C.border}`,
  borderRadius: "16px",
  backdropFilter: "blur(12px)",
  WebkitBackdropFilter: "blur(12px)",
};

const sectionLabel = (color = C.accentTxt) => ({
  fontSize: "10px", fontWeight: 700,
  textTransform: "uppercase", letterSpacing: "1px",
  color, marginBottom: "12px",
});

export default function DBMSRoadmap() {
  const [currentDay, setCurrentDay] = useState(0);
  const d = days[currentDay];
  const pct = Math.round(((currentDay + 1) / 10) * 100);

  return (
    <div style={{
      fontFamily: "'Sora', 'Inter', sans-serif",
      fontSize: "14px",
      color: C.text,
      minHeight: "100vh",
      padding: "32px 16px 60px",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600&family=Sora:wght@400;500;600&display=swap" rel="stylesheet" />

      {/* ── Header ── */}
      <div style={{ maxWidth: "780px", margin: "0 auto 28px" }}>
        <div style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "2px", textTransform: "uppercase", color: C.accentTxt, marginBottom: "8px" }}>
          B.Tech CSE · DBMS
        </div>
        <h1 style={{ fontSize: "clamp(24px,5vw,36px)", fontWeight: 700, lineHeight: 1.15, marginBottom: "8px", ...gradientText }}>
          10-Day Study Roadmap
        </h1>
        <p style={{ fontSize: "14px", color: C.muted }}>
          Complete structured plan · from basics to advanced concepts
        </p>
      </div>

      {/* ── Progress ── */}
      <div style={{ maxWidth: "780px", margin: "0 auto 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
          <span style={{ fontSize: "12px", color: C.muted }}>Overall progress</span>
          <span style={{ fontSize: "12px", fontWeight: 600, color: C.accentTxt }}>Day {currentDay + 1} / 10</span>
        </div>
        <div style={{ height: "4px", background: "rgba(255,255,255,0.08)", borderRadius: "2px", overflow: "hidden" }}>
          <div style={{
            height: "100%", width: `${pct}%`,
            background: "linear-gradient(90deg, #6366f1, #a855f7)",
            borderRadius: "2px", transition: "width 0.4s ease",
          }} />
        </div>
      </div>

      {/* ── Day Pills ── */}
      <div style={{
        maxWidth: "780px", margin: "0 auto 24px",
        overflowX: "auto", display: "flex", gap: "8px",
        paddingBottom: "6px", scrollbarWidth: "none",
      }}>
        {days.map((_, i) => {
          const active = i === currentDay;
          const done = i < currentDay;
          return (
            <button key={i} onClick={() => setCurrentDay(i)} style={{
              flexShrink: 0, width: "52px", height: "52px",
              borderRadius: "12px",
              border: active ? "1px solid #6366f1" : done ? `1px solid ${C.green}` : `1px solid ${C.border}`,
              background: active
                ? "linear-gradient(135deg,rgba(99,102,241,0.3),rgba(168,85,247,0.3))"
                : done ? C.greenBg : C.surface,
              color: active ? "#c4b5fd" : done ? C.green : C.muted,
              fontSize: "13px", fontWeight: 700, cursor: "pointer",
              display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center", gap: "2px",
              transition: "all 0.2s",
            }}>
              <span>{done ? "✓" : i + 1}</span>
              <span style={{ fontSize: "9px", fontWeight: 400, opacity: 0.7 }}>D{i + 1}</span>
            </button>
          );
        })}
      </div>

      {/* ── Main Card ── */}
      <div style={{ maxWidth: "780px", margin: "0 auto", ...glassCard, overflow: "hidden" }}>

        {/* Card Header */}
        <div style={{
          padding: "22px 10px 20px",
          borderBottom: `1px solid ${C.border}`,
          background: "linear-gradient(135deg,rgba(99,102,241,0.08),rgba(168,85,247,0.05))",
        }}>
          <span style={{
            fontSize: "11px", fontWeight: 600, padding: "3px 12px",
            borderRadius: "20px",
            background: "linear-gradient(135deg,rgba(99,102,241,0.2),rgba(168,85,247,0.2))",
            border: "1px solid rgba(99,102,241,0.35)",
            color: C.accentTxt,
          }}>Day {currentDay + 1} of 10</span>

          <h2 style={{ fontSize: "clamp(16px,3vw,22px)", fontWeight: 700, margin: "12px 0 6px", ...gradientText }}>
            {d.title}
          </h2>
          <p style={{ fontSize: "13px", color: C.muted, marginBottom: "14px" }}>{d.subtitle}</p>

          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            {[`⏱ ${d.duration}`, `${d.difficulty}`, ` ${d.type}`].map((tag, i) => (
              <span key={i} style={{
                fontSize: "11px", padding: "3px 10px", borderRadius: "20px",
                border: `1px solid ${C.border}`, color: C.muted,
                background: "rgba(255,255,255,0.03)",
              }}>{tag}</span>
            ))}
          </div>
        </div>

        {/* Topics */}
        <div style={{ padding: "18px 8px", borderBottom: `1px solid ${C.border}` }}>
          <div style={sectionLabel(C.accentTxt)}>Topics to Cover</div>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {d.topics.map((topic, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "flex-start", gap: "12px",
                padding: "10px 14px",
                background: "rgba(255,255,255,0.03)",
                border: `1px solid ${C.border}`,
                borderRadius: "10px",
              }}>
                <div style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "10px", fontWeight: 700, color: C.accentTxt,
                  background: "rgba(99,102,241,0.15)",
                  border: "1px solid rgba(99,102,241,0.2)",
                  width: "22px", height: "22px", borderRadius: "6px",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  flexShrink: 0, marginTop: "1px",
                }}>{String(i + 1).padStart(2, "0")}</div>
                <div>
                  <div style={{ fontSize: "13px", fontWeight: 500, color: C.text, lineHeight: 1.4 }}>{topic.t}</div>
                  <div style={{ fontSize: "11px", color: C.muted, marginTop: "3px", lineHeight: 1.5 }}>{topic.s}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Practice */}
        <div style={{ padding: "18px 24px", borderBottom: `1px solid ${C.border}` }}>
          <div style={sectionLabel(C.teal)}>Practice Problems</div>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {d.practice.map((p, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
                <div style={{
                  width: "20px", height: "20px", borderRadius: "6px",
                  background: C.tealBg, border: "1px solid rgba(45,212,191,0.2)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  flexShrink: 0, marginTop: "2px", fontSize: "8px", color: C.teal, fontWeight: 700,
                }}>▶</div>
                <div style={{ fontSize: "13px", color: C.text, lineHeight: 1.6 }}>{p}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Resources */}
        <div style={{ padding: "18px 8px", borderBottom: `1px solid ${C.border}` }}>
          <div style={sectionLabel(C.muted)}>Resources</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: "8px" }}>
            {d.resources.map((r, i) => (
              <div key={i} style={{
                padding: "10px 14px",
                background: "rgba(255,255,255,0.03)",
                border: `1px solid ${C.border}`,
                borderRadius: "10px",
              }}>
                <div style={{ fontSize: "10px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.5px", color: C.accentTxt, marginBottom: "4px" }}>{r.type}</div>
                <div style={{ fontSize: "12px", fontWeight: 500, color: C.text }}>{r.name}</div>
              </div>
            ))}
          </div>
        </div>

      

        {/* Footer Nav */}
        <div style={{ padding: "16px 24px", display: "flex", gap: "10px", flexWrap: "wrap" }}>
          {currentDay > 0 && (
            <button onClick={() => setCurrentDay(currentDay - 1)} style={{
              padding: "9px 18px", fontSize: "12px", fontWeight: 600,
              borderRadius: "10px", border: `1px solid ${C.border}`,
              background: "rgba(255,255,255,0.05)", color: C.text,
              cursor: "pointer", fontFamily: "inherit",
            }}>← Day {currentDay}</button>
          )}
          {currentDay < 9 ? (
            <button onClick={() => setCurrentDay(currentDay + 1)} style={{
              padding: "9px 18px", fontSize: "12px", fontWeight: 600,
              borderRadius: "10px", border: "1px solid rgba(99,102,241,0.5)",
              background: "linear-gradient(135deg,#6366f1,#a855f7)",
              color: "#fff", cursor: "pointer", fontFamily: "inherit",
            }}>Day {currentDay + 2} →</button>
          ) : (
            <button disabled style={{
              padding: "9px 18px", fontSize: "12px", fontWeight: 600,
              borderRadius: "10px", border: `1px solid ${C.green}`,
              background: C.greenBg, color: C.green,
              cursor: "default", fontFamily: "inherit",
            }}>Completed!</button>
          )}
        </div>
      </div>

      {/* ── Roadmap Table ── */}
      <div style={{ maxWidth: "780px", margin: "20px auto 0", ...glassCard, overflow: "hidden" }}>
        <div style={{
          display: "grid", gridTemplateColumns: "52px 1fr 90px",
          padding: "10px 18px", borderBottom: `1px solid ${C.border}`,
          background: "rgba(255,255,255,0.02)",
        }}>
          {["Day", "Topic", "Duration"].map((h) => (
            <div key={h} style={{ fontSize: "10px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", color: C.muted }}>{h}</div>
          ))}
        </div>
        {days.map((day, i) => (
          <div key={i} onClick={() => setCurrentDay(i)} style={{
            display: "grid", gridTemplateColumns: "52px 1fr 90px",
            padding: "10px 18px", cursor: "pointer",
            borderBottom: i === 9 ? "none" : `1px solid ${C.border}`,
            background: i === currentDay
              ? "linear-gradient(90deg,rgba(99,102,241,0.12),rgba(168,85,247,0.05))"
              : "transparent",
            transition: "background 0.2s",
          }}>
            <div style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "11px", fontWeight: 700,
              color: i === currentDay ? C.accentTxt : C.muted,
            }}>D{i + 1}</div>
            <div style={{ fontSize: "12px", fontWeight: i === currentDay ? 600 : 400, color: i === currentDay ? C.text : C.muted }}>
              {day.title}
            </div>
            <div style={{ fontSize: "11px", color: C.muted }}>{day.duration}</div>
          </div>
        ))}
      </div>
    </div>
  );
}