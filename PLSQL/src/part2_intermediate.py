# Intermediate questions
I = "Intermediate"
R = "Records & Collections"
BK = "Bulk Processing"
DY = "Dynamic SQL & REF Cursors"
EX = "Exception Handling"
PK = "Packages"
TR = "Triggers"
TX = "Transactions & Locking"
SP = "Procedures & Functions"
K = "Cursors & Queries"

Q = []
def q(*a): Q.append((I,) + a)

q(R, "Define and use a user-defined RECORD type.",
  "Group related fields that do not map to one table.",
  "TYPE ... IS RECORD declares a composite type whose fields can have different data types. Fields can be assigned individually or loaded with SELECT INTO.",
  r"""DECLARE
  TYPE t_emp IS RECORD (
    name   employees.name%TYPE,
    salary employees.salary%TYPE,
    label  VARCHAR2(20)
  );
  r t_emp;
BEGIN
  SELECT name, salary INTO r.name, r.salary
  FROM employees WHERE emp_id = 101;
  r.label := 'TOP EARNER';
  DBMS_OUTPUT.PUT_LINE(r.name || ' ' || r.salary || ' ' || r.label);
END;
/""",
  "Asha 9000 TOP EARNER",
  "Records cannot be compared with = directly. Compare field by field.", "employees")

q(R, "Store rows in an associative array (INDEX BY table).",
  "Keep a sparse in-memory lookup table.",
  "An associative array maps a key (PLS_INTEGER or VARCHAR2) to a value. It needs no EXTEND and can only live in PL/SQL.",
  r"""DECLARE
  TYPE t_names IS TABLE OF VARCHAR2(30) INDEX BY PLS_INTEGER;
  v_names t_names;
  i PLS_INTEGER;
BEGIN
  v_names(101) := 'Asha';
  v_names(102) := 'Ravi';
  v_names(105) := 'Priya';

  i := v_names.FIRST;
  WHILE i IS NOT NULL LOOP
    DBMS_OUTPUT.PUT_LINE(i || ' = ' || v_names(i));
    i := v_names.NEXT(i);
  END LOOP;
END;
/""",
  "101 = Asha\n102 = Ravi\n105 = Priya",
  "Reading a key that was never assigned raises NO_DATA_FOUND. Use EXISTS(key) to check first.", "")

q(R, "Create a nested table and add elements with EXTEND.",
  "Use a dense collection that can also be stored in a table column.",
  "A nested table must be initialized with its constructor and grown with EXTEND before assigning new elements.",
  r"""DECLARE
  TYPE t_list IS TABLE OF VARCHAR2(20);
  v_list t_list := t_list();
BEGIN
  v_list.EXTEND(2);
  v_list(1) := 'SQL';
  v_list(2) := 'PL/SQL';
  v_list.EXTEND;
  v_list(3) := 'Tuning';
  DBMS_OUTPUT.PUT_LINE('Count = ' || v_list.COUNT);
  DBMS_OUTPUT.PUT_LINE('Last  = ' || v_list(v_list.LAST));
END;
/""",
  "Count = 3\nLast  = Tuning",
  "Using an uninitialized (atomically NULL) collection raises ORA-06531: Reference to uninitialized collection.", "")

q(R, "Show the size limit of a VARRAY.",
  "Use a bounded, ordered collection.",
  "A VARRAY has a fixed maximum size declared in its type. EXTEND beyond that limit raises SUBSCRIPT_OUTSIDE_LIMIT.",
  r"""DECLARE
  TYPE t_top3 IS VARRAY(3) OF VARCHAR2(10);
  v_top t_top3 := t_top3('A', 'B', 'C');
BEGIN
  v_top.EXTEND;          -- already at the limit
EXCEPTION
  WHEN SUBSCRIPT_OUTSIDE_LIMIT THEN
    DBMS_OUTPUT.PUT_LINE('Limit = ' || v_top.LIMIT || ', count = ' || v_top.COUNT);
END;
/""",
  "Limit = 3, count = 3",
  "VARRAY elements cannot be deleted individually (only TRIM from the end or DELETE all).", "")

q(R, "Use collection methods EXISTS, COUNT, FIRST, LAST, PRIOR and DELETE.",
  "Navigate sparse collections safely.",
  "Collection methods tell you which indexes exist. On a sparse collection COUNT is not the same as LAST.",
  r"""DECLARE
  TYPE t_tab IS TABLE OF NUMBER INDEX BY PLS_INTEGER;
  v t_tab;
BEGIN
  v(1) := 10; v(5) := 50; v(10) := 100;
  DBMS_OUTPUT.PUT_LINE('COUNT=' || v.COUNT || ' FIRST=' || v.FIRST || ' LAST=' || v.LAST);
  DBMS_OUTPUT.PUT_LINE('PRIOR(10)=' || v.PRIOR(10));
  v.DELETE(5);
  DBMS_OUTPUT.PUT_LINE('EXISTS(5)=' || CASE WHEN v.EXISTS(5) THEN 'Y' ELSE 'N' END);
END;
/""",
  "COUNT=3 FIRST=1 LAST=10\nPRIOR(10)=5\nEXISTS(5)=N",
  "Looping FOR i IN 1 .. v.COUNT on a sparse collection raises NO_DATA_FOUND. Use FIRST/NEXT instead.", "")

