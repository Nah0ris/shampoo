// DBMS Study Guide — Topic Data (Part 1: Content + Quizzes)
const CATS = [
    {
        id: 'concepts', icon: '🧠', bg: '#e3f2fd', name: 'Core Concepts',
        desc: 'Architecture, abstraction, DBMS need, terminologies, ACID',
        color: '#0057ff',
        topics: [
            {
                id: 'arch', icon: '🏗️', bg: '#e8f4ff', title: 'Database Architecture', xp: 80,
                tabs: ['Architecture Overview', '3-Level Schema', 'Data Independence', 'DBMS Components', 'Database Users'],
                yt: [
                    { id: 's1_o24_g-kE', title: 'Three Schema Architecture | Three Level of Abstraction', ch: 'Gate Smashers · 2.3M views' },
                    { id: 'W3G9r_w27C8', title: 'Introduction to DBMS with Real Life Examples', ch: 'Gate Smashers · 4M+ views' }
                ],
                content: {
                    'Architecture Overview': `
<div class="pill">Database Architecture defines how a DBMS is structured internally — from how data sits on disk to what the user eventually sees. It separates concerns into <strong>layers</strong>, making systems manageable, maintainable, and secure.</div>
<div class="slabel">2-Tier vs 3-Tier Architecture</div>
<div class="tbl-w"><table class="tbl"><tr><th>Architecture</th><th>Also Called</th><th>How It Works</th><th>Example</th></tr>
<tr><td><strong>2-Tier</strong></td><td>Client-Server</td><td>Client directly communicates with DBMS server. Application layer sits on client machine. Simple but doesn't scale well — the client handles both UI and business logic.</td><td>Desktop apps with direct DB connection (MS Access)</td></tr>
<tr><td><strong>3-Tier</strong></td><td>Web Architecture</td><td>Client ↔ App Server ↔ DB Server. The app server handles business logic, security, and caching. The database only processes queries. This is the standard today.</td><td>Web applications — Amazon, Google, banking portals</td></tr>
</table></div>
<div class="hbox"><div class="hi">💡</div><div><div class="hb-lbl">Why 3-Tier Wins</div><div class="hb-txt">In 3-tier, the app server acts as a middleman — the database is never directly exposed to clients. This provides better security (clients never touch the DB directly), better scalability (add more app servers as needed), and better maintenance (change business logic without touching the DB).</div></div></div>
<div class="slabel">The ANSI/SPARC Architecture (1975)</div>
<ul class="pts">
<li>Proposed by the <strong>American National Standards Institute</strong> to standardize database design.</li>
<li>The most widely accepted model — it separates <strong>"what data looks like to users"</strong> from <strong>"how data is actually stored"</strong>.</li>
<li>Allows each layer to change <strong>independently</strong> without affecting the others — this is the foundation of data independence.</li>
<li>Three distinct levels: <strong>Physical → Conceptual → View</strong>, each serving different audiences with different needs.</li>
</ul>`,

                    '3-Level Schema': `
<div class="pill">Each level has its own <strong>"schema"</strong> (blueprint). Changes at one level don't affect the others — this is the power of <strong>abstraction</strong>. The ANSI/SPARC architecture defines exactly 3 levels.</div>
<div class="diagram-box"><div class="diagram-title">📐 3-Level Schema Architecture Diagram</div><pre>
┌──────────────────────────────────────────────────────────────────┐
│                     VIEW / EXTERNAL LEVEL                        │
│  ┌──────────────┐   ┌──────────────┐   ┌────────────────────┐   │
│  │ Student View │   │ Faculty View │   │    Admin View      │   │
│  │ (name, GPA)  │   │ (courses)    │   │ (all data + stats) │   │
│  └──────────────┘   └──────────────┘   └────────────────────┘   │
└─────────────────────────────┬────────────────────────────────────┘
                              │ Conceptual-External Mapping
┌─────────────────────────────▼────────────────────────────────────┐
│                  CONCEPTUAL / LOGICAL LEVEL                       │
│      Student, Faculty, Department, Course tables                  │
│      Relationships, Integrity Constraints, Data Types             │
│      (What data EXISTS and how entities RELATE)                   │
└─────────────────────────────┬────────────────────────────────────┘
                              │ Physical-Conceptual Mapping
┌─────────────────────────────▼────────────────────────────────────┐
│                  PHYSICAL / INTERNAL LEVEL                        │
│      B-Trees, Hash Indexes, Disk Blocks, File Organization       │
│      Compression, Encryption, Buffer Management                   │
│      (HOW data is stored on actual hardware)                      │
└──────────────────────────────────────────────────────────────────┘
</pre></div>
<div class="slabel">Level 1 — Physical / Internal Level (Bottom)</div>
<ul class="pts">
<li>The <strong>lowest level</strong>. Describes HOW data is <strong>physically stored on disk</strong> — file formats, block sizes, compression, encryption.</li>
<li>Deals with <strong>index structures</strong> like B-trees and hash indexes that speed up data retrieval.</li>
<li>Managed by <strong>system programmers and DB engine developers</strong>. End users never see this level.</li>
<li>Example: Data stored in 8KB blocks on SSD, indexed using B+ tree on the <span class="ci">roll_no</span> column.</li>
</ul>
<div class="slabel">Level 2 — Conceptual / Logical Level (Middle)</div>
<ul class="pts">
<li>The <strong>middle level</strong>. Describes WHAT data exists — the overall <strong>logical structure</strong> of the entire database.</li>
<li>Defines all <strong>tables, relationships, integrity constraints, and data types</strong>. Written using DDL (<span class="ci">CREATE TABLE</span>).</li>
<li>This is what the <strong>DBA (Database Administrator)</strong> works with. It's the complete logical blueprint.</li>
<li>Example: <span class="ci">Student(roll_no INT PK, name VARCHAR, dept_id INT FK)</span> — defines structure, not storage.</li>
</ul>
<div class="slabel">Level 3 — View / External Level (Top)</div>
<ul class="pts">
<li>The <strong>highest level</strong>. Each user or application sees only the <strong>part of data relevant to them</strong>.</li>
<li>Multiple views can exist on the same conceptual schema — a student sees grades, a faculty sees courses, an admin sees everything.</li>
<li>Views can <strong>hide sensitive data</strong> (salary hidden from students) and <strong>simplify complex queries</strong>.</li>
<li>Example: A bank teller's app shows only customer name and balance — not internal account IDs or audit logs.</li>
</ul>`,

                    'Data Independence': `
<div class="pill"><strong>Data Independence</strong> = the ability to change the schema at one level <strong>without requiring changes at the next higher level</strong>. This is one of the most important features of a DBMS and a guaranteed exam question.</div>
<div class="tbl-w"><table class="tbl"><tr><th>Type</th><th>What Changes</th><th>What Stays Same</th><th>Difficulty</th></tr>
<tr><td><strong>Physical Independence</strong></td><td>How data is stored — disk type, file format, index structure, compression</td><td>Logical tables, SQL queries, user views all remain unchanged</td><td>Easier ✓</td></tr>
<tr><td><strong>Logical Independence</strong></td><td>Tables added/modified — new columns, renamed tables, new relationships</td><td>User views and application programs remain unchanged</td><td>Harder ✗</td></tr>
</table></div>
<div class="slabel">Physical Data Independence — In Detail</div>
<ul class="pts">
<li>Change how data is stored on disk — e.g., <strong>switch from HDD to SSD</strong>, change from sequential file to B-tree indexing, add compression — without touching the logical schema.</li>
<li>The DBA only needs to update the <strong>Physical-Conceptual mapping</strong>. No SQL queries or application code changes.</li>
<li>This is <strong>easier to achieve</strong> because the logical structure doesn't change — only the underlying storage mechanism does.</li>
<li><strong>Real example:</strong> MySQL switches its storage engine from MyISAM to InnoDB. Your <span class="ci">SELECT * FROM students</span> query still works identically.</li>
</ul>
<div class="slabel">Logical Data Independence — In Detail</div>
<ul class="pts">
<li>Add/rename tables or columns — e.g., <strong>add a new "email" column</strong> to the Student table — without breaking existing user applications.</li>
<li>The DBA updates the <strong>Conceptual-External mapping</strong>. Existing views don't need changes if they don't use the new column.</li>
<li>This is <strong>harder to achieve</strong> because structural changes may cascade to views and applications that depend on the old schema.</li>
<li><strong>Real example:</strong> Adding a "phone" column to Employee table shouldn't break the payroll app that only uses name and salary.</li>
</ul>
<div class="hbox"><div class="hi">🎯</div><div><div class="hb-lbl">Key Insight for Exams</div><div class="hb-txt">Physical independence protects the CONCEPTUAL level from storage changes below. Logical independence protects the VIEW level from schema changes in the middle. The DBMS maintains mappings between levels and translates queries transparently.</div></div></div>
<div class="slabel">8-Mark Model Answer: Data Independence</div>
<ul class="pts">
<li><strong>Definition:</strong> Data Independence is the capacity to change the schema at one level of the 3-level architecture without having to change the schema at the next higher level. It is achieved through <strong>mappings between levels</strong> maintained by the DBMS.</li>
<li><strong>Physical Data Independence:</strong> Ability to modify the physical schema (storage format, indexing) without affecting the conceptual schema. Example: switching from sequential file storage to B-tree indexing — the logical tables remain unchanged.</li>
<li><strong>Logical Data Independence:</strong> Ability to modify the conceptual schema (add columns, new tables) without changing external schemas or application programs. Example: adding "email" to Student table shouldn't break programs using existing columns.</li>
<li><strong>Why it matters:</strong> Makes systems flexible, maintainable, and scalable. Changes at one level don't cascade through the entire system. Physical independence is easier; logical independence is harder because of view dependencies.</li>
</ul>`,

                    'DBMS Components': `
<div class="pill">A DBMS has three major internal components that work together: the <strong>Query Processor</strong> (brain), the <strong>Storage Manager</strong> (middleman), and <strong>Disk Storage</strong> (physical layer).</div>
<div class="slabel">Query Processor — The Brain</div>
<ul class="pts">
<li><strong>DDL Compiler</strong> — Processes <span class="ci">CREATE TABLE</span>, <span class="ci">ALTER</span>, <span class="ci">DROP</span>. Parses the schema definition and stores metadata in the data dictionary.</li>
<li><strong>DML Compiler</strong> — Translates <span class="ci">SELECT</span>, <span class="ci">INSERT</span>, <span class="ci">UPDATE</span>, <span class="ci">DELETE</span> from high-level SQL into low-level machine instructions.</li>
<li><strong>Query Optimizer</strong> — The smartest part. Chooses the <strong>most efficient execution plan</strong> from many possible plans. Uses statistics about data (table sizes, column distributions) to minimize disk I/O.</li>
<li><strong>Query Evaluator / Execution Engine</strong> — Actually runs the optimized plan against the storage manager and returns results to the user.</li>
</ul>
<div class="slabel">Storage Manager — The Middleman</div>
<ul class="pts">
<li><strong>Authorization & Integrity Manager</strong> — Checks if the user has permission (GRANT/REVOKE) and if the operation satisfies all constraints (NOT NULL, CHECK, FK) before allowing execution.</li>
<li><strong>Transaction Manager</strong> — Ensures <strong>ACID properties</strong>. Coordinates concurrent transactions so they don't interfere. Handles commit and rollback operations.</li>
<li><strong>Buffer Manager</strong> — Manages in-memory buffers (RAM cache). Decides which disk pages to keep in RAM for fast access using algorithms like LRU (Least Recently Used).</li>
<li><strong>File Manager</strong> — Manages the actual file system on disk. Allocates space for data files, handles read/write at the block level.</li>
</ul>
<div class="slabel">Disk Storage Structures</div>
<div class="tbl-w"><table class="tbl"><tr><th>Structure</th><th>Purpose</th><th>Details</th></tr>
<tr><td><strong>Data Files</strong></td><td>Store actual database records</td><td>The rows of your tables, physically stored on disk</td></tr>
<tr><td><strong>Data Dictionary</strong></td><td>Metadata — schema info</td><td>Table names, column types, constraints, user permissions, statistics</td></tr>
<tr><td><strong>Indexes</strong></td><td>Speed up queries</td><td>B+ trees, hash maps — allow finding records without scanning entire tables</td></tr>
<tr><td><strong>Statistical Data</strong></td><td>Query optimization</td><td>Table sizes, value distributions, histograms — used by the query optimizer</td></tr>
<tr><td><strong>Log Files</strong></td><td>Crash recovery</td><td>Record ALL changes — used for rollback and recovery after failures</td></tr>
</table></div>`,

                    'Database Users': `
<div class="slabel">4 Types of Database Users</div>
<div class="tbl-w"><table class="tbl"><tr><th>User Type</th><th>Knowledge</th><th>How They Interact</th><th>Real Example</th></tr>
<tr><td><strong>Naive Users</strong></td><td>Zero DBMS knowledge</td><td>Pre-built forms, apps, GUIs. Never write SQL. Just click buttons.</td><td>Bank teller, Instagram user, airline booking agent</td></tr>
<tr><td><strong>Application Programmers</strong></td><td>Medium — know SQL + APIs</td><td>Write code (Java/Python/Node.js) using SQL queries embedded in programs</td><td>Backend developers, web developers</td></tr>
<tr><td><strong>Sophisticated Users</strong></td><td>High — write complex SQL</td><td>Interactive SQL queries directly. Analytical queries, reports, data exploration</td><td>Data analysts, data scientists, researchers</td></tr>
<tr><td><strong>DBA</strong></td><td>Expert — full control</td><td>Schema definition, security management, performance tuning, backup/recovery</td><td>Database Administrator at a company</td></tr>
</table></div>
<div class="slabel">DBA Responsibilities (Important for Exams)</div>
<ul class="pts">
<li><strong>Schema Definition</strong> — Creates the original database schema using DDL. Designs the logical structure of the entire database.</li>
<li><strong>Storage Structure & Access Methods</strong> — Decides which columns get indexes, what storage engine to use, how data is partitioned.</li>
<li><strong>Authorization Control</strong> — Grants and revokes access permissions. Decides who can SELECT, INSERT, UPDATE, DELETE on which tables.</li>
<li><strong>Routine Maintenance</strong> — Periodic backups, performance monitoring, crash recovery procedures, disk space management, query optimization.</li>
<li><strong>Schema Evolution</strong> — Handles changes to the schema over time as requirements evolve — adding tables, modifying columns, migrating data.</li>
</ul>`
                },
                quiz: [
                    { q: "What component of DBMS optimizes and executes SQL queries?", opts: ["Storage Manager", "Query Processor", "Disk Storage", "DML Compiler"], ans: 1, exp: "The Query Processor handles parsing (DML compiler), optimization (query optimizer), and execution of SQL queries." },
                    { q: "Which level of abstraction describes HOW data is physically stored on disk?", opts: ["View Level", "Conceptual Level", "Physical Level", "Schema Level"], ans: 2, exp: "The Physical (Internal) level describes actual storage details — file formats, B-trees, disk blocks." },
                    { q: "What is Logical Data Independence?", opts: ["Changing disk format without affecting queries", "Changing schema without breaking user apps", "Moving data between servers", "Encrypting stored data"], ans: 1, exp: "Logical independence = change conceptual schema (add/rename tables) without affecting external views or applications." },
                    { q: "A bank teller uses an app that shows only customer info — not internal IDs. Which level is this?", opts: ["Physical Level", "Conceptual Level", "View Level", "Storage Level"], ans: 2, exp: "The View (External) level provides customized, user-specific subsets of the full database." },
                    { q: "Who is the 'super user' responsible for defining schema and managing all DB users?", opts: ["Application Programmer", "Naive User", "Sophisticated User", "DBA"], ans: 3, exp: "The Database Administrator (DBA) has full control over schema definition, user management, security, and backup." },
                    { q: "In 3-tier architecture, which component acts as middleware between client and database?", opts: ["Database Server", "Application Server", "Client Machine", "Storage Manager"], ans: 1, exp: "The Application Server handles business logic, security, and caching — sitting between client and database." },
                    { q: "The ANSI/SPARC architecture was proposed in which year?", opts: ["1970", "1975", "1980", "1985"], ans: 1, exp: "The ANSI/SPARC 3-Level Architecture was proposed in 1975 by the American National Standards Institute." },
                    { q: "Which type of data independence is harder to achieve?", opts: ["Physical Independence", "Logical Independence", "Both equally hard", "Neither is hard"], ans: 1, exp: "Logical independence is harder because structural changes to the conceptual schema may cascade to views and applications." }
                ]
            },
            {
                id: 'need', icon: '❓', bg: '#fff3e0', title: 'Need of DBMS & File Systems', xp: 80,
                tabs: ['File System Problems', 'DBMS Solutions', '8-Mark Answer'],
                yt: [
                    { id: 'T7AxM7Vqvaw', title: 'File System vs DBMS | Disadvantages of File System', ch: 'Gate Smashers · 1.8M views' },
                    { id: 'kBdlM6hNDAE', title: 'DBMS Introduction | What is Database', ch: 'Gate Smashers · 4M+ views' }
                ],
                content: {
                    'File System Problems': `
<div class="pill">Before DBMS, organizations stored data in <strong>flat files</strong> (.txt, .dat, .csv). Each department had its own programs and files. This caused <strong>9 critical problems</strong> that eventually led to the development of DBMS.</div>
<div class="slabel">The 9 Fatal Problems of File Systems</div>
<ul class="pts">
<li><strong>1. Data Redundancy</strong> — Same data stored in multiple files across departments. A student's address appears separately in Enrollment, Hostel, and Finance files. Triple storage = triple disk usage. 10,000 students × 3 copies = massive waste.</li>
<li><strong>2. Data Inconsistency</strong> — When the same data exists in multiple files, updating one doesn't update others. Student changes address → Enrollment updated, Hostel NOT updated. Different departments now have <strong>different "truths"</strong> — nobody knows which is correct.</li>
<li><strong>3. Limited Data Sharing</strong> — Data "owned" by the department that created it. Finance can't easily access HR's files. Sharing requires manual file copying — error-prone, slow, and creates more redundancy.</li>
<li><strong>4. Data Dependence (Structural)</strong> — Programs hardcoded to file structure. Change format (add a column) → <strong>rewrite ALL programs</strong> that read that file. A COBOL program reads Student.dat → add "email" field → program crashes unless entirely rewritten.</li>
<li><strong>5. No Data Integrity</strong> — No mechanism to enforce rules. A program can write age = -500 or salary = NULL — the file system happily accepts it. No foreign key validation: a student can be enrolled in a course that doesn't even exist.</li>
<li><strong>6. Poor Security</strong> — File systems provide <strong>all-or-nothing access</strong>. Either a user can read the entire file, or they can't. No concept of "show only salary column to HR, hide it from others."</li>
<li><strong>7. No Concurrency Control</strong> — Two users editing the same file simultaneously → data corruption. Two bank tellers updating a customer's balance at the same time — one update <strong>overwrites the other</strong> (Lost Update Problem).</li>
<li><strong>8. Scalability Issues</strong> — Performance degrades as file grows. Finding record #500,000 in a flat file requires <strong>sequential scanning from the start</strong>. No indexing, no optimization, no caching.</li>
<li><strong>9. No Query Language</strong> — No universal way to query data. Want students with GPA > 3.5 in Dept 10? <strong>Write a custom C program from scratch</strong> — every single time you have a new question.</li>
</ul>`,
                    'DBMS Solutions': `
<div class="pill">DBMS was developed specifically to solve <strong>every single problem</strong> of file processing systems. Here's the direct mapping of problem → solution.</div>
<div class="tbl-w"><table class="tbl"><tr><th>File System Problem</th><th>DBMS Solution</th><th>How It Works</th></tr>
<tr><td>Data Redundancy</td><td>Centralized storage</td><td>One copy of data, accessed by all departments through views</td></tr>
<tr><td>Data Inconsistency</td><td>Constraints + single source</td><td>Integrity constraints ensure one version of truth</td></tr>
<tr><td>No Integrity</td><td>CHECK, NOT NULL, FK</td><td>Constraints enforced automatically by the DBMS engine</td></tr>
<tr><td>No Concurrency</td><td>Transaction Management</td><td>ACID properties prevent lost updates and data corruption</td></tr>
<tr><td>Poor Security</td><td>GRANT/REVOKE</td><td>Fine-grained control at table, column, or even row level</td></tr>
<tr><td>No Query Language</td><td>SQL</td><td>Universal, declarative, powerful — one query replaces hundreds of lines of code</td></tr>
<tr><td>Data Dependence</td><td>Data Independence</td><td>Physical and Logical independence through 3-level architecture</td></tr>
<tr><td>No Scalability</td><td>Indexing + Optimization</td><td>B-trees, hash indexes, query optimizer — O(log n) instead of O(n)</td></tr>
<tr><td>No Recovery</td><td>Log-based Recovery</td><td>Write-ahead logging ensures crash recovery and rollback</td></tr>
</table></div>
<div class="hbox"><div class="hi">🎯</div><div><div class="hb-lbl">One-liner Answer</div><div class="hb-txt">"DBMS is needed to overcome the 9 pitfalls of file processing systems — providing centralized, consistent, secure, and queryable data management with concurrent access and crash recovery."</div></div></div>`,
                    '8-Mark Answer': `
<div class="slabel">8-Mark Model Answer: Need of DBMS / Disadvantages of File Processing Systems</div>
<ul class="pts">
<li><strong>Introduction:</strong> File Processing Systems (FPS) were the primary data storage mechanism before DBMS. They used simple flat files managed by OS utilities. While functional for small-scale operations, FPS suffered from several major drawbacks that made large-scale data management unreliable.</li>
<li><strong>1. Data Redundancy & Inconsistency:</strong> Same data stored across multiple files in different departments, wasting storage. Updates to one file didn't propagate to others, creating conflicting versions of the same data across the organization.</li>
<li><strong>2. Difficulty in Data Access:</strong> Retrieving specific records required writing custom programs in C/COBOL — there was no standard query language. Each new query meant new code.</li>
<li><strong>3. Data Isolation:</strong> Files in different formats (binary, CSV, fixed-width) made it difficult to write programs that processed data from multiple files simultaneously.</li>
<li><strong>4. Integrity Problems:</strong> No mechanism existed to enforce business rules like "age must be positive" or "salary cannot exceed a limit." Invalid data could be written freely.</li>
<li><strong>5. Atomicity Problems:</strong> If a program crashed mid-way through a multi-step update, data was left in an inconsistent, partial state with no automatic rollback mechanism.</li>
<li><strong>6. Concurrent Access Anomalies:</strong> Multiple users accessing the same file simultaneously could corrupt data — no locking, no isolation, no concurrency control.</li>
<li><strong>7. Security Problems:</strong> File systems provided coarse-grained security — users either had full access or none. No column-level or row-level access control.</li>
<li><strong>Conclusion:</strong> DBMS was developed to solve ALL these issues through centralized storage, SQL, ACID transactions, integrity constraints, fine-grained access control, and automatic crash recovery.</li>
</ul>`
                },
                quiz: [
                    { q: "Which file system problem causes the same data to be stored in multiple places?", opts: ["Data Inconsistency", "Data Redundancy", "Limited Sharing", "Data Dependence"], ans: 1, exp: "Data Redundancy = same data duplicated across multiple files/departments, wasting space and causing sync issues." },
                    { q: "If changing a file format forces you to rewrite all programs that use it, that's called:", opts: ["Data Inconsistency", "Scalability Issue", "Data Dependence", "Concurrency Problem"], ans: 2, exp: "Data Dependence = programs are tightly coupled to file formats. Any structural change cascades to all programs." },
                    { q: "Two users editing the same file simultaneously causing data corruption is which problem?", opts: ["Limited Sharing", "Data Inconsistency", "No Concurrency Control", "No Data Integrity"], ans: 2, exp: "No Concurrency Control = file systems lack mechanisms to handle simultaneous access, causing lost updates or corruption." },
                    { q: "Which of these is NOT a problem with file processing systems?", opts: ["Data redundancy", "SQL query support", "Poor security", "Data inconsistency"], ans: 1, exp: "File systems do NOT have SQL. SQL query support is actually a benefit of DBMS, not a problem of file systems." },
                    { q: "ACID stands for:", opts: ["Access, Control, Index, Data", "Atomicity, Consistency, Isolation, Durability", "Abstraction, Concurrency, Integrity, Dependency", "Authorization, Constraint, Integration, Delivery"], ans: 1, exp: "ACID = Atomicity (all-or-nothing), Consistency (valid state), Isolation (no interference), Durability (persists after crash)." },
                    { q: "What does DBMS use to solve the 'No Query Language' problem of file systems?", opts: ["COBOL", "Custom C programs", "SQL", "Binary file readers"], ans: 2, exp: "SQL (Structured Query Language) is DBMS's universal, declarative query language that replaced custom-coded search programs." },
                    { q: "The Lost Update Problem occurs due to lack of:", opts: ["Data Integrity", "Concurrency Control", "Query Language", "Data Independence"], ans: 1, exp: "Lost Update occurs when two transactions update the same data simultaneously without concurrency control — one overwrites the other." },
                    { q: "Which DBMS feature provides fine-grained security at column level?", opts: ["Indexing", "GRANT/REVOKE", "Normalization", "Transactions"], ans: 1, exp: "GRANT/REVOKE (DCL commands) allow the DBA to control access at table, column, or row level — unlike file systems' all-or-nothing approach." }
                ]
            },
            {
                id: 'terms', icon: '📖', bg: '#fffbdb', title: 'DBMS Terminologies & ACID', xp: 60,
                tabs: ['Core Terms', 'Types of Keys', 'Integrity Constraints', 'SQL Command Types', 'ACID Properties'],
                yt: [
                    { id: 'kBdlM6hNDAE', title: 'What is DBMS? Database Terminologies Explained', ch: 'Gate Smashers · 4M+ views' },
                    { id: 'aZjYr87r1b8', title: 'Keys in DBMS — Super, Candidate, Primary, Foreign', ch: 'Gate Smashers · 2.5M views' }
                ],
                content: {
                    'Core Terms': `
<div class="pill">These terms appear in every DBMS question. Know them cold — they're the vocabulary of the entire subject.</div>
<div class="tbl-w"><table class="tbl"><tr><th>Term</th><th>Definition</th><th>Example</th></tr>
<tr><td><strong>Data</strong></td><td>Raw, unprocessed facts without meaning or context</td><td>"10", "RAM", "9876543210" — meaningless by themselves</td></tr>
<tr><td><strong>Information</strong></td><td>Processed data with context and meaning</td><td>"Student ID: 10, Name: RAM, Phone: 9876543210"</td></tr>
<tr><td><strong>Database</strong></td><td>Organized, structured collection of related data</td><td>University DB with Student, Course, Grade tables</td></tr>
<tr><td><strong>DBMS</strong></td><td>Software that manages databases; interface between user and data</td><td>MySQL, Oracle, PostgreSQL, MongoDB</td></tr>
<tr><td><strong>Relation / Table</strong></td><td>2D structure with rows (tuples) and columns (attributes)</td><td>Student table with roll_no, name, dept columns</td></tr>
<tr><td><strong>Tuple / Row / Record</strong></td><td>A single horizontal entry in a table — one complete record</td><td>(1, "Arun", "CSE") is one tuple in Student table</td></tr>
<tr><td><strong>Attribute / Column / Field</strong></td><td>A single vertical property of an entity</td><td>name, roll_no, salary — each is one attribute</td></tr>
<tr><td><strong>Domain</strong></td><td>Set of all permitted values an attribute can take</td><td>Domain of grade: {A, B, C, D, F}. Domain of age: positive integers</td></tr>
<tr><td><strong>Degree</strong></td><td>Number of attributes (columns) in a relation</td><td>Student(id, name, dept) → Degree = 3</td></tr>
<tr><td><strong>Cardinality</strong></td><td>Number of tuples (rows) in a relation at a given time</td><td>1000 student records → Cardinality = 1000</td></tr>
<tr><td><strong>Schema</strong></td><td>Logical structure / blueprint of the database — doesn't change often</td><td>CREATE TABLE Student(id INT, name VARCHAR...)</td></tr>
<tr><td><strong>Instance</strong></td><td>Actual data content at a specific point in time — changes frequently</td><td>All 1000 student rows currently in the table</td></tr>
<tr><td><strong>Metadata</strong></td><td>Data about data — descriptions of structure, types, constraints</td><td>Data dictionary entries describing table schemas</td></tr>
<tr><td><strong>NULL</strong></td><td>Unknown or inapplicable value — NOT same as 0 or empty string</td><td>Phone not provided → phone = NULL</td></tr>
</table></div>
<div class="hbox"><div class="hi">📌</div><div><div class="hb-lbl">Schema vs Instance — Classic Exam Question</div><div class="hb-txt">Schema = building blueprint (rarely changes). Instance = furniture inside (changes every time data is added/modified/deleted). Schema is defined once using DDL. Instance is the current snapshot of all data.</div></div></div>`,

                    'Types of Keys': `
<div class="pill">Keys are used to <strong>uniquely identify tuples</strong> and establish relationships between tables. Understanding the key hierarchy is essential.</div>
<div class="diagram-box"><div class="diagram-title">🔑 Key Hierarchy Diagram</div><pre>
    ┌─────────────────────────────────────────────────┐
    │              SUPER KEYS (largest set)            │
    │  {roll_no}, {roll_no, name}, {roll_no, email},  │
    │  {roll_no, name, dept}, {email}, ...            │
    │  ┌─────────────────────────────────────────┐    │
    │  │        CANDIDATE KEYS (minimal)         │    │
    │  │       {roll_no},  {email}               │    │
    │  │  ┌──────────────┐ ┌────────────────┐    │    │
    │  │  │ PRIMARY KEY  │ │ ALTERNATE KEYS │    │    │
    │  │  │  {roll_no}   │ │    {email}     │    │    │
    │  │  └──────────────┘ └────────────────┘    │    │
    │  └─────────────────────────────────────────┘    │
    └─────────────────────────────────────────────────┘
</pre></div>
<div class="tbl-w"><table class="tbl"><tr><th>Key Type</th><th>Definition</th><th>Example</th></tr>
<tr><td><strong>Super Key</strong></td><td>Any set of attributes that uniquely identifies a tuple. May have extra (redundant) attributes.</td><td>{roll_no}, {roll_no, name} — both are super keys if roll_no alone is unique</td></tr>
<tr><td><strong>Candidate Key</strong></td><td>A <strong>minimal</strong> super key — no attribute can be removed without losing uniqueness.</td><td>{roll_no} is a candidate key; {roll_no, name} is NOT (name is redundant)</td></tr>
<tr><td><strong>Primary Key</strong></td><td>The <strong>chosen</strong> candidate key. Cannot be NULL. Cannot duplicate. Each table has exactly one PK.</td><td>roll_no INT PRIMARY KEY</td></tr>
<tr><td><strong>Alternate Key</strong></td><td>Candidate keys NOT chosen as primary key. Could have been PK but weren't selected.</td><td>If roll_no is PK, then email is an alternate key</td></tr>
<tr><td><strong>Foreign Key</strong></td><td>An attribute referencing the PK of another table. Enforces <strong>referential integrity</strong>. CAN be NULL.</td><td>dept_id REFERENCES department(dept_id)</td></tr>
<tr><td><strong>Composite Key</strong></td><td>A primary key made of <strong>two or more attributes</strong> combined.</td><td>PRIMARY KEY(student_id, course_id) in Enrollment</td></tr>
</table></div>
<div class="hbox"><div class="hi">🔑</div><div><div class="hb-lbl">Remember This Hierarchy</div><div class="hb-txt">Super Key ⊇ Candidate Key. Every PK is a Candidate Key. Every Candidate Key is a Super Key. But NOT vice versa. Foreign Keys CAN be NULL (optional relationship). Primary Keys can NEVER be NULL.</div></div></div>`,

                    'Integrity Constraints': `
<div class="slabel">4 Types of Integrity Constraints</div>
<ul class="pts">
<li><strong>Domain Constraint</strong> — Value must be from the attribute's domain (allowed set of values). Age must be a positive integer. Grade must be in {A, B, C, D, F}. Enforced using <span class="ci">CHECK</span> constraints and data types.</li>
<li><strong>Entity Integrity</strong> — Primary key can <strong>NEVER be NULL</strong>. Every row must be uniquely identifiable. If PK is NULL, we can't tell rows apart — violates the fundamental purpose of a PK.</li>
<li><strong>Referential Integrity</strong> — A foreign key value must either <strong>match an existing PK</strong> in the referenced table, or be NULL. You can't enroll a student in a department that doesn't exist.</li>
<li><strong>Key Constraint</strong> — Primary key must be <strong>unique across all tuples</strong>. No two rows can have the same PK value. This is what makes each row identifiable.</li>
</ul>
<div class="code"><span class="kw">CREATE TABLE</span> student (
  roll_no   <span class="kw">INT</span> <span class="fn">PRIMARY KEY</span>,          <span class="cmt">-- Entity Integrity: NOT NULL + UNIQUE</span>
  name      <span class="kw">VARCHAR</span>(<span class="num">50</span>) <span class="fn">NOT NULL</span>,     <span class="cmt">-- Domain Constraint: can't be null</span>
  age       <span class="kw">INT</span> <span class="fn">CHECK</span>(age > 0),       <span class="cmt">-- Domain Constraint: age must be positive</span>
  dept_id   <span class="kw">INT</span> <span class="fn">REFERENCES</span> dept(id)   <span class="cmt">-- Referential Integrity: must exist in dept</span>
);</div>`,

                    'SQL Command Types': `
<div class="tbl-w"><table class="tbl"><tr><th>Category</th><th>Full Form</th><th>Commands</th><th>Purpose</th><th>Auto-Commit?</th></tr>
<tr><td><strong>DDL</strong></td><td>Data Definition Language</td><td>CREATE, ALTER, DROP, TRUNCATE, RENAME</td><td>Defines/modifies database structure (schema)</td><td>Yes — auto-committed</td></tr>
<tr><td><strong>DML</strong></td><td>Data Manipulation Language</td><td>SELECT, INSERT, UPDATE, DELETE</td><td>Retrieves or manipulates actual data (records)</td><td>No — needs COMMIT</td></tr>
<tr><td><strong>DCL</strong></td><td>Data Control Language</td><td>GRANT, REVOKE</td><td>Controls access permissions for users</td><td>Yes — auto-committed</td></tr>
<tr><td><strong>TCL</strong></td><td>Transaction Control Language</td><td>COMMIT, ROLLBACK, SAVEPOINT</td><td>Manages transaction boundaries</td><td>N/A — controls commits</td></tr>
</table></div>
<div class="hbox"><div class="hi">⚡</div><div><div class="hb-lbl">Exam Tip</div><div class="hb-txt">DDL commands are auto-committed — once you DROP a table, it's gone (no ROLLBACK). DML commands can be rolled back before COMMIT. TRUNCATE is DDL (not DML) — it removes ALL rows but keeps the table structure, and it's auto-committed.</div></div></div>`,

                    'ACID Properties': `
<div class="pill">ACID properties guarantee <strong>reliable transaction processing</strong>. Every database exam tests this. Know each property with a real-world example.</div>
<div class="tbl-w"><table class="tbl"><tr><th>Property</th><th>Meaning</th><th>Real-World Example</th><th>What Ensures It</th></tr>
<tr><td><strong>Atomicity</strong></td><td>All-or-nothing. If ANY step fails → entire transaction rolls back. No partial changes.</td><td>Bank transfer: debit from A + credit to B must BOTH succeed, or neither happens.</td><td>Transaction Manager + Rollback</td></tr>
<tr><td><strong>Consistency</strong></td><td>DB moves from one valid state to another. All constraints remain satisfied.</td><td>Account balance can never go negative if a CHECK constraint exists.</td><td>Integrity Constraints</td></tr>
<tr><td><strong>Isolation</strong></td><td>Concurrent transactions execute as if they're serial. Intermediate states are invisible.</td><td>Two tellers updating same account — neither sees the other's half-finished work.</td><td>Concurrency Control (Locks)</td></tr>
<tr><td><strong>Durability</strong></td><td>Once committed, changes persist permanently — even after a power failure or server crash.</td><td>You see "Transfer Successful" → power goes out → money is still transferred when power returns.</td><td>Write-Ahead Logging (WAL)</td></tr>
</table></div>
<div class="slabel">Detailed Breakdown for 8-Mark Answers</div>
<ul class="pts">
<li><strong>Atomicity ("All or Nothing"):</strong> A transaction is an indivisible unit. Consider transferring ₹1000 from Account A to B: Step 1 = Debit A, Step 2 = Credit B. If Step 2 fails (system crash), Step 1 must be undone (rolled back). Partial execution is never allowed. The Transaction Manager ensures this using undo logs.</li>
<li><strong>Consistency ("Valid State → Valid State"):</strong> The database must always satisfy all defined constraints before and after a transaction. If a constraint says balance ≥ 0, then no transaction can make balance negative. If it tries, the transaction is aborted and rolled back.</li>
<li><strong>Isolation ("No Interference"):</strong> Even when multiple transactions run concurrently, each must behave as if it's the only one running. Transaction T1 should not see T2's intermediate (uncommitted) changes. Achieved through locking protocols and isolation levels.</li>
<li><strong>Durability ("Permanent After Commit"):</strong> Once a transaction is committed (COMMIT executed), its changes are permanent. Even if the system crashes immediately after, the changes survive. Ensured through write-ahead logging — changes are written to log files BEFORE being applied to the database.</li>
</ul>`
                },
                quiz: [
                    { q: "What is the difference between a Schema and an Instance?", opts: ["Schema is the data; instance is the structure", "Schema is the structure; instance is the current data", "They mean the same thing", "Schema is for tables; instance is for rows"], ans: 1, exp: "Schema = the design/blueprint (structure). Instance = the actual data at a given point in time (snapshot)." },
                    { q: "Which key can have NULL values?", opts: ["Primary Key", "Foreign Key", "Candidate Key", "Super Key"], ans: 1, exp: "Foreign keys CAN be NULL (if the relationship is optional). Primary keys can NEVER be NULL." },
                    { q: "What does Atomicity in ACID mean?", opts: ["All data is encrypted", "Operations are fast", "Transaction is all-or-nothing — partial failure = full rollback", "Data is consistent after each operation"], ans: 2, exp: "Atomicity = indivisible unit. If any part of a transaction fails, ALL changes are rolled back." },
                    { q: "CREATE TABLE and ALTER TABLE are examples of:", opts: ["DML commands", "DDL commands", "DCL commands", "TCL commands"], ans: 1, exp: "DDL (Data Definition Language) = CREATE, ALTER, DROP. These define the structure of the database." },
                    { q: "A minimal super key with no extra attributes is called:", opts: ["Foreign Key", "Primary Key", "Candidate Key", "Composite Key"], ans: 2, exp: "Candidate Key = minimal super key. It can uniquely identify rows with no redundant attributes." },
                    { q: "Entity Integrity means:", opts: ["Foreign key must match existing PK", "Primary key can never be NULL", "All values must be atomic", "Data must be consistent"], ans: 1, exp: "Entity Integrity = PK can never be NULL. Every row must be uniquely identifiable through its primary key." },
                    { q: "GRANT and REVOKE are examples of:", opts: ["DDL", "DML", "DCL", "TCL"], ans: 2, exp: "DCL (Data Control Language) = GRANT (give permissions) and REVOKE (remove permissions)." },
                    { q: "Which ACID property ensures changes survive a power failure after COMMIT?", opts: ["Atomicity", "Consistency", "Isolation", "Durability"], ans: 3, exp: "Durability = once committed, changes are permanent and survive crashes. Ensured through write-ahead logging." }
                ]
            }
        ]
    }
];
