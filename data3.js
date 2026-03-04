// DBMS Study Guide — Topic Data (Part 3: Relational Algebra + Normalization)
CATS.push(
    {
        id: 'queries', icon: '⚙️', bg: '#fff3e0', name: 'Relational Algebra & Queries',
        desc: 'RA operators, TRC, DRC, SQL equivalents, banking queries',
        color: '#ff6b35',
        topics: [
            {
                id: 'ra', icon: '⚙️', bg: '#fff3e0', title: 'Relational Algebra — Complete Guide', xp: 120,
                tabs: ['6 Fundamental Operators', 'Derived Operators & Calculus', 'Banking Practice Queries', '8-Mark Answer'],
                yt: [
                    { id: 'w4mnFbBnNEo', title: 'Relational Algebra — Select & Project Operations', ch: 'Gate Smashers · 1.5M views' },
                    { id: 'A_0lJ4653oE', title: 'Introduction to Normalization | Anomalies Explained', ch: 'Gate Smashers · 3.5M views' }
                ],
                content: {
                    '6 Fundamental Operators': `
<div class="pill">Relational Algebra is a <strong>procedural</strong> query language — you specify HOW to retrieve data step by step. It operates on relations (tables) and always returns a new relation. It's the <strong>mathematical foundation of SQL</strong>.</div>
<div class="hbox"><div class="hi">⚠️</div><div><div class="hb-lbl">Common Exam Trap</div><div class="hb-txt">σ (Sigma) = SELECT rows (equivalent to SQL WHERE clause). ∏ (Pi) = PROJECT columns (equivalent to SQL SELECT clause). Students consistently mix these up — remember: σ filters ROWS, ∏ picks COLUMNS.</div></div></div>
<div class="ra-grid">
<div class="rao"><div class="ra-sym">σ</div><div class="ra-nm">Select (Sigma)</div><div class="ra-nt">σ condition (R)</div><div class="ra-d">Filters ROWS matching a condition. Uses AND (∧), OR (∨), NOT (¬). Like WHERE in SQL. <strong>Horizontal operation</strong> — reduces the number of rows.</div><div class="ra-sq">SQL: SELECT * FROM R WHERE condition</div></div>
<div class="rao"><div class="ra-sym">∏</div><div class="ra-nm">Project (Pi)</div><div class="ra-nt">∏ a1, a2 (R)</div><div class="ra-d">Picks specific COLUMNS. Duplicates auto-removed (set result). Like SELECT DISTINCT. <strong>Vertical operation</strong> — reduces number of columns.</div><div class="ra-sq">SQL: SELECT DISTINCT a1, a2 FROM R</div></div>
<div class="rao"><div class="ra-sym">∪</div><div class="ra-nm">Union</div><div class="ra-nt">R ∪ S</div><div class="ra-d">All rows from R + S, duplicates removed. Both relations must be <strong>union-compatible</strong> (same number of columns, same domains). Commutative: R∪S = S∪R.</div><div class="ra-sq">SQL: SELECT * FROM R UNION SELECT * FROM S</div></div>
<div class="rao"><div class="ra-sym">−</div><div class="ra-nm">Set Difference</div><div class="ra-nt">R − S</div><div class="ra-d">Rows in R but NOT in S. <strong>Not commutative</strong>: R−S ≠ S−R. Both must be union-compatible.</div><div class="ra-sq">SQL: SELECT * FROM R EXCEPT SELECT * FROM S</div></div>
<div class="rao"><div class="ra-sym">×</div><div class="ra-nm">Cartesian Product</div><div class="ra-nt">R × S</div><div class="ra-d">Every row of R paired with every row of S. If |R|=n and |S|=m, result has <strong>n×m rows</strong> and degree = deg(R)+deg(S). Usually followed by σ to filter useful combinations.</div><div class="ra-sq">SQL: SELECT * FROM R, S</div></div>
<div class="rao"><div class="ra-sym">ρ</div><div class="ra-nm">Rename (Rho)</div><div class="ra-nt">ρ newName (R)</div><div class="ra-d">Renames a relation or its attributes. Essential for <strong>self-joins</strong> (need two different names for the same table).</div><div class="ra-sq">SQL: SELECT * FROM R AS newName</div></div>
</div>`,

                    'Derived Operators & Calculus': `
<div class="slabel">Natural Join ⋈ (Derived from ×, σ, ∏)</div>
<ul class="pts">
<li><strong>R ⋈ S</strong> — Joins R and S on ALL common attribute names. Automatically matches columns with same name and removes duplicates.</li>
<li>Equivalent to: <span class="ci">∏ required_attrs ( σ R.attr = S.attr (R × S) )</span></li>
<li>Example: employee ⋈ department — joins on dept_id (common column), returns employee info with department details.</li>
</ul>
<div class="slabel">Intersection ∩ & Division ÷</div>
<ul class="pts">
<li><strong>R ∩ S</strong> — Rows in BOTH R and S. Union-compatible required. Derived: R ∩ S = R − (R − S).</li>
<li><strong>R ÷ S</strong> — For "for all" queries. Returns rows from R where ALL combinations with S exist. Example: "Students who enrolled in ALL courses" → enrollment ÷ courses.</li>
</ul>
<div class="slabel">Outer Joins (Preserve unmatched rows)</div>
<ul class="pts">
<li><strong>Left Outer Join (⟕)</strong> — ALL rows from R + matching S rows. NULL where no match in S. SQL: LEFT JOIN.</li>
<li><strong>Right Outer Join (⟖)</strong> — ALL rows from S + matching R rows. NULL where no match in R.</li>
<li><strong>Full Outer Join (⟗)</strong> — ALL rows from both. NULLs on both unmatched sides.</li>
</ul>
<div class="slabel">TRC vs DRC vs Relational Algebra</div>
<div class="tbl-w"><table class="tbl"><tr><th>Aspect</th><th>Relational Algebra</th><th>TRC (Tuple Relational Calculus)</th><th>DRC (Domain Relational Calculus)</th></tr>
<tr><td><strong>Type</strong></td><td>Procedural (HOW)</td><td>Non-procedural (WHAT)</td><td>Non-procedural (WHAT)</td></tr>
<tr><td><strong>Variables</strong></td><td>Operations on tables</td><td>Tuple variables (whole rows)</td><td>Domain variables (column values)</td></tr>
<tr><td><strong>Format</strong></td><td>Step-by-step ops</td><td>{t | P(t)} — all tuples t where P is true</td><td>{⟨x,y⟩ | P(x,y)} — domain values</td></tr>
<tr><td><strong>Quantifiers</strong></td><td>None</td><td>∃ (exists), ∀ (for all)</td><td>∃ (exists), ∀ (for all)</td></tr>
<tr><td><strong>Basis for</strong></td><td>SQL query optimizer</td><td>SQL WHERE logic</td><td>QBE (Query By Example) tools</td></tr>
<tr><td><strong>Power</strong></td><td>Relationally Complete</td><td>Relationally Complete</td><td>Relationally Complete</td></tr>
</table></div>
<div class="hbox"><div class="hi">⚡</div><div><div class="hb-lbl">Key Exam Fact</div><div class="hb-txt">RA = PROCEDURAL (you specify HOW step by step). TRC/DRC = NON-PROCEDURAL (you specify WHAT you want, the system figures out HOW). SQL combines both — it's mostly declarative but can express procedural steps.</div></div></div>`,

                    'Banking Practice Queries': `
<div class="slabel">Schema Reminder</div>
<div class="code"><span class="cmt">-- loan(loan_number, branch_name, amount)</span>
<span class="cmt">-- borrower(customer_name, loan_number)</span>
<span class="cmt">-- account(account_number, branch_name, balance)</span>
<span class="cmt">-- depositor(customer_name, account_number)</span>
<span class="cmt">-- branch(branch_name, branch_city, assets)</span></div>
<div class="slabel">RA + SQL Side by Side</div>
<div class="code"><span class="cmt">-- Q1: All loans with amount > 1200</span>
<span class="op">σ</span> amount>1200 (loan)
<span class="cmt">-- SQL: SELECT * FROM loan WHERE amount > 1200;</span>

<span class="cmt">-- Q2: Get only loan_numbers for loans > 1200</span>
<span class="op">∏</span> loan_number ( <span class="op">σ</span> amount>1200 (loan) )
<span class="cmt">-- SQL: SELECT loan_number FROM loan WHERE amount > 1200;</span>

<span class="cmt">-- Q3: Customers with loans at "Perryridge"</span>
<span class="op">∏</span> customer_name (
  <span class="op">σ</span> branch_name=<span class="str">"Perryridge"</span> (borrower <span class="op">⋈</span> loan)
)
<span class="cmt">-- SQL: SELECT b.customer_name FROM borrower b</span>
<span class="cmt">--      JOIN loan l ON b.loan_number = l.loan_number</span>
<span class="cmt">--      WHERE l.branch_name = 'Perryridge';</span>

<span class="cmt">-- Q4: Customers with BOTH loan AND account</span>
<span class="op">∏</span> customer_name (borrower) <span class="op">∩</span> <span class="op">∏</span> customer_name (depositor)
<span class="cmt">-- SQL: SELECT customer_name FROM borrower</span>
<span class="cmt">--      INTERSECT SELECT customer_name FROM depositor;</span>

<span class="cmt">-- Q5: Customers with loan OR account (or both)</span>
<span class="op">∏</span> customer_name (borrower) <span class="op">∪</span> <span class="op">∏</span> customer_name (depositor)

<span class="cmt">-- Q6: Customers with account at Downtown but NOT Perryridge</span>
<span class="op">∏</span> cust ( <span class="op">σ</span> branch=<span class="str">'Downtown'</span> (depositor <span class="op">⋈</span> account) )
  <span class="op">−</span>  <span class="op">∏</span> cust ( <span class="op">σ</span> branch=<span class="str">'Perryridge'</span> (depositor <span class="op">⋈</span> account) )</div>
<div class="slabel">TRC Examples</div>
<div class="code"><span class="cmt">-- TRC: All loans > 1200</span>
{t | t ∈ loan ∧ t[amount] > 1200}

<span class="cmt">-- TRC: Customers with loans at Perryridge</span>
{t | ∃s ∈ borrower (t[customer_name] = s[customer_name]
     ∧ ∃u ∈ loan (u[loan_number] = s[loan_number]
     ∧ u[branch_name] = "Perryridge"))}

<span class="cmt">-- DRC: Loans > 1200 (domain variables)</span>
{⟨l, b, a⟩ | ⟨l, b, a⟩ ∈ loan ∧ a > 1200}</div>`,

                    '8-Mark Answer': `
<div class="slabel">8-Mark Model Answer: Relational Algebra</div>
<ul class="pts">
<li><strong>Definition:</strong> Relational Algebra is a procedural formal query language proposed by E.F. Codd. It operates on relations (tables) and always returns a new relation. It forms the mathematical foundation for SQL query optimization.</li>
<li><strong>σ (Select):</strong> Filters rows satisfying a condition. σ salary>50000 (employee) returns employees with salary > 50000. Equivalent to SQL WHERE clause. Can use ∧ (AND), ∨ (OR), ¬ (NOT).</li>
<li><strong>∏ (Project):</strong> Returns specific columns, eliminating duplicates. ∏ name,dept (employee) returns only name and department. Equivalent to SELECT DISTINCT.</li>
<li><strong>∪ (Union):</strong> Returns all rows from R and S, removing duplicates. Both must be union-compatible (same attributes, same domains). Commutative: R∪S = S∪R.</li>
<li><strong>− (Set Difference):</strong> Returns rows in R that are NOT in S. Not commutative: R−S ≠ S−R. Used for "find X but not Y" queries.</li>
<li><strong>× (Cartesian Product):</strong> Pairs every row of R with every row of S. Produces n×m rows. Usually followed by selection (σ) to extract meaningful combinations.</li>
<li><strong>ρ (Rename):</strong> Renames a relation to avoid ambiguity. Essential for self-joins where the same table appears twice in a query.</li>
<li><strong>Derived Operators:</strong> Natural Join (⋈), Intersection (∩ = R−(R−S)), Division (÷ for "for all" queries). These can all be expressed using the 6 fundamental operators.</li>
</ul>`
                },
                quiz: [
                    { q: "What does σ (Sigma) do in Relational Algebra?", opts: ["Selects specific columns", "Filters rows based on condition", "Combines two tables", "Renames a relation"], ans: 1, exp: "σ (Select/Sigma) filters ROWS. ∏ (Project/Pi) filters COLUMNS. Classic mix-up!" },
                    { q: "σ JOB='MANAGER' AND DEPTNO=20 (EMP) returns:", opts: ["All managers", "All rows from dept 20", "Managers in dept 20 only", "Column names JOB and DEPTNO"], ans: 2, exp: "σ applies both conditions simultaneously — only rows where job=MANAGER AND deptno=20." },
                    { q: "If table A has 3 rows and table B has 4 rows, A × B produces:", opts: ["7 rows", "1 row", "12 rows", "3 or 4 rows"], ans: 2, exp: "Cartesian Product: every row of A paired with every row of B = 3 × 4 = 12 rows." },
                    { q: "To find customers with loans at Perryridge, we join:", opts: ["loan and branch", "borrower and loan", "customer and branch", "account and depositor"], ans: 1, exp: "borrower has customer_name + loan_number. loan has loan_number + branch_name. Join them, filter by branch." },
                    { q: "TRC is classified as:", opts: ["Procedural", "Non-procedural", "Semi-procedural", "Object-oriented"], ans: 1, exp: "TRC is non-procedural — you describe WHAT (the predicate), not HOW. RA is procedural." },
                    { q: "R − S is NOT commutative. This means:", opts: ["R−S = S−R always", "R−S ≠ S−R in general", "Both give empty set", "Order doesn't matter"], ans: 1, exp: "Set Difference is NOT commutative. R−S gives rows in R not in S, while S−R gives rows in S not in R — different results." },
                    { q: "Division (÷) is used for which type of query?", opts: ["Find any match", "Find no matches", "Find ALL matches (for all)", "Count matches"], ans: 2, exp: "Division handles 'for all' queries — e.g., students who took ALL courses." },
                    { q: "∏ name (σ salary>50000 (employee)) in SQL is:", opts: ["SELECT * FROM employee WHERE salary>50000", "SELECT name FROM employee WHERE salary>50000", "SELECT DISTINCT name, salary FROM employee", "DELETE FROM employee WHERE salary>50000"], ans: 1, exp: "First σ filters rows (WHERE salary>50000), then ∏ picks the name column (SELECT name)." }
                ]
            }
        ]
    },
    {
        id: 'design', icon: '⚠️', bg: '#fff5f5', name: 'DB Design & Normalization',
        desc: 'Anomalies, functional dependencies, 1NF→2NF→3NF→BCNF, decomposition',
        color: '#ff2d55',
        topics: [
            {
                id: 'pitfalls', icon: '⚠️', bg: '#fff5f5', title: 'Pitfalls, Anomalies & Normalization', xp: 100,
                tabs: ['Design Pitfalls', 'Normal Forms 1NF→BCNF', 'Decomposition Rules', '8-Mark Answer'],
                yt: [
                    { id: 'A_0lJ4653oE', title: 'Introduction to Normalization | Anomalies Explained', ch: 'Gate Smashers · 3.5M views' },
                    { id: 'sI9vP53805w', title: 'All Normal Forms 1NF 2NF 3NF BCNF with Examples', ch: 'Gate Smashers · 2.4M views' }
                ],
                content: {
                    'Design Pitfalls': `
<div class="pill">A poorly designed relational schema causes <strong>data anomalies</strong>. The root cause is always the same: <strong>putting too many unrelated things in one table</strong> causing redundancy.</div>
<div class="slabel">The 2 Core Design Pitfalls</div>
<ul class="pts">
<li><strong>Redundancy</strong> — Same piece of information appears in many rows. Example: in Lending table, branch_name, branch_city, and assets all repeat for every single loan at that branch. 100 loans at Perryridge = 100 identical copies of Perryridge's city and assets data.</li>
<li><strong>Inability to Represent Information</strong> — Some facts simply cannot be stored without NULLs or inserting fake unrelated data. Example: a new branch with no loans yet cannot be added to the Lending table because loan_number is part of the PK.</li>
</ul>
<div class="slabel">3 Types of Anomalies — With Examples</div>
<ul class="pts">
<li><strong>Update Anomaly:</strong> Changing data in one row but not all other rows creates inconsistency. To change Perryridge's city from "Springfield" to "Portland", you must update EVERY row that mentions Perryridge. Miss even one → database now says Perryridge is in two different cities. <span class="t">Solution: Store branch info only once in a separate Branch table.</span></li>
<li><strong>Insertion Anomaly:</strong> Can't insert a fact without being forced to insert another unrelated fact. In the Lending table, you can't add a new branch "Eastside" without also adding a loan, because loan_number is part of the primary key and can't be NULL. <span class="t">Solution: Separate Branch table lets you add branches independently.</span></li>
<li><strong>Deletion Anomaly:</strong> Deleting intended data accidentally destroys unrelated data. Delete the last loan at a branch → ALL information about that branch (city, assets) is permanently lost — even though the branch still physically exists. <span class="t">Solution: Branch info survives in its own table regardless of loans.</span></li>
</ul>
<div class="slabel">Functional Dependencies (Foundation of Normalization)</div>
<ul class="pts">
<li><strong>X → Y</strong> (X functionally determines Y): For any two tuples with the same X value, they MUST have the same Y value.</li>
<li>Example: <span class="ci">student_id → name</span> — if two rows have same student_id, they must have same name.</li>
<li><strong>Partial Dependency:</strong> A non-key attribute depends on only PART of a composite key. Violates 2NF.</li>
<li><strong>Transitive Dependency:</strong> A non-key attribute depends on another non-key attribute (A→B→C where B is non-key). Violates 3NF.</li>
</ul>
<div class="hbox"><div class="hi">📌</div><div><div class="hb-lbl">The Formula to Remember</div><div class="hb-txt">Bad Design → Redundancy → 3 Anomalies (Insert / Update / Delete). Solution = Decompose + Normalize through 1NF → 2NF → 3NF → BCNF.</div></div></div>`,

                    'Normal Forms 1NF→BCNF': `
<div class="pill">Normalization = systematic process to <strong>reduce redundancy</strong> by decomposing tables. Each normal form fixes a specific type of problem.</div>
<div class="diagram-box"><div class="diagram-title">📐 Normalization Progression</div><pre>
  Unnormalized ──→ 1NF ──→ 2NF ──→ 3NF ──→ BCNF
                    │        │        │        │
                    │        │        │        └── Every determinant is superkey
                    │        │        └── No transitive dependencies
                    │        └── No partial dependencies
                    └── All values atomic (no lists)
                    
  Each level INCLUDES all rules of previous levels!
</pre></div>
<div class="slabel">1NF — First Normal Form</div>
<ul class="pts">
<li><strong>Rule:</strong> All attribute values must be <strong>atomic</strong> — no lists, no sets, no repeating groups in a single cell.</li>
<li><strong>Violation:</strong> A cell containing "Math, Physics, Chemistry" — multiple values in one cell.</li>
<li><strong>Fix:</strong> Separate each value into its own row, or create a separate table for the multivalued data.</li>
</ul>
<div class="slabel">2NF — Second Normal Form</div>
<ul class="pts">
<li><strong>Rule:</strong> Must be in 1NF AND every non-key attribute depends on the <strong>FULL primary key</strong> (not just part). Only applies when PK is composite.</li>
<li><strong>Violation (Partial Dependency):</strong> In <span class="ci">Enrollment(student_id, course_id, student_name, grade)</span> — student_name depends ONLY on student_id, not the full PK (student_id + course_id). This is a partial dependency.</li>
<li><strong>Fix:</strong> Decompose into <span class="ci">Student(student_id, student_name)</span> and <span class="ci">Enrollment(student_id, course_id, grade)</span>.</li>
</ul>
<div class="slabel">3NF — Third Normal Form</div>
<ul class="pts">
<li><strong>Rule:</strong> Must be in 2NF AND no non-key attribute depends on another non-key attribute (no <strong>transitive dependencies</strong>).</li>
<li><strong>Violation (Transitive Dependency):</strong> In <span class="ci">Employee(emp_id, dept_id, dept_name)</span> — dept_name depends on dept_id, which depends on emp_id. So dept_name transitively depends on emp_id through dept_id.</li>
<li><strong>Fix:</strong> Decompose into <span class="ci">Employee(emp_id, dept_id)</span> and <span class="ci">Department(dept_id, dept_name)</span>.</li>
</ul>
<div class="slabel">BCNF — Boyce-Codd Normal Form</div>
<ul class="pts">
<li><strong>Rule:</strong> Strictest version of 3NF. For EVERY functional dependency X → Y in the relation, X must be a <strong>superkey</strong>.</li>
<li>Eliminates all remaining anomalies. If a relation is in BCNF, it has no redundancy (in theory).</li>
<li>Every BCNF relation is in 3NF, but not every 3NF relation is in BCNF.</li>
</ul>
<div class="tbl-w"><table class="tbl"><tr><th>Normal Form</th><th>Rule</th><th>Eliminates</th><th>Fix Example</th></tr>
<tr><td><strong>1NF</strong></td><td>Atomic values only</td><td>Multi-valued cells</td><td>Split "Math,CS" into separate rows</td></tr>
<tr><td><strong>2NF</strong></td><td>No partial dependencies</td><td>Partial key deps</td><td>Move student_name out of Enrollment</td></tr>
<tr><td><strong>3NF</strong></td><td>No transitive dependencies</td><td>Transitive deps</td><td>Move dept_name to Department table</td></tr>
<tr><td><strong>BCNF</strong></td><td>Every determinant = superkey</td><td>All remaining anomalies</td><td>Stricter decomposition</td></tr>
</table></div>`,

                    'Decomposition Rules': `
<div class="slabel">3 Rules for Good Decomposition</div>
<ul class="pts">
<li><strong>1. Attribute Preservation</strong> — Every attribute in the original relation must appear in at least one decomposed relation. No attribute can be lost during decomposition.</li>
<li><strong>2. Lossless-Join Decomposition</strong> — When you natural join (⋈) the decomposed relations back together, you get the EXACT original relation. No spurious (fake) tuples added, no tuples missing.</li>
<li><strong>3. Dependency Preservation</strong> — All original functional dependencies can be verified using only the decomposed relations, without needing to join tables back together.</li>
</ul>
<div class="code"><span class="cmt">-- BAD: Everything in one table</span>
Lending(branch_name, branch_city, assets,
        customer_name, loan_number, amount)

<span class="cmt">-- GOOD: Properly decomposed (lossless-join)</span>
Branch(branch_name, branch_city, assets)
CustomerLoan(branch_name, customer_name, loan_number, amount)

<span class="cmt">-- Verify: Branch ⋈ CustomerLoan = original Lending ✓</span>
<span class="cmt">-- Common attribute: branch_name (is a key in Branch)</span>
<span class="cmt">-- Therefore: LOSSLESS-JOIN guaranteed</span></div>
<div class="hbox"><div class="hi">💡</div><div><div class="hb-lbl">Lossless-Join Test</div><div class="hb-txt">Decomposition into R1 and R2 is lossless if: R1 ∩ R2 → R1 or R1 ∩ R2 → R2 (the common attributes form a key for at least one of the decomposed relations).</div></div></div>`,

                    '8-Mark Answer': `
<div class="slabel">8-Mark Model Answer: Data Anomalies and Normalization</div>
<ul class="pts">
<li><strong>Introduction:</strong> Data Anomalies are inconsistencies arising from poor relational database design — specifically redundancy from improper normalization. Three types exist, all caused by cramming too many unrelated facts into one table.</li>
<li><strong>Update Anomaly:</strong> Same data stored in multiple rows — updating one without updating ALL creates inconsistency. In Lending table, changing Perryridge's city requires updating every row containing 'Perryridge'. One missed row = contradictory data.</li>
<li><strong>Insertion Anomaly:</strong> Impossible to insert a new fact without inserting other unrelated facts. Can't add a new branch to Lending without a loan, because loan_number is part of the composite PK and can't be NULL.</li>
<li><strong>Deletion Anomaly:</strong> Deleting one fact accidentally destroys another. Deleting the last loan at a branch permanently erases all branch information (city, assets) — even though the branch still exists.</li>
<li><strong>Solution — Normalization:</strong> Systematic decomposition: 1NF (atomic values) → 2NF (no partial dependencies) → 3NF (no transitive dependencies) → BCNF (every determinant is superkey). The Lending table is decomposed into Branch(branch_name, branch_city, assets) and CustomerLoan(branch_name, customer_name, loan_number, amount).</li>
<li><strong>Result:</strong> Branch info stored exactly once. Updates affect one row. New branches added without loans. Deleting loans doesn't destroy branch info. All three anomalies eliminated.</li>
</ul>`
                },
                quiz: [
                    { q: "Which anomaly means you can't add a new branch without first having a loan?", opts: ["Update Anomaly", "Deletion Anomaly", "Insertion Anomaly", "Redundancy"], ans: 2, exp: "Insertion Anomaly = can't insert one fact without inserting unrelated data (loan required for branch)." },
                    { q: "1NF requires that:", opts: ["No partial dependencies", "Every cell has one atomic value", "No transitive dependencies", "Primary key is defined"], ans: 1, exp: "1NF = all values atomic. Each cell holds exactly one value — no lists or sets." },
                    { q: "If StudentName depends only on StudentID (not full PK StudentID+CourseID), this violates:", opts: ["1NF", "2NF", "3NF", "BCNF"], ans: 1, exp: "2NF = no partial dependencies. Non-key attr must depend on the FULL composite key." },
                    { q: "In (EmpID, DeptID, DeptName), DeptName→DeptID→EmpID is a transitive dependency violating:", opts: ["1NF", "2NF", "3NF", "BCNF"], ans: 2, exp: "3NF = no transitive dependencies. Non-key attrs should depend ONLY on the PK directly." },
                    { q: "Lossless-join decomposition means:", opts: ["No data is deleted", "Joining decomposed tables gives the original exactly", "Tables are smaller", "No foreign keys needed"], ans: 1, exp: "Lossless-join = natural joining R1 and R2 back produces EXACTLY the original relation." },
                    { q: "BCNF requires that for every X→Y:", opts: ["Y is a key", "X is atomic", "X is a superkey", "Y is non-prime"], ans: 2, exp: "BCNF = strictest. For every functional dependency X→Y, X must be a superkey." },
                    { q: "Which normal form eliminates partial dependencies?", opts: ["1NF", "2NF", "3NF", "BCNF"], ans: 1, exp: "2NF eliminates partial dependencies. Each non-key attribute must depend on the FULL primary key." },
                    { q: "Redundancy in a database leads to:", opts: ["Better performance", "Data anomalies", "Faster queries", "More security"], ans: 1, exp: "Redundancy causes Update, Insertion, and Deletion anomalies — all forms of data inconsistency." }
                ]
            }
        ]
    }
);