q(R, "Build a lookup map with a VARCHAR2 key.",
  "Find a value by name instead of position.",
  "Associative arrays can be indexed by VARCHAR2, which makes them a quick in-memory dictionary.",
  r"""DECLARE
  TYPE t_map IS TABLE OF NUMBER INDEX BY VARCHAR2(30);
  v_dept t_map;
BEGIN
  FOR r IN (SELECT dept_name, dept_id FROM departments) LOOP
    v_dept(r.dept_name) := r.dept_id;
  END LOOP;
  DBMS_OUTPUT.PUT_LINE('Sales has id ' || v_dept('Sales'));
END;
/""",
  "Sales has id 20",
  "Keys are case-sensitive: v_dept('sales') raises NO_DATA_FOUND.", "departments")

q(R, "Combine nested tables with MULTISET operators.",
  "Do set operations on collections without loops.",
  "MULTISET UNION, INTERSECT and EXCEPT work on nested tables of the same type.",
  r"""DECLARE
  TYPE t_nums IS TABLE OF NUMBER;
  a t_nums := t_nums(1, 2, 3);
  b t_nums := t_nums(2, 3, 4);
  c t_nums;
BEGIN
  c := a MULTISET INTERSECT b;
  FOR i IN 1 .. c.COUNT LOOP
    DBMS_OUTPUT.PUT_LINE(c(i));
  END LOOP;
END;
/""",
  "2\n3",
  "MULTISET operators are not available for associative arrays or VARRAYs.", "")

q(BK, "Load query results into a collection with BULK COLLECT.",
  "Reduce context switches between the SQL and PL/SQL engines.",
  "BULK COLLECT fetches all rows in one round trip into a collection, which is much faster than fetching row by row.",
  r"""DECLARE
  TYPE t_names IS TABLE OF employees.name%TYPE;
  v_names t_names;
BEGIN
  SELECT name BULK COLLECT INTO v_names
  FROM   employees
  WHERE  dept_id = 20
  ORDER  BY emp_id;
  DBMS_OUTPUT.PUT_LINE('Fetched ' || v_names.COUNT || ' rows');
  FOR i IN 1 .. v_names.COUNT LOOP
    DBMS_OUTPUT.PUT_LINE(v_names(i));
  END LOOP;
END;
/""",
  "Fetched 2 rows\nMeena\nJohn",
  "BULK COLLECT never raises NO_DATA_FOUND. It returns an empty collection (COUNT = 0). Huge result sets can exhaust memory, so use LIMIT.", "employees")

q(BK, "Fetch in batches with BULK COLLECT ... LIMIT.",
  "Process large result sets without using too much PGA memory.",
  "FETCH ... BULK COLLECT INTO ... LIMIT n reads at most n rows per fetch. Test COUNT (not %NOTFOUND) to decide when to stop.",
  r"""DECLARE
  CURSOR c IS SELECT emp_id FROM employees ORDER BY emp_id;
  TYPE t_ids IS TABLE OF employees.emp_id%TYPE;
  v_ids t_ids;
BEGIN
  OPEN c;
  LOOP
    FETCH c BULK COLLECT INTO v_ids LIMIT 4;
    EXIT WHEN v_ids.COUNT = 0;
    DBMS_OUTPUT.PUT_LINE('Batch size: ' || v_ids.COUNT);
  END LOOP;
  CLOSE c;
END;
/""",
  "Batch size: 4\nBatch size: 2",
  "With EXIT WHEN c%NOTFOUND placed right after the fetch, the last partial batch (2 rows) would be skipped.", "employees")

q(BK, "Update many rows with FORALL.",
  "Send a DML statement for a whole collection in one call.",
  "FORALL binds every element of a collection to one DML statement and executes it with a single context switch.",
  r"""DECLARE
  TYPE t_ids IS TABLE OF NUMBER;
  v_ids t_ids := t_ids(101, 102);
BEGIN
  FORALL i IN 1 .. v_ids.COUNT
    UPDATE employees
    SET    salary = salary + 100
    WHERE  emp_id = v_ids(i);
  DBMS_OUTPUT.PUT_LINE('Rows updated: ' || SQL%ROWCOUNT);
  ROLLBACK;
END;
/""",
  "Rows updated: 2",
  "FORALL covers exactly one DML statement. It is not a loop, so you cannot put IF or other statements inside it.", "employees")

