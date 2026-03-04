// DBMS Study Guide — Topic Data (Part 2: Models, ER, RA, Normalization)
CATS.push(
    {
        id: 'models', icon: '🗂️', bg: '#fdf0ff', name: 'Data Models',
        desc: 'Hierarchical, Network, Relational, ER, Object-Oriented',
        color: '#ff3f80',
        topics: [
            {
                id: 'datamodels', icon: '🗂️', bg: '#fdf0ff', title: 'Types of Data Models', xp: 100,
                tabs: ['Overview', 'Hierarchical & Network', 'Relational Model', '8-Mark Answer'],
                yt: [
                    { id: 'zSrHnKFsz3A', title: 'Types of Data Models in DBMS', ch: 'Gate Smashers · 1.2M views' },
                    { id: 'videoseries?si=DBMS&list=PLxCzCOWd7aiFAN6I8CuViBuCdJgiOkT2Y', title: 'DBMS Full Course Playlist', ch: 'Neso Academy · 90 videos' }
                ],
                content: {
                    'Overview': `
<div class="pill">A <strong>data model</strong> defines the logical structure of a database — how data is organized, stored, and accessed. There are 5 major models, but the <strong>Relational Model</strong> dominates today.</div>
<div class="tbl-w"><table class="tbl"><tr><th>Model</th><th>Structure</th><th>Key Feature</th><th>Era</th><th>Example Systems</th></tr>
<tr><td><strong>Hierarchical</strong></td><td>Tree (parent-child)</td><td>One parent per child, 1:M only</td><td>1960s</td><td>IBM IMS</td></tr>
<tr><td><strong>Network</strong></td><td>Graph (pointers)</td><td>Multiple parents allowed, M:M</td><td>1970s</td><td>CODASYL IDMS</td></tr>
<tr><td><strong>Relational</strong></td><td>2D Tables</td><td>SQL, set operations, formal math</td><td>1970s–now</td><td>MySQL, Oracle, PostgreSQL</td></tr>
<tr><td><strong>Entity-Relationship</strong></td><td>Entities + Relations</td><td>Visual design tool (not implementation)</td><td>1976–now</td><td>Used in design phase only</td></tr>
<tr><td><strong>Object-Oriented</strong></td><td>Objects + Classes</td><td>Inheritance, methods, encapsulation</td><td>1980s–now</td><td>db4o, ObjectDB (niche)</td></tr>
<tr><td><strong>Object-Relational</strong></td><td>Tables + Objects</td><td>Hybrid of OO + Relational</td><td>1990s–now</td><td>PostgreSQL, Oracle</td></tr>
</table></div>`,

                    'Hierarchical & Network': `
<div class="slabel">Hierarchical Model — Tree Structure</div>
<div class="diagram-box"><div class="diagram-title">🌳 Hierarchical Model Example</div><pre>
                    UNIVERSITY (Root)
                   /                 \\
              DEPARTMENT            HOSTEL
             /         \\              |
        FACULTY      STUDENT      ROOM_ALLOC
                       |
                    ENROLLMENT
    
    Rules: Each child has EXACTLY ONE parent.
           Only 1:M relationships supported.
           Navigation: must traverse top-down from root.
</pre></div>
<ul class="pts">
<li>Data organized in a <strong>tree structure</strong>. One root node, parent-child links. Each child has exactly <strong>ONE parent</strong> (except root).</li>
<li>Supports only <strong>1:M relationships</strong> natively. M:M is impossible without duplicating the entire child subtree.</li>
<li>Navigation is pointer-based — must traverse <strong>top-down from root</strong> to reach any record.</li>
<li><strong>Fast for hierarchical data</strong> (org charts, file systems, XML) but inflexible for everything else.</li>
<li><strong>Deletion Anomaly:</strong> Deleting a parent automatically deletes ALL children. Delete a department → lose all student records under it.</li>
<li><strong>Insertion Anomaly:</strong> Can't insert a child without the parent existing first.</li>
</ul>
<div class="slabel">Network Model — Graph Structure</div>
<ul class="pts">
<li>Extension of hierarchical — a child can have <strong>multiple parents</strong>. Data organized as a <strong>directed graph</strong> with pointer links.</li>
<li>Uses <strong>"Sets"</strong> — named relationships between parent and child record types. Multiple sets can share the same record.</li>
<li>Supports both <strong>1:M and M:M</strong> relationships natively — more flexible than hierarchical.</li>
<li><strong>Drawbacks:</strong> Extremely complex to design and maintain. Developer must know all physical paths (pointer chains). No declarative query language — every query is procedural (follow pointers step by step). Changes to DB structure require rewriting all navigation code.</li>
</ul>`,

                    'Relational Model': `
<div class="pill">Proposed by <strong>E.F. Codd in 1970</strong>. The dominant model today. Stores data in simple 2D tables. Relationships via foreign keys. Backed by formal mathematics (Relational Algebra & Calculus).</div>
<ul class="pts">
<li>Data stored in <strong>Relations (Tables)</strong>. Each table has a fixed schema (column names + data types).</li>
<li>Row = <strong>Tuple</strong>, Column = <strong>Attribute</strong>, Allowed Values = <strong>Domain</strong>.</li>
<li>Relationships expressed via <strong>Foreign Keys</strong> — no pointers, no physical links, just matching values.</li>
<li>Backed by <strong>Relational Algebra & Relational Calculus</strong> — formal mathematical foundation for query optimization.</li>
<li><strong>SQL</strong> is the standard language — declarative (say WHAT, not HOW), powerful, universal.</li>
</ul>
<div class="code"><span class="kw">CREATE TABLE</span> department (
  dept_id   <span class="kw">INT</span> <span class="fn">PRIMARY KEY</span>,
  dept_name <span class="kw">VARCHAR</span>(<span class="num">50</span>) <span class="fn">NOT NULL</span>
);
<span class="kw">CREATE TABLE</span> student (
  roll_no   <span class="kw">INT</span> <span class="fn">PRIMARY KEY</span>,
  name      <span class="kw">VARCHAR</span>(<span class="num">50</span>),
  dept_id   <span class="kw">INT</span> <span class="fn">REFERENCES</span> department(dept_id)  <span class="cmt">-- FK link</span>
);

<span class="cmt">-- Relationships via matching values, not pointers!</span>
<span class="kw">SELECT</span> s.name, d.dept_name
<span class="kw">FROM</span> student s <span class="kw">JOIN</span> department d
  <span class="kw">ON</span> s.dept_id = d.dept_id;</div>
<div class="slabel">Advantages vs Drawbacks</div>
<div class="tbl-w"><table class="tbl"><tr><th>Advantages</th><th>Drawbacks</th></tr>
<tr><td>Simple, intuitive table structure</td><td>Not ideal for complex objects (images, graphs)</td></tr>
<tr><td>Declarative SQL — easy to learn and use</td><td>JOINs across huge tables can be slow</td></tr>
<tr><td>Physical data independence built-in</td><td>"Impedance mismatch" with OO programming</td></tr>
<tr><td>Strong mathematical foundation</td><td>Schema changes can be costly in production</td></tr>
</table></div>`,

                    '8-Mark Answer': `
<div class="slabel">8-Mark Model Answer: Hierarchical Data Model</div>
<ul class="pts">
<li><strong>Definition:</strong> The Hierarchical Data Model organizes data as a tree structure with one root node. Each node represents a record type. Each child has exactly ONE parent, but a parent can have MANY children (1:M only).</li>
<li><strong>Structure:</strong> Records are linked by physical pointers in a parent-child hierarchy. Navigation is always top-down from root to leaf. Popularized by IBM's IMS (Information Management System) in the 1960s.</li>
<li><strong>Advantages:</strong> (1) Simple and easy to understand for genuinely hierarchical data like org charts. (2) Very fast retrieval when access pattern is always root-to-leaf. (3) Good for file directories, XML data, bill-of-materials.</li>
<li><strong>Disadvantages:</strong> (1) Cannot represent M:M relationships without data duplication. (2) Deleting a parent cascades deletion to ALL children — destructive. (3) Can't insert a child without the parent existing first. (4) Rigid — hard to restructure once built. (5) Complex queries require full tree traversal. (6) Real-world data is often NOT purely hierarchical.</li>
<li><strong>Conclusion:</strong> While useful for specific use cases, the hierarchical model's rigidity led to the development of the network model (allowing multiple parents) and eventually the relational model (using flexible tables and SQL).</li>
</ul>`
                },
                quiz: [
                    { q: "In the Hierarchical model, each child node has how many parents?", opts: ["Zero", "Exactly one", "One or more", "As many as needed"], ans: 1, exp: "Hierarchical model = strict tree structure. Each child has exactly ONE parent, making M:M relationships impossible." },
                    { q: "Which model was designed to overcome the hierarchical model's limitation by allowing multiple parents?", opts: ["Relational Model", "Object-Oriented Model", "Network Model", "ER Model"], ans: 2, exp: "Network Model extends hierarchical by allowing nodes to have multiple parents, supporting M:M relationships." },
                    { q: "In a relational model, a single row in a table is called a:", opts: ["Attribute", "Relation", "Tuple", "Domain"], ans: 2, exp: "Row = Tuple = Record. Column = Attribute = Field. Table = Relation. These are equivalent terms." },
                    { q: "Which data model is ONLY used during the design phase, not for implementation?", opts: ["Relational Model", "Hierarchical Model", "ER Model", "Network Model"], ans: 2, exp: "ER Model is a conceptual design tool. It's converted into a relational schema for actual implementation." },
                    { q: "Who proposed the Relational Model and in which year?", opts: ["IBM in 1960", "E.F. Codd in 1970", "ANSI in 1975", "Oracle in 1980"], ans: 1, exp: "E.F. Codd proposed the Relational Model in his 1970 paper at IBM, revolutionizing database design." },
                    { q: "What is the main disadvantage of the Relational Model?", opts: ["Can't handle M:M relationships", "Not ideal for complex objects, JOIN overhead", "Requires physical pointers", "Only one table allowed"], ans: 1, exp: "Relational model struggles with complex objects (multimedia) and can have performance issues with many JOINs." },
                    { q: "Deleting a parent node in a Hierarchical model:", opts: ["Has no effect", "Only deletes the parent", "Deletes parent and ALL children", "Moves children to root"], ans: 2, exp: "In hierarchical models, deleting a parent cascades to ALL children — a major deletion anomaly." },
                    { q: "The Network model uses which structure?", opts: ["Tree", "Graph", "Table", "Object"], ans: 1, exp: "Network model uses a graph structure (directed graph with pointers) allowing multiple parent-child relationships." }
                ]
            }
        ]
    },
    {
        id: 'er', icon: '📐', bg: '#e8f5e9', name: 'ER Diagrams & Case Studies',
        desc: 'Entities, attributes, relationships, Library & Banking ERDs',
        color: '#00c97a',
        topics: [
            {
                id: 'erbasics', icon: '📐', bg: '#e8f5e9', title: 'ER Model — Complete Guide', xp: 80,
                tabs: ['Entities & Attributes', 'Relationships & Participation', 'Cardinality Mapping', 'Extended ER', 'ER to SQL Conversion'],
                yt: [
                    { id: 'GnUzILm6Aw0', title: 'Introduction to ER Model | Entity Relationship Diagram', ch: 'Gate Smashers · 3M views' },
                    { id: 'hCaGMppuas8', title: 'Types of Attributes in ER Model', ch: 'Gate Smashers · 1.7M views' }
                ],
                content: {
                    'Entities & Attributes': `
<div class="pill">ER Model = visual blueprint for database design. Introduced by <strong>Peter Chen in 1976</strong>. Used to map real-world problems to database design BEFORE implementation.</div>
<div class="slabel">ER Notation Cheatsheet</div>
<div class="tbl-w"><table class="tbl"><tr><th>Shape</th><th>Represents</th><th>Example</th><th>How to Remember</th></tr>
<tr><td>Rectangle</td><td>Strong Entity</td><td>STUDENT, COURSE</td><td>Strong = solid rectangle</td></tr>
<tr><td>Double Rectangle</td><td>Weak Entity (depends on another)</td><td>DEPENDENT, SECTION</td><td>Double = "double dependent"</td></tr>
<tr><td>Diamond ◇</td><td>Relationship Set</td><td>ENROLLS, WORKS_FOR</td><td>Diamond connects entities</td></tr>
<tr><td>Double Diamond</td><td>Identifying Relationship (weak)</td><td>DEPENDS_ON</td><td>Identifies the weak entity</td></tr>
<tr><td>Oval / Ellipse</td><td>Attribute</td><td>name, age, salary</td><td>Regular property</td></tr>
<tr><td>Underlined Oval</td><td>Key Attribute (Primary Key)</td><td>emp_id, roll_no</td><td>Underline = unique identifier</td></tr>
<tr><td>Double Oval</td><td>Multivalued Attribute</td><td>phone_numbers, skills</td><td>Double = multiple values</td></tr>
<tr><td>Dashed Oval</td><td>Derived Attribute</td><td>age (from DOB)</td><td>Dashed = calculated, not stored</td></tr>
</table></div>
<div class="slabel">5 Types of Attributes — Know Each</div>
<ul class="pts">
<li><strong>Simple (Atomic)</strong> — Cannot be divided further. E.g., emp_id, salary, age. These are the most basic attributes.</li>
<li><strong>Composite</strong> — Can be divided into meaningful sub-parts. E.g., full_name → {first_name, middle_name, last_name}. Address → {street, city, pincode}. In SQL, use only the leaf sub-attributes as columns.</li>
<li><strong>Multivalued</strong> — Can have multiple values for one entity. E.g., employee with multiple phone numbers. Shown with double oval. In SQL → requires a <strong>separate table</strong>.</li>
<li><strong>Derived</strong> — Computed from another stored attribute, not stored physically. E.g., age derived from date_of_birth; tenure from hire_date. Shown with dashed oval.</li>
<li><strong>Null</strong> — May have no applicable value. E.g., middle_name is NULL for people without one. apartment_no is NULL for someone in a house.</li>
</ul>
<div class="slabel">Strong vs Weak Entities</div>
<ul class="pts">
<li><strong>Strong Entity</strong> — Has its own primary key. Can exist independently. E.g., EMPLOYEE, STUDENT, COURSE. Drawn as single rectangle.</li>
<li><strong>Weak Entity</strong> — Has NO sufficient key by itself. Depends on a "parent" (identifying) entity for its existence. E.g., DEPENDENT depends on EMPLOYEE — identified by (employee_id + dependent_name). Drawn as double rectangle. Connected via identifying relationship (double diamond).</li>
</ul>`,

                    'Relationships & Participation': `
<div class="slabel">Relationship Sets</div>
<ul class="pts">
<li>A <strong>relationship</strong> = an association between entities. E.g., student "enrolls_in" a course.</li>
<li>A <strong>relationship set</strong> = collection of all relationships of the same type between two entity sets.</li>
<li>Relationships can have their own <strong>descriptive attributes</strong>. E.g., the ENROLLS relationship has attributes like enrollment_date, grade.</li>
<li>The <strong>degree</strong> of a relationship = number of entity sets participating. Binary (2), Ternary (3), or n-ary.</li>
</ul>
<div class="slabel">Participation Constraints</div>
<div class="diagram-box"><div class="diagram-title">📐 Participation Types Diagram</div><pre>
    TOTAL PARTICIPATION (double line ═══)
    Every entity MUST participate in at least one relationship.
    Example: Every LOAN must have at least one BORROWER.
    
    ═══ LOAN ═══◇BORROWS◇─── CUSTOMER ───
    
    PARTIAL PARTICIPATION (single line ───)
    Some entities may NOT participate.
    Example: Not every EMPLOYEE manages a DEPARTMENT.
    
    ─── EMPLOYEE ───◇MANAGES◇═══ DEPARTMENT ═══
</pre></div>
<ul class="pts">
<li><strong>Total Participation (Double Line ═)</strong> — EVERY entity in the set MUST participate. E.g., every LOAN must be associated with a CUSTOMER — a loan can't exist without a borrower.</li>
<li><strong>Partial Participation (Single Line ─)</strong> — Some entities MAY not participate. E.g., not every EMPLOYEE manages a department — only managers do.</li>
</ul>`,

                    'Cardinality Mapping': `
<div class="slabel">4 Types of Mapping Cardinalities</div>
<div class="tbl-w"><table class="tbl"><tr><th>Cardinality</th><th>Meaning</th><th>ER Arrow</th><th>SQL Implementation</th><th>Real Example</th></tr>
<tr><td><strong>1:1</strong></td><td>Each A → at most one B</td><td>→ on both sides</td><td>FK in either table (prefer total side)</td><td>Employee ↔ ParkingSpot</td></tr>
<tr><td><strong>1:M</strong></td><td>One A → many B's</td><td>→ from 1-side only</td><td>FK in the "many" table</td><td>Department → Employees</td></tr>
<tr><td><strong>M:1</strong></td><td>Many A's → one B</td><td>→ toward 1-side</td><td>FK in the "many" table</td><td>Students → Department</td></tr>
<tr><td><strong>M:M</strong></td><td>Many A's → many B's</td><td>Lines on both sides</td><td>Creates a junction table</td><td>Student ↔ Course</td></tr>
</table></div>
<div class="hbox"><div class="hi">🎯</div><div><div class="hb-lbl">Golden Rule for SQL Conversion</div><div class="hb-txt">1:1 → FK in either table. 1:M → FK goes in the MANY side. M:M → ALWAYS creates a new junction table with composite PK from both FKs.</div></div></div>`,

                    'Extended ER': `
<div class="slabel">Specialization (Top-Down ↓)</div>
<ul class="pts">
<li>Start with a high-level entity, define <strong>sub-entities</strong> that are more specific. E.g., PERSON → EMPLOYEE, STUDENT.</li>
<li>Sub-entities <strong>inherit all attributes</strong> of the parent (attribute inheritance).</li>
<li><strong>Disjoint (d):</strong> An entity belongs to AT MOST ONE sub-entity. E.g., a person is either EMPLOYEE or STUDENT, not both.</li>
<li><strong>Overlapping (o):</strong> An entity can belong to MULTIPLE sub-entities. E.g., a person can be both EMPLOYEE and STUDENT.</li>
<li><strong>Total Specialization (double line):</strong> Every parent entity MUST belong to at least one sub-entity.</li>
<li><strong>Partial Specialization (single line):</strong> Some parent entities may not fit any sub-entity.</li>
</ul>
<div class="slabel">Generalization (Bottom-Up ↑)</div>
<ul class="pts">
<li>Opposite of specialization. Start with multiple specific entities, find <strong>common attributes</strong>, create a higher-level entity.</li>
<li>E.g., FACULTY + SECRETARY → EMPLOYEE (both share name, salary, hire_date).</li>
</ul>
<div class="slabel">Aggregation (Relationship of Relationships)</div>
<ul class="pts">
<li>Treats a relationship (and its entities) as a <strong>higher-level abstract entity</strong>.</li>
<li>Used when a relationship itself needs to participate in <strong>another relationship</strong>.</li>
<li>E.g., The relationship "EMPLOYEE works_on PROJECT" is aggregated, and then "MANAGER monitors (employee-works_on-project)".</li>
</ul>`,

                    'ER to SQL Conversion': `
<div class="slabel">Conversion Rules — Memorize These</div>
<div class="tbl-w"><table class="tbl"><tr><th>ER Element</th><th>SQL Mapping Rule</th></tr>
<tr><td>Strong Entity (simple attrs)</td><td>1 table. All attrs → columns. PK = key attribute.</td></tr>
<tr><td>Strong Entity (composite attr)</td><td>1 table. Use leaf sub-attributes only (not the composite name).</td></tr>
<tr><td>Strong Entity (multivalued attr)</td><td>2 tables: entity table + separate (entity_PK, multivalued_attr) table.</td></tr>
<tr><td>Weak Entity</td><td>1 table. PK = (identifying entity PK + discriminator). FK to parent.</td></tr>
<tr><td>1:1 Relationship</td><td>Add FK to either side (prefer side with total participation).</td></tr>
<tr><td>1:M Relationship</td><td>Add FK to the "M" (many) side. No new table needed.</td></tr>
<tr><td>M:M Relationship</td><td>New junction table with composite PK from both FKs + descriptive attrs.</td></tr>
</table></div>
<div class="code"><span class="cmt">-- 1:M: Department (1) → Employee (M)</span>
<span class="cmt">-- FK dept_id goes in Employee (many side)</span>
<span class="kw">CREATE TABLE</span> employee (
  emp_id  <span class="kw">INT</span> <span class="fn">PRIMARY KEY</span>,
  name    <span class="kw">VARCHAR</span>(<span class="num">50</span>),
  dept_id <span class="kw">INT</span> <span class="fn">REFERENCES</span> department(dept_id)
);

<span class="cmt">-- M:M: Student ↔ Course (via Enrollment junction)</span>
<span class="kw">CREATE TABLE</span> enrollment (
  roll_no   <span class="kw">INT</span> <span class="fn">REFERENCES</span> student(roll_no),
  course_id <span class="kw">INT</span> <span class="fn">REFERENCES</span> course(course_id),
  grade     <span class="kw">CHAR</span>(<span class="num">2</span>),
  <span class="fn">PRIMARY KEY</span>(roll_no, course_id)
);</div>`
                },
                quiz: [
                    { q: "What shape represents a WEAK ENTITY in an ER diagram?", opts: ["Single Rectangle", "Diamond", "Double Rectangle", "Double Oval"], ans: 2, exp: "Weak entity = double rectangle. It depends on another entity and can't exist alone." },
                    { q: "An employee with multiple phone numbers is an example of which attribute type?", opts: ["Derived", "Composite", "Simple", "Multivalued"], ans: 3, exp: "Multivalued = multiple values for one entity. Shown with double oval. Maps to a separate table in SQL." },
                    { q: "If every student MUST be enrolled in at least one course, this is called:", opts: ["Partial Participation", "Total Participation", "1:M Cardinality", "Aggregation"], ans: 1, exp: "Total Participation = every entity MUST participate. Shown with double line in ER diagrams." },
                    { q: "Which cardinality means ONE entity from A is associated with MANY from B?", opts: ["M:M", "1:1", "M:1", "1:M"], ans: 3, exp: "1:M = one-to-many. E.g., one department has many employees." },
                    { q: "Combining FACULTY and SECRETARY into EMPLOYEE (common attributes) is called:", opts: ["Specialization", "Aggregation", "Generalization", "Decomposition"], ans: 2, exp: "Generalization = bottom-up. Finding common features among entities and creating a higher-level entity." },
                    { q: "For a 1:M relationship, where does the foreign key go?", opts: ["In the '1' side table", "In the 'M' side table", "In a new junction table", "In both tables"], ans: 1, exp: "1:M → FK goes in the MANY side table. No new table needed." },
                    { q: "When converting a multivalued attribute to SQL, how many tables are created?", opts: ["1", "2", "3", "Depends on values"], ans: 1, exp: "2 tables: one for the entity, one separate table for (entity_PK, multivalued_value)." },
                    { q: "Aggregation in ER modeling is used when:", opts: ["Entities have common attributes", "A relationship participates in another relationship", "Keys need to be combined", "Tables need to be split"], ans: 1, exp: "Aggregation treats an entire relationship as a higher-level entity, allowing relationships between relationships." }
                ]
            },
            {
                id: 'libraryER', icon: '📚', bg: '#e8f5e9', title: 'Case Study — Library System', xp: 100,
                tabs: ['Entities & ER', 'SQL Schema', '16-Mark Answer'],
                yt: [{ id: '7VJaFJsfxUw', title: 'ER Diagram for Library Management System', ch: 'CS Knowledge · 500K views' }],
                content: {
                    'Entities & ER': `
<div class="pill">Library Management System — a classic exam case study. 4 core entities with an M:M relationship requiring a junction table.</div>
<div class="er-d">
<div class="er-e"><span class="en">📚 BOOK</span><span class="ea"><u>book_id</u><br>title, author<br>ISBN, copies</span></div>
<div class="er-r">BORROWS<br><small>M:M</small></div>
<div class="er-e"><span class="en">👤 MEMBER</span><span class="ea"><u>member_id</u><br>name, email<br>join_date</span></div>
</div>
<div class="er-d">
<div class="er-e"><span class="en">👨‍💼 LIBRARIAN</span><span class="ea"><u>staff_id</u><br>name, salary</span></div>
<div class="er-r">ISSUES<br><small>1:M</small></div>
<div class="er-e"><span class="en">📋 BORROW_TXN</span><span class="ea"><u>trans_id</u><br>issue_date<br>return_date, fine</span></div>
</div>
<div class="er-d">
<div class="er-e"><span class="en">📂 CATEGORY</span><span class="ea"><u>cat_id</u><br>cat_name</span></div>
<div class="er-r">BELONGS_TO<br><small>1:M</small></div>
<div class="er-e"><span class="en">📚 BOOK</span><span class="ea"><u>book_id</u></span></div>
</div>
<div class="slabel">Cardinalities Explained</div>
<ul class="pts">
<li><strong>MEMBER ↔ BOOK (M:M via BORROWS)</strong> — A member borrows many books; a book is borrowed by many members over time. Junction table BORROW stores trans_id, issue_date, return_date, fine.</li>
<li><strong>LIBRARIAN → BORROW_TXN (1:M)</strong> — One librarian processes many transactions. FK staff_id in BORROW_TXN.</li>
<li><strong>BOOK → CATEGORY (M:1)</strong> — Many books belong to one category. FK cat_id in BOOK table.</li>
<li><strong>MEMBER phone (Multivalued)</strong> — A member can have multiple phones → separate member_phone table.</li>
</ul>`,
                    'SQL Schema': `
<div class="code"><span class="kw">CREATE TABLE</span> category (
  cat_id    <span class="kw">INT</span> <span class="fn">PRIMARY KEY</span>,
  cat_name  <span class="kw">VARCHAR</span>(<span class="num">50</span>) <span class="fn">NOT NULL UNIQUE</span>
);
<span class="kw">CREATE TABLE</span> book (
  book_id   <span class="kw">INT</span> <span class="fn">PRIMARY KEY</span>,
  title     <span class="kw">VARCHAR</span>(<span class="num">100</span>) <span class="fn">NOT NULL</span>,
  author    <span class="kw">VARCHAR</span>(<span class="num">80</span>),
  ISBN      <span class="kw">CHAR</span>(<span class="num">13</span>) <span class="fn">UNIQUE</span>,
  copies    <span class="kw">INT</span> <span class="fn">DEFAULT</span> <span class="num">1</span> <span class="fn">CHECK</span>(copies >= 0),
  cat_id    <span class="kw">INT</span> <span class="fn">REFERENCES</span> category(cat_id)
);
<span class="kw">CREATE TABLE</span> member (
  member_id <span class="kw">INT</span> <span class="fn">PRIMARY KEY</span>,
  name      <span class="kw">VARCHAR</span>(<span class="num">80</span>) <span class="fn">NOT NULL</span>,
  email     <span class="kw">VARCHAR</span>(<span class="num">100</span>) <span class="fn">UNIQUE</span>,
  join_date <span class="kw">DATE</span> <span class="fn">DEFAULT</span> CURRENT_DATE
);
<span class="kw">CREATE TABLE</span> librarian (
  staff_id  <span class="kw">INT</span> <span class="fn">PRIMARY KEY</span>,
  name      <span class="kw">VARCHAR</span>(<span class="num">80</span>) <span class="fn">NOT NULL</span>,
  salary    <span class="kw">DECIMAL</span>(<span class="num">10,2</span>) <span class="fn">CHECK</span>(salary > 0)
);
<span class="cmt">-- M:M junction table</span>
<span class="kw">CREATE TABLE</span> borrow (
  trans_id    <span class="kw">INT</span> <span class="fn">PRIMARY KEY</span>,
  member_id   <span class="kw">INT</span> <span class="fn">REFERENCES</span> member(member_id),
  book_id     <span class="kw">INT</span> <span class="fn">REFERENCES</span> book(book_id),
  staff_id    <span class="kw">INT</span> <span class="fn">REFERENCES</span> librarian(staff_id),
  issue_date  <span class="kw">DATE</span> <span class="fn">NOT NULL</span>,
  due_date    <span class="kw">DATE</span>,
  return_date <span class="kw">DATE</span>,
  fine        <span class="kw">DECIMAL</span>(<span class="num">7,2</span>) <span class="fn">DEFAULT</span> <span class="num">0.00</span>
);
<span class="cmt">-- Multivalued phone → separate table</span>
<span class="kw">CREATE TABLE</span> member_phone (
  member_id    <span class="kw">INT</span> <span class="fn">REFERENCES</span> member(member_id),
  phone_number <span class="kw">CHAR</span>(<span class="num">10</span>),
  <span class="fn">PRIMARY KEY</span>(member_id, phone_number)
);</div>`,
                    '16-Mark Answer': `
<div class="slabel">16-Mark Model Answer: Library Management System ER Design</div>
<ul class="pts">
<li><strong>Requirements:</strong> Track books (book_id, title, author, ISBN, copies), members (member_id, name, email, phone, join_date), librarians (staff_id, name, salary), categories (cat_id, cat_name), and borrowing transactions.</li>
<li><strong>Entities:</strong> BOOK (PK: book_id), MEMBER (PK: member_id, multivalued: phone), LIBRARIAN (PK: staff_id), CATEGORY (PK: cat_id), BORROW (derived from M:M, PK: trans_id).</li>
<li><strong>MEMBER↔BOOK (M:M):</strong> A member borrows many books; a book is borrowed by many members over time. Resolved into BORROW junction table with descriptive attributes (issue_date, due_date, return_date, fine). Total participation on BORROW side.</li>
<li><strong>LIBRARIAN→BORROW (1:M):</strong> One librarian manages many transactions. FK (staff_id) in BORROW.</li>
<li><strong>BOOK→CATEGORY (M:1):</strong> Many books belong to one category. FK (cat_id) in BOOK.</li>
<li><strong>Multivalued Attribute:</strong> MEMBER phone maps to separate table member_phone(member_id FK, phone_number, composite PK).</li>
<li><strong>Constraints:</strong> NOT NULL on required fields, UNIQUE on email/ISBN, CHECK(copies≥0), DEFAULT for fine, REFERENCES for all FKs.</li>
</ul>`
                },
                quiz: [
                    { q: "In a library system, MEMBER↔BOOK (borrow) is which cardinality?", opts: ["1:1", "1:M", "M:1", "M:M"], ans: 3, exp: "M:M — one member borrows many books; one book is borrowed by many members over time." },
                    { q: "When an M:M relationship is converted to SQL, it becomes:", opts: ["A single table with NULLs", "Two separate tables", "A junction/bridge table", "A view"], ans: 2, exp: "M:M always creates a junction table with FKs to both parent tables." },
                    { q: "Where should issue_date and fine be stored?", opts: ["BOOK table", "MEMBER table", "BORROW junction table", "A separate table"], ans: 2, exp: "Descriptive attributes of a relationship go in the junction table." },
                    { q: "The LIBRARIAN to BORROW relationship is 1:M, meaning:", opts: ["One borrow per librarian", "Many librarians per borrow", "One librarian handles many borrows", "Each book has one librarian"], ans: 2, exp: "1:M = one librarian manages many borrow transactions. FK staff_id in BORROW." }
                ]
            },
            {
                id: 'bankingER', icon: '🏦', bg: '#e3f2fd', title: 'Case Study — Banking System', xp: 100,
                tabs: ['The 6 Entities', 'SQL Tables', 'Design Issues'],
                yt: [{ id: 'VsGR3aLFIp4', title: 'Banking ER Diagram & TRC Queries', ch: 'Education 4u · 450K views' }],
                content: {
                    'The 6 Entities': `
<div class="pill">The banking DB uses exactly <strong>6 entities</strong>. Classic exam question — know them cold.</div>
<div class="er-d">
<div class="er-e"><span class="en">🏦 BRANCH</span><span class="ea"><u>branch_name</u><br>branch_city<br>assets</span></div>
<div class="er-e"><span class="en">👤 CUSTOMER</span><span class="ea"><u>customer_name</u><br>street, city</span></div>
<div class="er-e"><span class="en">💰 ACCOUNT</span><span class="ea"><u>account_no</u><br>branch_name<br>balance</span></div>
<div class="er-e"><span class="en">📋 LOAN</span><span class="ea"><u>loan_no</u><br>branch_name<br>amount</span></div>
<div class="er-e"><span class="en">🔗 DEPOSITOR</span><span class="ea">customer_name<br>account_no</span></div>
<div class="er-e"><span class="en">🤝 BORROWER</span><span class="ea">customer_name<br>loan_no</span></div>
</div>
<ul class="pts">
<li><strong>CUSTOMER↔ACCOUNT (via DEPOSITOR, M:M)</strong> — One customer owns many accounts; one account can have multiple owners (joint accounts).</li>
<li><strong>CUSTOMER↔LOAN (via BORROWER, M:M)</strong> — One customer has many loans; one loan can have co-borrowers.</li>
<li><strong>BRANCH→ACCOUNT (1:M)</strong> — One branch holds many accounts. FK branch_name in ACCOUNT.</li>
<li><strong>BRANCH→LOAN (1:M)</strong> — One branch issues many loans. FK branch_name in LOAN.</li>
</ul>`,
                    'SQL Tables': `
<div class="code"><span class="kw">CREATE TABLE</span> branch (
  branch_name <span class="kw">VARCHAR</span>(<span class="num">50</span>) <span class="fn">PRIMARY KEY</span>,
  branch_city <span class="kw">VARCHAR</span>(<span class="num">50</span>),
  assets      <span class="kw">DECIMAL</span>(<span class="num">15,2</span>) <span class="fn">CHECK</span>(assets >= 0)
);
<span class="kw">CREATE TABLE</span> customer (
  customer_name   <span class="kw">VARCHAR</span>(<span class="num">60</span>) <span class="fn">PRIMARY KEY</span>,
  customer_street <span class="kw">VARCHAR</span>(<span class="num">100</span>),
  customer_city   <span class="kw">VARCHAR</span>(<span class="num">50</span>)
);
<span class="kw">CREATE TABLE</span> account (
  account_number <span class="kw">INT</span> <span class="fn">PRIMARY KEY</span>,
  branch_name    <span class="kw">VARCHAR</span>(<span class="num">50</span>) <span class="fn">REFERENCES</span> branch,
  balance        <span class="kw">DECIMAL</span>(<span class="num">12,2</span>) <span class="fn">CHECK</span>(balance >= 0)
);
<span class="kw">CREATE TABLE</span> loan (
  loan_number <span class="kw">INT</span> <span class="fn">PRIMARY KEY</span>,
  branch_name <span class="kw">VARCHAR</span>(<span class="num">50</span>) <span class="fn">REFERENCES</span> branch,
  amount      <span class="kw">DECIMAL</span>(<span class="num">12,2</span>) <span class="fn">CHECK</span>(amount > 0)
);
<span class="cmt">-- M:M junction tables</span>
<span class="kw">CREATE TABLE</span> depositor (
  customer_name  <span class="kw">VARCHAR</span>(<span class="num">60</span>) <span class="fn">REFERENCES</span> customer,
  account_number <span class="kw">INT</span> <span class="fn">REFERENCES</span> account,
  <span class="fn">PRIMARY KEY</span>(customer_name, account_number)
);
<span class="kw">CREATE TABLE</span> borrower (
  customer_name <span class="kw">VARCHAR</span>(<span class="num">60</span>) <span class="fn">REFERENCES</span> customer,
  loan_number   <span class="kw">INT</span> <span class="fn">REFERENCES</span> loan,
  <span class="fn">PRIMARY KEY</span>(customer_name, loan_number)
);</div>`,
                    'Design Issues': `
<div class="slabel">Bad Schema — The Lending Table Problem</div>
<div class="code"><span class="cmt">-- BAD: Everything in one table</span>
Lending(branch_name, branch_city, assets,
        customer_name, loan_number, amount)

<span class="cmt">-- 100 loans at Perryridge = 100 copies of</span>
<span class="cmt">-- branch_city and assets! Massive redundancy.</span></div>
<div class="slabel">Three Anomalies This Causes</div>
<ul class="pts">
<li><strong>Update Anomaly:</strong> Change Perryridge's city → must update EVERY row with that branch. Miss one → inconsistent data.</li>
<li><strong>Insertion Anomaly:</strong> Can't add a new branch without first having a loan — loan_number is part of the PK.</li>
<li><strong>Deletion Anomaly:</strong> Delete the last loan at a branch → ALL branch info (city, assets) permanently lost.</li>
</ul>
<div class="slabel">Good Schema — Decomposed</div>
<div class="code"><span class="cmt">-- GOOD: Separate concerns</span>
Branch(branch_name, branch_city, assets)
CustomerLoan(branch_name, customer_name, loan_number, amount)

<span class="cmt">-- Branch info stored ONCE. No redundancy.</span>
<span class="cmt">-- Lossless-join: Branch ⋈ CustomerLoan = Lending</span></div>`
                },
                quiz: [
                    { q: "How many entities are in the Banking ER diagram?", opts: ["4", "5", "6", "8"], ans: 2, exp: "6: BRANCH, CUSTOMER, ACCOUNT, LOAN, DEPOSITOR, BORROWER." },
                    { q: "Why is DEPOSITOR needed between CUSTOMER and ACCOUNT?", opts: ["1:1 relationship", "1:M relationship", "M:M relationship", "Weak entity"], ans: 2, exp: "Customer↔Account is M:M (multiple accounts, joint ownership). M:M needs a junction table." },
                    { q: "The BORROWER table's composite PK is:", opts: ["loan_number only", "customer_name only", "(customer_name, loan_number)", "(branch_name, loan_number)"], ans: 2, exp: "Junction tables use composite PK from both FKs: (customer_name, loan_number)." },
                    { q: "In the bad Lending table, changing Perryridge's city requires updating:", opts: ["Just one row", "The branch table only", "Every row with that branch", "The schema"], ans: 2, exp: "Update Anomaly — must update EVERY row mentioning Perryridge. Miss one → inconsistency." }
                ]
            }
        ]
    }
);