q(BK, "Continue a FORALL after errors with SAVE EXCEPTIONS.",
  "Collect all failures instead of stopping at the first.",
  "SAVE EXCEPTIONS lets FORALL process every element. Failures are reported at the end as ORA-24381 and detailed in SQL%BULK_EXCEPTIONS.",
  r"""DECLARE
  TYPE t_ids IS TABLE OF NUMBER;
  v_ids t_ids := t_ids(106, 101, 999, 102);
  e_bulk EXCEPTION;
  PRAGMA EXCEPTION_INIT(e_bulk, -24381);
BEGIN
  FORALL i IN 1 .. v_ids.COUNT SAVE EXCEPTIONS
    INSERT INTO employees (emp_id, name, dept_id, salary)
    VALUES (v_ids(i), 'Dup', 10, 1000);
EXCEPTION
  WHEN e_bulk THEN
    DBMS_OUTPUT.PUT_LINE('Failed: ' || SQL%BULK_EXCEPTIONS.COUNT);
    FOR j IN 1 .. SQL%BULK_EXCEPTIONS.COUNT LOOP
      DBMS_OUTPUT.PUT_LINE('Index ' || SQL%BULK_EXCEPTIONS(j).ERROR_INDEX ||
        ' -> ORA-' || LPAD(SQL%BULK_EXCEPTIONS(j).ERROR_CODE, 5, '0'));
    END LOOP;
    ROLLBACK;
END;
/""",
  "Failed: 3\nIndex 1 -> ORA-00001\nIndex 2 -> ORA-00001\nIndex 4 -> ORA-00001",
  "Ids 106, 101 and 102 already exist so they violate the primary key. Id 999 is new and is inserted (then rolled back). ERROR_INDEX is the collection index, not the emp_id.", "employees")

q(BK, "Capture changed values with the RETURNING INTO clause.",
  "Read the new value without a second query.",
  "RETURNING INTO returns column values of the rows just changed by an INSERT, UPDATE or DELETE.",
  r"""DECLARE
  v_new_salary employees.salary%TYPE;
BEGIN
  UPDATE employees
  SET    salary = salary * 1.10
  WHERE  emp_id = 102
  RETURNING salary INTO v_new_salary;
  DBMS_OUTPUT.PUT_LINE('New salary: ' || v_new_salary);
  ROLLBACK;
END;
/""",
  "New salary: 7700",
  "If the statement affects several rows, use RETURNING BULK COLLECT INTO a collection.", "employees")

q(DY, "Run a dynamic query with a bind variable.",
  "Execute SQL built at runtime without risking SQL injection.",
  "EXECUTE IMMEDIATE runs a string as SQL. Use :placeholders with USING so that values are passed as binds.",
  r"""DECLARE
  v_sql   VARCHAR2(200) := 'SELECT COUNT(*) FROM employees WHERE dept_id = :d';
  v_count NUMBER;
BEGIN
  EXECUTE IMMEDIATE v_sql INTO v_count USING 20;
  DBMS_OUTPUT.PUT_LINE('Employees in dept 20: ' || v_count);
END;
/""",
  "Employees in dept 20: 2",
  "Binds cannot replace identifiers such as table or column names. Those must be concatenated (after validating with DBMS_ASSERT).", "employees")

q(DY, "Run DDL dynamically from PL/SQL.",
  "Create or drop objects whose names are only known at runtime.",
  "DDL cannot appear directly in a PL/SQL block, so it is run with EXECUTE IMMEDIATE. DDL commits the current transaction.",
  r"""BEGIN
  EXECUTE IMMEDIATE 'CREATE TABLE temp_report (id NUMBER, note VARCHAR2(50))';
  DBMS_OUTPUT.PUT_LINE('Table created');
  EXECUTE IMMEDIATE 'DROP TABLE temp_report PURGE';
  DBMS_OUTPUT.PUT_LINE('Table dropped');
END;
/""",
  "Table created\nTable dropped",
  "Each DDL statement issues an implicit COMMIT. The user needs direct (not role-based) privileges for definer's rights procedures.", "")

q(DY, "Return a result set with a SYS_REFCURSOR.",
  "Hand query results to a caller or client application.",
  "A REF CURSOR is a pointer to a result set. OPEN ... FOR binds a query to it, and the caller fetches the rows.",
  r"""CREATE OR REPLACE FUNCTION get_dept_emps(p_dept NUMBER)
RETURN SYS_REFCURSOR IS
  rc SYS_REFCURSOR;
BEGIN
  OPEN rc FOR
    SELECT name, salary FROM employees
    WHERE dept_id = p_dept ORDER BY emp_id;
  RETURN rc;
END;
/

DECLARE
  rc  SYS_REFCURSOR;
  v_n employees.name%TYPE;
  v_s employees.salary%TYPE;
BEGIN
  rc := get_dept_emps(10);
  LOOP
    FETCH rc INTO v_n, v_s;
    EXIT WHEN rc%NOTFOUND;
    DBMS_OUTPUT.PUT_LINE(v_n || ' ' || v_s);
  END LOOP;
  CLOSE rc;
END;
/""",
  "Asha 9000\nRavi 7000",
  "The caller must close the cursor. A forgotten CLOSE leaks cursors and eventually causes ORA-01000: maximum open cursors exceeded.", "employees")

q(EX, "Show how an unhandled exception propagates to the outer block.",
  "Understand where an error is caught.",
  "If the inner block has no matching handler, the exception is raised again in the enclosing block, which can handle it.",
  r"""BEGIN
  BEGIN
    DBMS_OUTPUT.PUT_LINE('Inner start');
    RAISE NO_DATA_FOUND;
    DBMS_OUTPUT.PUT_LINE('never printed');
  END;
  DBMS_OUTPUT.PUT_LINE('never printed either');
EXCEPTION
  WHEN NO_DATA_FOUND THEN
    DBMS_OUTPUT.PUT_LINE('Handled in outer block');
END;
/""",
  "Inner start\nHandled in outer block",
  "An exception raised in the DECLARE section or in an exception handler is not caught by the same block's handlers.", "")

q(EX, "Name an Oracle error with PRAGMA EXCEPTION_INIT.",
  "Handle a numbered error by name.",
  "EXCEPTION_INIT associates a user-defined exception with an Oracle error code so it can have its own WHEN clause.",
  r"""DECLARE
  e_child_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(e_child_exists, -2292);
BEGIN
  DELETE FROM departments WHERE dept_id = 10;   -- has employees
EXCEPTION
  WHEN e_child_exists THEN
    DBMS_OUTPUT.PUT_LINE('Cannot delete: employees still reference this department');
    ROLLBACK;
END;
/""",
  "Cannot delete: employees still reference this department",
  "This assumes a foreign key employees.dept_id -> departments.dept_id. Use the negative error number (-2292), not 2292.", "departments, employees")

q(EX, "Log the exact line of an error with FORMAT_ERROR_BACKTRACE.",
  "Find where an exception originated.",
  "DBMS_UTILITY.FORMAT_ERROR_BACKTRACE returns the call stack from the point of the original error and should be called in the handler.",
  r"""BEGIN
  DECLARE
    v NUMBER;
  BEGIN
    v := 1 / 0;
  END;
EXCEPTION
  WHEN OTHERS THEN
    DBMS_OUTPUT.PUT_LINE(SQLERRM);
    DBMS_OUTPUT.PUT_LINE(DBMS_UTILITY.FORMAT_ERROR_BACKTRACE);
END;
/""",
  "ORA-01476: divisor is equal to zero\nORA-06512: at line 5",
  "The backtrace is overwritten by the next exception, so capture it first when you handle errors in nested handlers.", "")

q(EX, "Log an error and re-raise it.",
  "Record the failure but still let the caller know.",
  "A bare RAISE inside a handler re-raises the current exception with its original error code and message.",
  r"""DECLARE
  v NUMBER;
BEGIN
  v := TO_NUMBER('x');
EXCEPTION
  WHEN OTHERS THEN
    DBMS_OUTPUT.PUT_LINE('Logging: ' || SQLERRM);
    RAISE;
END;
/""",
  "Logging: ORA-01722: invalid number\nERROR at line 1:\nORA-01722: invalid number\nORA-06512: at line 6",
  "Writing RAISE_APPLICATION_ERROR instead of RAISE changes the error code and loses the original one.", "")

q(TX, "Use SAVEPOINT and ROLLBACK TO for a partial rollback.",
  "Undo part of a transaction while keeping the rest.",
  "ROLLBACK TO a savepoint undoes changes made after the savepoint but keeps earlier changes and the transaction open.",
  r"""BEGIN
  UPDATE employees SET salary = salary + 100 WHERE emp_id = 101;
  SAVEPOINT after_first;
  UPDATE employees SET salary = salary + 100 WHERE emp_id = 102;
  ROLLBACK TO after_first;
  COMMIT;     -- only the first update is saved
END;
/""",
  "Employee 101 salary = 9100\nEmployee 102 salary = 7000",
  "Savepoint names are scoped to the transaction. A COMMIT or full ROLLBACK removes all savepoints.", "employees")

q(TX, "Transfer money between two accounts atomically.",
  "Guarantee that both updates succeed or neither does.",
  "Group the two UPDATEs in one transaction, COMMIT on success and ROLLBACK when anything fails.",
  r"""DECLARE
  v_amount NUMBER := 1000;
  v_balance accounts.balance%TYPE;
BEGIN
  SELECT balance INTO v_balance FROM accounts WHERE acc_no = 'A-100' FOR UPDATE;
  IF v_balance < v_amount THEN
    RAISE_APPLICATION_ERROR(-20010, 'Insufficient funds');
  END IF;
  UPDATE accounts SET balance = balance - v_amount WHERE acc_no = 'A-100';
  UPDATE accounts SET balance = balance + v_amount WHERE acc_no = 'A-200';
  COMMIT;
EXCEPTION
  WHEN OTHERS THEN
    ROLLBACK;
    RAISE;
END;
/""",
  "A-100 = 4000\nA-200 = 2200",
  "FOR UPDATE locks the source row so that a concurrent session cannot spend the same money.", "accounts")

q(PK, "Create a package specification and body.",
  "Group related procedures and functions under one name.",
  "The specification lists the public interface. The body holds the implementation and any private helpers.",
  r"""CREATE OR REPLACE PACKAGE emp_pkg IS
  PROCEDURE raise_salary(p_emp_id NUMBER, p_pct NUMBER);
  FUNCTION  get_salary(p_emp_id NUMBER) RETURN NUMBER;
END emp_pkg;
/

CREATE OR REPLACE PACKAGE BODY emp_pkg IS
  -- private helper, not visible outside the package
  FUNCTION apply_pct(p_amt NUMBER, p_pct NUMBER) RETURN NUMBER IS
  BEGIN
    RETURN p_amt + p_amt * p_pct / 100;
  END;

  PROCEDURE raise_salary(p_emp_id NUMBER, p_pct NUMBER) IS
  BEGIN
    UPDATE employees
    SET    salary = apply_pct(salary, p_pct)
    WHERE  emp_id = p_emp_id;
  END;

  FUNCTION get_salary(p_emp_id NUMBER) RETURN NUMBER IS
    v NUMBER;
  BEGIN
    SELECT salary INTO v FROM employees WHERE emp_id = p_emp_id;
    RETURN v;
  END;
END emp_pkg;
/

BEGIN
  emp_pkg.raise_salary(104, 10);
  DBMS_OUTPUT.PUT_LINE(emp_pkg.get_salary(104));
  ROLLBACK;
END;
/""",
  "4400",
  "Every subprogram declared in the specification must be implemented in the body with an identical signature, or the body fails to compile.", "employees")

q(PK, "Demonstrate package state across calls in one session.",
  "Keep a value between calls without a table.",
  "Variables declared at package level are initialized once per session and keep their value between calls.",
  r"""CREATE OR REPLACE PACKAGE counter_pkg IS
  g_count NUMBER := 0;
  PROCEDURE bump;
END;
/
CREATE OR REPLACE PACKAGE BODY counter_pkg IS
  PROCEDURE bump IS
  BEGIN
    g_count := g_count + 1;
  END;
END;
/

BEGIN
  counter_pkg.bump;
  counter_pkg.bump;
  DBMS_OUTPUT.PUT_LINE('Count = ' || counter_pkg.g_count);
END;
/""",
  "Count = 2",
  "State is private to each session. Recompiling the package discards it and raises ORA-04068 for sessions that were using it.", "")

q(PK, "Overload a procedure inside a package.",
  "Provide several versions with different parameters.",
  "Overloaded subprograms share a name but differ in the number, order or datatype family of their parameters.",
  r"""CREATE OR REPLACE PACKAGE print_pkg IS
  PROCEDURE show(p_val NUMBER);
  PROCEDURE show(p_val VARCHAR2);
  PROCEDURE show(p_val DATE);
END;
/
CREATE OR REPLACE PACKAGE BODY print_pkg IS
  PROCEDURE show(p_val NUMBER)   IS BEGIN DBMS_OUTPUT.PUT_LINE('NUMBER : ' || p_val); END;
  PROCEDURE show(p_val VARCHAR2) IS BEGIN DBMS_OUTPUT.PUT_LINE('VARCHAR: ' || p_val); END;
  PROCEDURE show(p_val DATE)     IS BEGIN DBMS_OUTPUT.PUT_LINE('DATE   : ' || TO_CHAR(p_val, 'YYYY-MM-DD')); END;
END;
/

BEGIN
  print_pkg.show(42);
  print_pkg.show('hello');
  print_pkg.show(DATE '2024-05-01');
END;
/""",
  "NUMBER : 42\nVARCHAR: hello\nDATE   : 2024-05-01",
  "Two overloads that differ only in return type, or in parameter types of the same family (INTEGER vs NUMBER), cannot be distinguished.", "")

q(TR, "Set a column automatically with a BEFORE INSERT row trigger.",
  "Apply a default or standardize data on insert.",
  "A BEFORE ROW trigger can change :NEW values before the row is written.",
  r"""CREATE OR REPLACE TRIGGER trg_emp_bi
BEFORE INSERT ON employees
FOR EACH ROW
BEGIN
  :NEW.name := INITCAP(:NEW.name);
  IF :NEW.hire_date IS NULL THEN
    :NEW.hire_date := TRUNC(SYSDATE);
  END IF;
END;
/

INSERT INTO employees (emp_id, name, dept_id, salary)
VALUES (107, 'sunil KUMAR', 10, 4500);

SELECT name, hire_date FROM employees WHERE emp_id = 107;""",
  "NAME         HIRE_DATE\n------------ ----------\nSunil Kumar  15-JUN-24   (today)",
  ":NEW can be modified only in BEFORE triggers. In an AFTER trigger such an assignment raises ORA-04084.", "employees")

q(TR, "Write an audit row with an AFTER UPDATE trigger.",
  "Keep a history of salary changes.",
  ":OLD holds the values before the change and :NEW the values after it.",
  r"""CREATE OR REPLACE TRIGGER trg_emp_audit
AFTER UPDATE OF salary ON employees
FOR EACH ROW
WHEN (OLD.salary <> NEW.salary)
BEGIN
  INSERT INTO emp_audit (emp_id, old_salary, new_salary, changed_on)
  VALUES (:OLD.emp_id, :OLD.salary, :NEW.salary, SYSDATE);
END;
/

UPDATE employees SET salary = 7500 WHERE emp_id = 102;
SELECT emp_id, old_salary, new_salary FROM emp_audit;""",
  "EMP_ID OLD_SALARY NEW_SALARY\n------ ---------- ----------\n   102       7000       7500",
  "In the WHEN clause :OLD and :NEW are written without the colon. A NULL salary makes <> evaluate to NULL, so the trigger would not fire.", "employees")

q(TR, "Compare statement-level and row-level triggers.",
  "Choose the right trigger granularity.",
  "A row-level trigger (FOR EACH ROW) fires once per affected row. A statement-level trigger fires once per statement, even for zero rows.",
  r"""CREATE OR REPLACE TRIGGER trg_stmt
AFTER UPDATE ON employees
BEGIN
  DBMS_OUTPUT.PUT_LINE('Statement trigger fired once');
END;
/
CREATE OR REPLACE TRIGGER trg_row
AFTER UPDATE ON employees
FOR EACH ROW
BEGIN
  DBMS_OUTPUT.PUT_LINE('Row trigger for emp ' || :NEW.emp_id);
END;
/

UPDATE employees SET salary = salary WHERE dept_id = 20;""",
  "Row trigger for emp 103\nRow trigger for emp 104\nStatement trigger fired once",
  "Statement triggers cannot see :OLD/:NEW. The firing order between triggers of the same type is not guaranteed unless FOLLOWS is used.", "employees")

q(SP, "Create a DETERMINISTIC function and use it in SQL.",
  "Allow Oracle to cache results for identical inputs.",
  "DETERMINISTIC promises that the same input always returns the same output. It enables optimizations and is required for function-based indexes.",
  r"""CREATE OR REPLACE FUNCTION net_salary(p_gross NUMBER)
RETURN NUMBER DETERMINISTIC IS
BEGIN
  RETURN ROUND(p_gross * 0.80, 2);
END;
/

SELECT name, salary, net_salary(salary) AS net
FROM   employees
WHERE  dept_id = 10
ORDER  BY emp_id;""",
  "NAME   SALARY    NET\n------ ------ ------\nAsha     9000   7200\nRavi     7000   5600",
  "Declaring a function DETERMINISTIC when it reads tables or SYSDATE can return stale or wrong results.", "employees")

q(K, "Lock rows with FOR UPDATE and update via WHERE CURRENT OF.",
  "Change the row the cursor is positioned on.",
  "SELECT ... FOR UPDATE locks the selected rows. WHERE CURRENT OF updates the row just fetched without repeating the key.",
  r"""DECLARE
  CURSOR c IS
    SELECT emp_id, salary FROM employees
    WHERE  dept_id = 30
    FOR UPDATE OF salary;
BEGIN
  FOR r IN c LOOP
    UPDATE employees
    SET    salary = r.salary + 200
    WHERE  CURRENT OF c;
  END LOOP;
  COMMIT;
END;
/""",
  "Priya: 5500 -> 5700\nKiran: 3000 -> 3200",
  "COMMIT inside a FOR UPDATE cursor loop releases the locks, and the next fetch raises ORA-01002: fetch out of sequence.", "employees")

q(K, "Use MERGE inside PL/SQL to upsert data.",
  "Insert a row if it is new, otherwise update it.",
  "MERGE compares source and target on a key and runs the UPDATE or INSERT branch in one statement.",
  r"""BEGIN
  MERGE INTO employees t
  USING (SELECT 104 AS emp_id, 'John' AS name, 20 AS dept_id, 4500 AS salary FROM dual) s
  ON (t.emp_id = s.emp_id)
  WHEN MATCHED THEN
    UPDATE SET t.salary = s.salary
  WHEN NOT MATCHED THEN
    INSERT (emp_id, name, dept_id, salary)
    VALUES (s.emp_id, s.name, s.dept_id, s.salary);
  DBMS_OUTPUT.PUT_LINE('Rows merged: ' || SQL%ROWCOUNT);
  ROLLBACK;
END;
/""",
  "Rows merged: 1",
  "Columns used in the ON clause cannot be updated in the WHEN MATCHED branch.", "employees")

q(SP, "Return a collection from a function and query it with TABLE().",
  "Use PL/SQL results as if they were a table in SQL.",
  "A function can return a nested table of a SQL (schema-level) type. TABLE() converts the collection into rows.",
  r"""CREATE OR REPLACE TYPE t_num_list AS TABLE OF NUMBER;
/
CREATE OR REPLACE FUNCTION first_n(p_n NUMBER) RETURN t_num_list IS
  v t_num_list := t_num_list();
BEGIN
  FOR i IN 1 .. p_n LOOP
    v.EXTEND;
    v(i) := i * i;
  END LOOP;
  RETURN v;
END;
/

SELECT column_value AS square FROM TABLE(first_n(4));""",
  "SQUARE\n------\n     1\n     4\n     9\n    16",
  "The collection type must be created in SQL (CREATE TYPE). A type declared only inside a PL/SQL block cannot be used in a SELECT.", "")

q(K, "Nest cursor loops to produce a department report.",
  "Process parent rows and their child rows together.",
  "The outer loop reads each department and the inner loop reads its employees. This pattern is easy to read but runs one query per department.",
  r"""BEGIN
  FOR d IN (SELECT dept_id, dept_name FROM departments ORDER BY dept_id) LOOP
    DBMS_OUTPUT.PUT_LINE(d.dept_name || ':');
    FOR e IN (SELECT name FROM employees WHERE dept_id = d.dept_id ORDER BY emp_id) LOOP
      DBMS_OUTPUT.PUT_LINE('  - ' || e.name);
    END LOOP;
  END LOOP;
END;
/""",
  "Engineering:\n  - Asha\n  - Ravi\nSales:\n  - Meena\n  - John\nSupport:\n  - Priya\n  - Kiran\nFinance:",
  "Finance has no employees so the inner loop is empty. For large data a single JOIN query is usually faster than nested queries.", "departments, employees")

q(R, "Define a constrained SUBTYPE.",
  "Reuse a validated type definition.",
  "A SUBTYPE can add a size or range constraint, and NOT NULL, to an existing type.",
  r"""DECLARE
  SUBTYPE t_percent IS NUMBER(5,2) NOT NULL;
  SUBTYPE t_small   IS PLS_INTEGER RANGE 1 .. 10;
  v_rate t_percent := 12.5;
  v_rank t_small   := 3;
BEGIN
  DBMS_OUTPUT.PUT_LINE(v_rate || '% / rank ' || v_rank);
  v_rank := 11;      -- violates the range
EXCEPTION
  WHEN VALUE_ERROR THEN
    DBMS_OUTPUT.PUT_LINE('Rank out of range');
END;
/""",
  "12.5% / rank 3\nRank out of range",
  "A NOT NULL subtype must be initialized in its declaration.", "")

q(R, "Insert and update using a whole record.",
  "Avoid listing every column by hand.",
  "INSERT ... VALUES (record) and UPDATE ... SET ROW = record accept a %ROWTYPE record.",
  r"""DECLARE
  r employees%ROWTYPE;
BEGIN
  r.emp_id := 108; r.name := 'Neha'; r.dept_id := 30;
  r.salary := 4800; r.manager_id := 105; r.hire_date := SYSDATE;
  INSERT INTO employees VALUES r;

  r.salary := 5200;
  UPDATE employees SET ROW = r WHERE emp_id = r.emp_id;
  DBMS_OUTPUT.PUT_LINE('Rows: ' || SQL%ROWCOUNT);
  ROLLBACK;
END;
/""",
  "Rows: 1",
  "SET ROW updates every column including the primary key. A field you forgot to set will overwrite the column with NULL.", "employees")

q(R, "Load a table of records from a cursor.",
  "Cache query results in memory and use them repeatedly.",
  "BULK COLLECT INTO a collection of %ROWTYPE gives you the whole result as an indexed table of records.",
  r"""DECLARE
  TYPE t_emps IS TABLE OF employees%ROWTYPE INDEX BY PLS_INTEGER;
  v_emps t_emps;
BEGIN
  SELECT * BULK COLLECT INTO v_emps
  FROM employees WHERE dept_id = 30 ORDER BY emp_id;
  FOR i IN 1 .. v_emps.COUNT LOOP
    DBMS_OUTPUT.PUT_LINE(v_emps(i).name || ' ' || v_emps(i).salary);
  END LOOP;
END;
/""",
  "Priya 5500\nKiran 3000",
  "For large tables always use LIMIT, as the entire collection is held in session (PGA) memory.", "employees")

q(EX, "Convert a value safely using VALIDATE_CONVERSION or an exception.",
  "Reject invalid input without crashing the program.",
  "On Oracle 12.2+ VALIDATE_CONVERSION returns 1 if a conversion is possible. On older versions catch VALUE_ERROR or INVALID_NUMBER.",
  r"""DECLARE
  v_text VARCHAR2(10) := '12a';
  v_num  NUMBER;
  v_ok   NUMBER;
BEGIN
  SELECT VALIDATE_CONVERSION(v_text AS NUMBER) INTO v_ok FROM dual;
  IF v_ok = 1 THEN
    v_num := TO_NUMBER(v_text);
    DBMS_OUTPUT.PUT_LINE('Number: ' || v_num);
  ELSE
    DBMS_OUTPUT.PUT_LINE('Not a number: ' || v_text);
  END IF;
END;
/""",
  "Not a number: 12a",
  "VALIDATE_CONVERSION is a SQL function (Oracle 12.2+), so it must be called through a SQL statement such as SELECT ... FROM dual. A PL/SQL alternative is TO_NUMBER(v_text DEFAULT NULL ON CONVERSION ERROR).", "")

q(SP, "Write a function with a pass-through exception message.",
  "Return a clear error when a lookup fails.",
  "Handle NO_DATA_FOUND inside the function and convert it to an application error with a meaningful message.",
  r"""CREATE OR REPLACE FUNCTION get_dept_name(p_id NUMBER) RETURN VARCHAR2 IS
  v departments.dept_name%TYPE;
BEGIN
  SELECT dept_name INTO v FROM departments WHERE dept_id = p_id;
  RETURN v;
EXCEPTION
  WHEN NO_DATA_FOUND THEN
    RAISE_APPLICATION_ERROR(-20020, 'Department ' || p_id || ' not found');
END;
/

BEGIN
  DBMS_OUTPUT.PUT_LINE(get_dept_name(20));
  DBMS_OUTPUT.PUT_LINE(get_dept_name(99));
END;
/""",
  "Sales\nERROR at line 1:\nORA-20020: Department 99 not found\nORA-06512: at \"HR.GET_DEPT_NAME\", line 8",
  "When a function is called from SQL and raises NO_DATA_FOUND, the SQL statement can silently treat the row as missing in some contexts, so a custom error is safer.", "departments")

q(K, "Use a cursor variable with a strongly typed REF CURSOR.",
  "Pass a typed cursor to procedures.",
  "A strong REF CURSOR is tied to a return type (a record). The compiler checks that the fetch target matches.",
  r"""DECLARE
  TYPE t_rc IS REF CURSOR RETURN employees%ROWTYPE;
  rc t_rc;
  r  employees%ROWTYPE;
BEGIN
  OPEN rc FOR SELECT * FROM employees WHERE emp_id = 105;
  FETCH rc INTO r;
  DBMS_OUTPUT.PUT_LINE(r.name || ' / ' || r.salary);
  CLOSE rc;
END;
/""",
  "Priya / 5500",
  "A strong cursor can only be opened with a query whose columns match the return type. Use a weak cursor (SYS_REFCURSOR) for flexible queries.", "employees")

q(TX, "Control a transaction with COMMIT and ROLLBACK in a block.",
  "Make changes permanent or undo them explicitly.",
  "A transaction starts at the first DML and ends with COMMIT or ROLLBACK. Without either, the client decides what happens when the session ends.",
  r"""BEGIN
  UPDATE employees SET salary = salary + 500 WHERE emp_id = 106;
  IF SQL%ROWCOUNT = 1 THEN
    COMMIT;
    DBMS_OUTPUT.PUT_LINE('Committed');
  ELSE
    ROLLBACK;
    DBMS_OUTPUT.PUT_LINE('Rolled back');
  END IF;
END;
/""",
  "Committed",
  "Committing inside a loop for every row is slow and breaks atomicity. Commit once per business transaction.", "employees")
