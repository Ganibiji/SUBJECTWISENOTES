# Advanced questions
A = "Advanced"
TR = "Triggers"
BK = "Bulk Processing"
DY = "Dynamic SQL & REF Cursors"
PF = "Performance & Tuning"
SC = "Security & Design"
OB = "Objects, JSON & Utilities"
TX = "Transactions & Locking"
SP = "Procedures & Functions"
EX = "Exception Handling"

Q = []
def q(*a): Q.append((A,) + a)

q(TX, "Write to an audit log even when the main transaction rolls back (AUTONOMOUS_TRANSACTION).",
  "Keep logging independent of the caller's commit or rollback.",
  "A procedure marked PRAGMA AUTONOMOUS_TRANSACTION runs in its own transaction. It must COMMIT or ROLLBACK itself before returning.",
  r"""CREATE OR REPLACE PROCEDURE log_msg(p_msg VARCHAR2) IS
  PRAGMA AUTONOMOUS_TRANSACTION;
BEGIN
  INSERT INTO app_log (logged_on, message) VALUES (SYSDATE, p_msg);
  COMMIT;
END;
/

BEGIN
  UPDATE employees SET salary = 0 WHERE emp_id = 101;
  log_msg('Attempted zero salary for 101');
  ROLLBACK;                     -- the UPDATE is undone
END;
/

SELECT message FROM app_log;""",
  "MESSAGE\n--------------------------------\nAttempted zero salary for 101",
  "The autonomous transaction cannot see uncommitted changes of the caller. Overuse can cause deadlocks between the two transactions.", "employees")

q(PF, "Return rows as they are produced with a PIPELINED table function.",
  "Stream rows to SQL without building the whole collection in memory.",
  "PIPE ROW sends each row to the consumer immediately. The function ends with a plain RETURN and is queried with TABLE().",
  r"""CREATE OR REPLACE TYPE t_row AS OBJECT (id NUMBER, label VARCHAR2(20));
/
CREATE OR REPLACE TYPE t_rows AS TABLE OF t_row;
/
CREATE OR REPLACE FUNCTION gen_rows(p_n NUMBER) RETURN t_rows PIPELINED IS
BEGIN
  FOR i IN 1 .. p_n LOOP
    PIPE ROW (t_row(i, 'Row ' || i));
  END LOOP;
  RETURN;
END;
/

SELECT * FROM TABLE(gen_rows(3));""",
  "ID LABEL\n-- ------\n 1 Row 1\n 2 Row 2\n 3 Row 3",
  "A pipelined function should not be called with a plain SELECT ... INTO. Always query it through TABLE().", "")

q(TR, "Fix the mutating table error (ORA-04091) with a compound trigger.",
  "Safely read the table that a row trigger is modifying.",
  "A row trigger cannot query its own table. A compound trigger collects the changed keys during row events and processes them in the AFTER STATEMENT section when the table is stable.",
  r"""CREATE OR REPLACE TRIGGER trg_emp_max_salary
FOR UPDATE OF salary ON employees
COMPOUND TRIGGER
  TYPE t_ids IS TABLE OF employees.emp_id%TYPE INDEX BY PLS_INTEGER;
  g_ids t_ids;

  AFTER EACH ROW IS
  BEGIN
    g_ids(g_ids.COUNT + 1) := :NEW.emp_id;
  END AFTER EACH ROW;

  AFTER STATEMENT IS
    v_max NUMBER;
  BEGIN
    SELECT MAX(salary) INTO v_max FROM employees;   -- allowed here
    DBMS_OUTPUT.PUT_LINE('Rows changed: ' || g_ids.COUNT ||
                         ', max salary now: ' || v_max);
    g_ids.DELETE;
  END AFTER STATEMENT;
END trg_emp_max_salary;
/

UPDATE employees SET salary = salary + 100 WHERE dept_id = 20;""",
  "Rows changed: 2, max salary now: 9000",
  "The collection variables live only for the duration of the triggering statement. Always clear them in AFTER STATEMENT.", "employees")

q(TR, "Make a join view updatable with an INSTEAD OF trigger.",
  "Allow DML on a view that Oracle cannot update on its own.",
  "An INSTEAD OF trigger replaces the DML on the view with your own logic against the base tables.",
  r"""CREATE OR REPLACE VIEW v_emp_dept AS
  SELECT e.emp_id, e.name, e.salary, d.dept_name
  FROM   employees e JOIN departments d ON d.dept_id = e.dept_id;

CREATE OR REPLACE TRIGGER trg_v_emp_dept_upd
INSTEAD OF UPDATE ON v_emp_dept
FOR EACH ROW
BEGIN
  UPDATE employees SET salary = :NEW.salary WHERE emp_id = :OLD.emp_id;
END;
/

UPDATE v_emp_dept SET salary = 9500 WHERE emp_id = 101;
SELECT salary FROM employees WHERE emp_id = 101;""",
  "SALARY\n------\n  9500",
  "INSTEAD OF triggers are always row-level and are defined on views only.", "employees, departments")

q(TX, "Process a work queue concurrently with FOR UPDATE SKIP LOCKED.",
  "Let several sessions take different rows without waiting.",
  "SKIP LOCKED ignores rows that another session has locked, so parallel workers each claim different rows.",
  r"""DECLARE
  CURSOR c IS
    SELECT emp_id FROM employees
    WHERE  status = 'NEW'
    FOR UPDATE SKIP LOCKED;
  v_id employees.emp_id%TYPE;
BEGIN
  OPEN c;
  FETCH c INTO v_id;                -- claims one unlocked row
  IF c%FOUND THEN
    UPDATE employees SET status = 'PROCESSING' WHERE CURRENT OF c;
    COMMIT;
    DBMS_OUTPUT.PUT_LINE('Claimed ' || v_id);
  END IF;
  CLOSE c;
END;
/""",
  "Session 1: Claimed 101\nSession 2: Claimed 102   (run at the same time)",
  "Assumes a status column on employees. Use NOWAIT to raise ORA-00054 immediately, or WAIT n to wait n seconds.", "employees")

q(BK, "Process only selected elements with FORALL ... INDICES OF.",
  "Skip deleted entries in a sparse collection.",
  "INDICES OF iterates over the indexes that actually exist. VALUES OF takes the indexes from a second collection.",
  r"""DECLARE
  TYPE t_ids IS TABLE OF NUMBER INDEX BY PLS_INTEGER;
  v_ids t_ids;
BEGIN
  v_ids(1) := 101; v_ids(2) := 102; v_ids(3) := 103;
  v_ids.DELETE(2);                           -- sparse now: 1, 3

  FORALL i IN INDICES OF v_ids
    UPDATE employees SET salary = salary + 50 WHERE emp_id = v_ids(i);
  DBMS_OUTPUT.PUT_LINE('Rows: ' || SQL%ROWCOUNT);
  ROLLBACK;
END;
/""",
  "Rows: 2",
  "FORALL i IN 1 .. v_ids.COUNT on this collection would fail with ORA-22160 (element at index [2] does not exist).", "employees")

q(DY, "Bulk collect the result of a dynamic query.",
  "Read many rows from SQL built at runtime.",
  "EXECUTE IMMEDIATE supports BULK COLLECT INTO so a dynamic query can fill a collection in one round trip.",
  r"""DECLARE
  TYPE t_names IS TABLE OF VARCHAR2(50);
  v_names t_names;
  v_table VARCHAR2(30) := DBMS_ASSERT.SQL_OBJECT_NAME('EMPLOYEES');
BEGIN
  EXECUTE IMMEDIATE
    'SELECT name FROM ' || v_table || ' WHERE salary > :min ORDER BY emp_id'
  BULK COLLECT INTO v_names
  USING 6000;
  DBMS_OUTPUT.PUT_LINE(v_names.COUNT || ' employees: ' || v_names(1) || ', ' || v_names(2) || ', ' || v_names(3));
END;
/""",
  "3 employees: Asha, Ravi, Meena",
  "DBMS_ASSERT.SQL_OBJECT_NAME raises ORA-44002 if the name is not an existing object, which blocks injection through the table name.", "employees")

q(DY, "Describe the columns of an unknown query with DBMS_SQL.",
  "Work with queries whose column list is only known at runtime.",
  "DBMS_SQL gives full control over parse, bind, describe, define and fetch steps. It is the choice when the number of columns is unknown.",
  r"""DECLARE
  c        INTEGER := DBMS_SQL.OPEN_CURSOR;
  v_cols   INTEGER;
  v_desc   DBMS_SQL.DESC_TAB;
BEGIN
  DBMS_SQL.PARSE(c, 'SELECT emp_id, name, salary FROM employees', DBMS_SQL.NATIVE);
  DBMS_SQL.DESCRIBE_COLUMNS(c, v_cols, v_desc);
  FOR i IN 1 .. v_cols LOOP
    DBMS_OUTPUT.PUT_LINE(i || ': ' || v_desc(i).col_name);
  END LOOP;
  DBMS_SQL.CLOSE_CURSOR(c);
END;
/""",
  "1: EMP_ID\n2: NAME\n3: SALARY",
  "Always CLOSE_CURSOR, also in the exception handler, or the cursor stays open until the session ends.", "")

q(PF, "Cache function results with RESULT_CACHE.",
  "Avoid repeating an expensive lookup for the same input.",
  "RESULT_CACHE stores the return value in the shared SGA result cache. Oracle invalidates the entry automatically when the underlying table changes.",
  r"""CREATE OR REPLACE FUNCTION dept_name_cached(p_id NUMBER)
RETURN VARCHAR2 RESULT_CACHE IS
  v departments.dept_name%TYPE;
BEGIN
  SELECT dept_name INTO v FROM departments WHERE dept_id = p_id;
  RETURN v;
END;
/

SELECT dept_name_cached(20) FROM dual;   -- first call reads the table
SELECT dept_name_cached(20) FROM dual;   -- second call is served from cache""",
  "DEPT_NAME_CACHED(20)\n--------------------\nSales",
  "Not suitable for functions that depend on session state (SYSDATE, package variables) or for tables that change constantly.", "departments")

q(SC, "Choose between definer's rights and invoker's rights.",
  "Control whose privileges a stored program uses.",
  "By default a program runs with the owner's privileges (AUTHID DEFINER). AUTHID CURRENT_USER runs it with the caller's privileges and name resolution.",
  r"""CREATE OR REPLACE PROCEDURE count_rows_invoker(p_table VARCHAR2)
AUTHID CURRENT_USER IS
  v_cnt NUMBER;
BEGIN
  EXECUTE IMMEDIATE
    'SELECT COUNT(*) FROM ' || DBMS_ASSERT.SQL_OBJECT_NAME(p_table)
  INTO v_cnt;
  DBMS_OUTPUT.PUT_LINE(p_table || ': ' || v_cnt);
END;
/

EXEC count_rows_invoker('EMPLOYEES')""",
  "EMPLOYEES: 6",
  "With invoker's rights the same call may hit a different table or fail with ORA-00942 for users who do not own or cannot access it.", "employees")

q(SC, "Prevent SQL injection in dynamic SQL.",
  "Compare an unsafe and a safe way to build a query.",
  "Concatenating user input into SQL lets an attacker change the statement. Bind variables keep input as data only.",
  r"""DECLARE
  v_input VARCHAR2(100) := 'x'' OR ''1''=''1';
  v_count NUMBER;
BEGIN
  -- UNSAFE: input becomes part of the SQL text
  EXECUTE IMMEDIATE
    'SELECT COUNT(*) FROM employees WHERE name = ''' || v_input || ''''
  INTO v_count;
  DBMS_OUTPUT.PUT_LINE('Unsafe : ' || v_count);

  -- SAFE: input is passed as a bind value
  EXECUTE IMMEDIATE
    'SELECT COUNT(*) FROM employees WHERE name = :n'
  INTO v_count USING v_input;
  DBMS_OUTPUT.PUT_LINE('Safe   : ' || v_count);
END;
/""",
  "Unsafe : 6\nSafe   : 0",
  "Binds protect values only. Identifiers (table and column names) must be whitelisted or checked with DBMS_ASSERT.", "employees")

q(SC, "Compile code conditionally with $IF directives.",
  "Keep one source that adapts to the database version or a debug flag.",
  "Conditional compilation evaluates $IF at compile time using package constants, DBMS_DB_VERSION or PLSQL_CCFLAGS. Unused branches are not compiled.",
  r"""ALTER SESSION SET PLSQL_CCFLAGS = 'debug_on:TRUE';

CREATE OR REPLACE PROCEDURE do_work IS
BEGIN
  $IF $$debug_on $THEN
    DBMS_OUTPUT.PUT_LINE('DEBUG: starting work');
  $END
  DBMS_OUTPUT.PUT_LINE('Work done');
END;
/

EXEC do_work""",
  "DEBUG: starting work\nWork done",
  "Changing the flag later has no effect until the unit is recompiled.", "")

q(OB, "Create an object type with a member function.",
  "Bundle data and behaviour in the database.",
  "An object type has attributes and methods. Its body implements the methods, and instances are created with the constructor.",
  r"""CREATE OR REPLACE TYPE t_rectangle AS OBJECT (
  width  NUMBER,
  height NUMBER,
  MEMBER FUNCTION area RETURN NUMBER
);
/
CREATE OR REPLACE TYPE BODY t_rectangle AS
  MEMBER FUNCTION area RETURN NUMBER IS
  BEGIN
    RETURN width * height;
  END;
END;
/

DECLARE
  r t_rectangle := t_rectangle(4, 5);
BEGIN
  DBMS_OUTPUT.PUT_LINE('Area = ' || r.area());
END;
/""",
  "Area = 20",
  "Once an object type has dependents (tables storing it), changing its attributes needs ALTER TYPE ... CASCADE.", "")

q(OB, "Query a collection stored inside a table column.",
  "Use nested tables in relational queries.",
  "A table can have a column whose type is a collection. TABLE(column) unnests it into rows.",
  r"""CREATE TYPE t_skills AS TABLE OF VARCHAR2(20);
/
CREATE TABLE emp_skills (emp_id NUMBER, skills t_skills)
  NESTED TABLE skills STORE AS emp_skills_nt;

INSERT INTO emp_skills VALUES (101, t_skills('SQL', 'PL/SQL', 'Java'));

SELECT e.emp_id, s.column_value AS skill
FROM   emp_skills e, TABLE(e.skills) s;""",
  "EMP_ID SKILL\n------ ------\n   101 SQL\n   101 PL/SQL\n   101 Java",
  "Without NESTED TABLE ... STORE AS the CREATE TABLE fails with ORA-22913.", "")

q(OB, "Schedule a stored procedure with DBMS_SCHEDULER.",
  "Run PL/SQL automatically at a given time.",
  "DBMS_SCHEDULER.CREATE_JOB defines what to run, how often (calendar syntax) and whether it starts enabled.",
  r"""BEGIN
  DBMS_SCHEDULER.CREATE_JOB(
    job_name        => 'NIGHTLY_CLEANUP',
    job_type        => 'STORED_PROCEDURE',
    job_action      => 'CLEANUP_PROC',
    start_date      => SYSTIMESTAMP,
    repeat_interval => 'FREQ=DAILY; BYHOUR=2; BYMINUTE=0',
    enabled         => TRUE);
END;
/

SELECT job_name, enabled, repeat_interval
FROM   user_scheduler_jobs;""",
  "JOB_NAME         ENABLED REPEAT_INTERVAL\n---------------- ------- ------------------------------\nNIGHTLY_CLEANUP  TRUE    FREQ=DAILY; BYHOUR=2; BYMINUTE=0",
  "The job runs in its own session, so SERVEROUTPUT messages are not visible. Log to a table instead. The user needs the CREATE JOB privilege.", "")

q(OB, "Write a text file with UTL_FILE.",
  "Export data from PL/SQL to the server file system.",
  "UTL_FILE works with a DIRECTORY object. Always close the file handle and handle errors.",
  r"""DECLARE
  f UTL_FILE.FILE_TYPE;
BEGIN
  f := UTL_FILE.FOPEN('EXPORT_DIR', 'employees.csv', 'W');
  FOR r IN (SELECT emp_id, name FROM employees ORDER BY emp_id) LOOP
    UTL_FILE.PUT_LINE(f, r.emp_id || ',' || r.name);
  END LOOP;
  UTL_FILE.FCLOSE(f);
EXCEPTION
  WHEN OTHERS THEN
    IF UTL_FILE.IS_OPEN(f) THEN UTL_FILE.FCLOSE(f); END IF;
    RAISE;
END;
/""",
  "File employees.csv on the server:\n101,Asha\n102,Ravi\n103,Meena\n104,John\n105,Priya\n106,Kiran",
  "Requires CREATE DIRECTORY EXPORT_DIR AS '/path' and READ/WRITE grant. The file is created on the database server, not the client machine.", "employees")

q(TX, "Detect and handle a deadlock (ORA-00060).",
  "Recover when two sessions lock each other's rows.",
  "Oracle detects deadlocks and rolls back the statement of one session with ORA-00060. Handle it by rolling back and retrying.",
  r"""DECLARE
  e_deadlock EXCEPTION;
  PRAGMA EXCEPTION_INIT(e_deadlock, -60);
BEGIN
  UPDATE accounts SET balance = balance - 10 WHERE acc_no = 'A-100';
  -- another session holds A-200 and waits for A-100 ...
  UPDATE accounts SET balance = balance + 10 WHERE acc_no = 'A-200';
  COMMIT;
EXCEPTION
  WHEN e_deadlock THEN
    ROLLBACK;
    DBMS_OUTPUT.PUT_LINE('Deadlock detected, retry later');
END;
/""",
  "Deadlock detected, retry later",
  "Prevent deadlocks by always locking rows in the same order (for example ascending account number).", "accounts")

q(SP, "Traverse a hierarchy using a recursive function.",
  "Build the management chain of an employee.",
  "A function can call itself. Each call moves one level up the manager chain and recursion stops when manager_id is NULL.",
  r"""CREATE OR REPLACE FUNCTION chain(p_emp_id NUMBER) RETURN VARCHAR2 IS
  v_name   employees.name%TYPE;
  v_mgr_id employees.manager_id%TYPE;
BEGIN
  SELECT name, manager_id INTO v_name, v_mgr_id
  FROM employees WHERE emp_id = p_emp_id;
  IF v_mgr_id IS NULL THEN
    RETURN v_name;
  END IF;
  RETURN v_name || ' -> ' || chain(v_mgr_id);
END;
/

SELECT chain(106) FROM dual;""",
  "CHAIN(106)\n-------------------------\nKiran -> Priya -> Asha",
  "Data with a cycle (A manages B, B manages A) recurses until ORA-00036 / stack error. SQL's CONNECT BY with NOCYCLE is often simpler.", "employees")

q(PF, "Measure the speedup of bulk operations over row-by-row processing.",
  "Prove with timing why bulk SQL matters.",
  "Row-by-row loops switch between the PL/SQL and SQL engines for every row. FORALL does it once. DBMS_UTILITY.GET_TIME returns hundredths of a second.",
  r"""DECLARE
  TYPE t_ids IS TABLE OF NUMBER INDEX BY PLS_INTEGER;
  v_ids t_ids;
  t0    NUMBER;
BEGIN
  FOR i IN 1 .. 50000 LOOP v_ids(i) := i; END LOOP;

  t0 := DBMS_UTILITY.GET_TIME;
  FOR i IN 1 .. v_ids.COUNT LOOP
    INSERT INTO big_test (id) VALUES (v_ids(i));
  END LOOP;
  DBMS_OUTPUT.PUT_LINE('Loop   : ' || (DBMS_UTILITY.GET_TIME - t0) || ' cs');
  ROLLBACK;

  t0 := DBMS_UTILITY.GET_TIME;
  FORALL i IN 1 .. v_ids.COUNT
    INSERT INTO big_test (id) VALUES (v_ids(i));
  DBMS_OUTPUT.PUT_LINE('FORALL : ' || (DBMS_UTILITY.GET_TIME - t0) || ' cs');
  ROLLBACK;
END;
/""",
  "Loop   : 310 cs\nFORALL : 18 cs      (numbers vary by system, FORALL is typically 10-30x faster)",
  "Assumes a table big_test(id NUMBER). For long operations, DBMS_PROFILER or DBMS_HPROF give per-line timings.", "")

q(PF, "Reduce memory with a SERIALLY_REUSABLE package.",
  "Free package state after each server call.",
  "A SERIALLY_REUSABLE package keeps its state only for the duration of one database call and returns memory to a pool, which is useful for web applications with many connections.",
  r"""CREATE OR REPLACE PACKAGE temp_state IS
  PRAGMA SERIALLY_REUSABLE;
  g_value NUMBER := 0;
END;
/

BEGIN
  temp_state.g_value := 99;
  DBMS_OUTPUT.PUT_LINE('Same call : ' || temp_state.g_value);
END;
/

BEGIN
  -- a new call: the package state has been reset
  DBMS_OUTPUT.PUT_LINE('Next call : ' || temp_state.g_value);
END;
/""",
  "Same call : 99\nNext call : 0",
  "Do not use SERIALLY_REUSABLE state in triggers or SQL, and never rely on it for values that must survive between calls.", "")

q(EX, "Log rejected rows during DML with DBMS_ERRLOG.",
  "Load data without the statement failing on the first bad row.",
  "DBMS_ERRLOG.CREATE_ERROR_LOG creates an error table. LOG ERRORS INTO writes failing rows there and lets the rest of the statement succeed.",
  r"""BEGIN
  DBMS_ERRLOG.CREATE_ERROR_LOG('EMPLOYEES', 'ERR_EMPLOYEES');
END;
/

INSERT INTO employees (emp_id, name, dept_id, salary)
SELECT emp_id, name, dept_id, salary FROM employees_stage
LOG ERRORS INTO err_employees ('load 2024-06') REJECT LIMIT UNLIMITED;

SELECT ora_err_number$, ora_err_mesg$, emp_id FROM err_employees;""",
  "ORA_ERR_NUMBER$ ORA_ERR_MESG$                         EMP_ID\n--------------- ------------------------------------ ------\n              1 ORA-00001: unique constraint violated       101",
  "Without REJECT LIMIT the default is 0, so the first error still aborts the statement. Direct-path insert can still fail on some unique violations.", "employees")

q(SC, "Avoid a blanket WHEN OTHERS THEN NULL.",
  "Recognize and fix a dangerous error-handling anti-pattern.",
  "Swallowing every error hides data problems and makes bugs hard to find. Handle specific exceptions and let the rest propagate after logging.",
  r"""-- Anti-pattern
BEGIN
  UPDATE employees SET salary = salary / 0;
EXCEPTION
  WHEN OTHERS THEN NULL;       -- error silently ignored
END;
/

-- Better
BEGIN
  UPDATE employees SET salary = salary / 0;
EXCEPTION
  WHEN ZERO_DIVIDE THEN
    log_msg('Division by zero in salary update');
    RAISE;
END;
/""",
  "Anti-pattern: no output, caller thinks it worked.\nBetter: error is logged and ORA-01476: divisor is equal to zero is raised to the caller.",
  "At minimum a WHEN OTHERS handler should log SQLERRM and DBMS_UTILITY.FORMAT_ERROR_BACKTRACE and then RAISE.", "employees")

q(PF, "Use NOCOPY to speed up large OUT parameters.",
  "Pass big collections by reference instead of copying.",
  "By default OUT and IN OUT parameters are copied in and out. NOCOPY is a hint that asks Oracle to pass by reference.",
  r"""CREATE OR REPLACE PACKAGE big_pkg IS
  TYPE t_tab IS TABLE OF VARCHAR2(100) INDEX BY PLS_INTEGER;
  PROCEDURE fill(p_tab IN OUT NOCOPY t_tab, p_n NUMBER);
END;
/
CREATE OR REPLACE PACKAGE BODY big_pkg IS
  PROCEDURE fill(p_tab IN OUT NOCOPY t_tab, p_n NUMBER) IS
  BEGIN
    FOR i IN 1 .. p_n LOOP
      p_tab(i) := 'row ' || i;
    END LOOP;
  END;
END;
/""",
  "Package created. fill() changes the caller's collection directly without copying it.",
  "It is only a hint. With NOCOPY, if the procedure fails halfway the caller's variable may keep the partial changes.", "")

q(PF, "Understand implicit bulk fetching in cursor FOR loops.",
  "Know that Oracle optimizes simple cursor loops automatically.",
  "From Oracle 10g with PLSQL_OPTIMIZE_LEVEL >= 2 the compiler fetches 100 rows at a time in a cursor FOR loop, so manual BULK COLLECT only helps when you need larger batches or the collection itself.",
  r"""SHOW PARAMETER plsql_optimize_level

BEGIN
  FOR r IN (SELECT emp_id, name FROM employees) LOOP
    NULL;    -- runs with an implicit array fetch size of 100
  END LOOP;
END;
/""",
  "NAME                  TYPE    VALUE\n--------------------- ------- -----\nplsql_optimize_level  integer 2",
  "The optimization is lost at level 0 or 1 and when the loop body calls COMMIT inside a FOR UPDATE loop.", "")

q(OB, "Build and read JSON using JSON_OBJECT_T.",
  "Create or parse JSON documents in PL/SQL.",
  "From Oracle 12.2 the JSON_OBJECT_T and JSON_ARRAY_T types let you build and navigate JSON without string concatenation.",
  r"""DECLARE
  o JSON_OBJECT_T := JSON_OBJECT_T();
  j JSON_OBJECT_T;
BEGIN
  o.put('id', 101);
  o.put('name', 'Asha');
  DBMS_OUTPUT.PUT_LINE(o.to_string);

  j := JSON_OBJECT_T.parse('{"dept":"Sales","size":2}');
  DBMS_OUTPUT.PUT_LINE(j.get_string('dept') || ' / ' || j.get_number('size'));
END;
/""",
  "{\"id\":101,\"name\":\"Asha\"}\nSales / 2",
  "get_string on a missing key returns NULL, but get_number on a string value can raise an error. Test with j.has('key') first.", "")

q(OB, "Validate text with regular expressions.",
  "Check formats like emails or phone numbers.",
  "REGEXP_LIKE and REGEXP_SUBSTR support POSIX-style patterns. In PL/SQL REGEXP_LIKE can be used directly in IF conditions.",
  r"""DECLARE
  v_email VARCHAR2(50) := 'asha.verma@example.com';
BEGIN
  IF REGEXP_LIKE(v_email, '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$') THEN
    DBMS_OUTPUT.PUT_LINE('Valid email, domain = ' ||
      REGEXP_SUBSTR(v_email, '@(.+)$', 1, 1, NULL, 1));
  ELSE
    DBMS_OUTPUT.PUT_LINE('Invalid email');
  END IF;
END;
/""",
  "Valid email, domain = example.com",
  "Regular expressions can be CPU-heavy. A simple check such as INSTR for '@' is faster when strict validation is not needed.", "")

q(PF, "Attach an application label to a session with DBMS_APPLICATION_INFO.",
  "Make a long-running job visible in V$SESSION.",
  "SET_MODULE and SET_SESSION_LONGOPS expose what a session is doing and how far it has progressed.",
  r"""BEGIN
  DBMS_APPLICATION_INFO.SET_MODULE('SALARY_BATCH', 'Recalculating salaries');
  FOR i IN 1 .. 3 LOOP
    DBMS_APPLICATION_INFO.SET_CLIENT_INFO('Step ' || i || ' of 3');
    DBMS_LOCK.SLEEP(1);
  END LOOP;
  DBMS_APPLICATION_INFO.SET_MODULE(NULL, NULL);
END;
/

-- from another session
SELECT module, action, client_info FROM v$session WHERE module = 'SALARY_BATCH';""",
  "MODULE       ACTION                  CLIENT_INFO\n------------ ----------------------- -----------\nSALARY_BATCH Recalculating salaries  Step 2 of 3",
  "Reading V$SESSION needs SELECT privilege on the view. DBMS_LOCK needs an explicit EXECUTE grant (newer versions offer DBMS_SESSION.SLEEP).", "")

q(EX, "Write a small assertion helper for unit-style tests.",
  "Verify procedures automatically before deployment.",
  "A test harness calls code with known input and compares to the expected output. Frameworks such as utPLSQL do this at scale, but the idea is simple.",
  r"""CREATE OR REPLACE PROCEDURE assert_equals(
  p_name VARCHAR2, p_expected NUMBER, p_actual NUMBER) IS
BEGIN
  IF p_expected = p_actual THEN
    DBMS_OUTPUT.PUT_LINE('PASS: ' || p_name);
  ELSE
    DBMS_OUTPUT.PUT_LINE('FAIL: ' || p_name ||
      ' expected ' || p_expected || ' got ' || p_actual);
  END IF;
END;
/

BEGIN
  assert_equals('annual salary of 101', 108000, get_annual_salary(101));
  assert_equals('bonus default 10%',    700,    calc_bonus(7000));
  assert_equals('deliberate failure',   1,      2);
END;
/""",
  "PASS: annual salary of 101\nPASS: bonus default 10%\nFAIL: deliberate failure expected 1 got 2",
  "Comparing with = treats NULL as unequal to everything. Add a NULL check for production-grade assertions.", "employees")

q(SP, "Create a pipelined function that reads a cursor.",
  "Expose filtered data as a SQL row source.",
  "Combining a cursor loop with PIPE ROW lets you transform data in PL/SQL and use it in SELECT, JOIN or WHERE clauses.",
  r"""CREATE OR REPLACE FUNCTION high_earners(p_min NUMBER) RETURN t_rows PIPELINED IS
BEGIN
  FOR r IN (SELECT emp_id, name FROM employees WHERE salary >= p_min ORDER BY salary DESC) LOOP
    PIPE ROW (t_row(r.emp_id, r.name));
  END LOOP;
  RETURN;
END;
/

SELECT * FROM TABLE(high_earners(6500));""",
  "ID LABEL\n-- ------\n101 Asha\n102 Ravi\n103 Meena",
  "Uses the t_row/t_rows types created in the PIPELINED question. A NO_DATA_NEEDED exception can occur if the consumer stops early (for example ROWNUM <= 1), and it should not be caught by WHEN OTHERS.", "employees")

q(SC, "Grant only EXECUTE on a package to protect the tables.",
  "Give users a controlled interface instead of table access.",
  "With definer's rights the package runs with its owner's privileges, so callers need EXECUTE on the package only, not privileges on the tables.",
  r"""-- as the schema owner
GRANT EXECUTE ON emp_pkg TO app_user;

-- as app_user
BEGIN
  emp_pkg.raise_salary(104, 5);       -- works
END;
/

SELECT * FROM hr.employees;           -- fails""",
  "PL/SQL procedure successfully completed.\nORA-00942: table or view does not exist",
  "Roles are disabled inside definer's rights programs, so the owner must hold direct (not role-based) table privileges.", "employees")

q(PF, "Use the PL/SQL hierarchical profiler to find slow code.",
  "Locate which subprogram consumes most of the time.",
  "DBMS_HPROF records time spent per subprogram into a trace file. The analyzer then shows function-level elapsed time and call counts.",
  r"""BEGIN
  DBMS_HPROF.START_PROFILING('PLSHPROF_DIR', 'run1.trc');
  emp_pkg.raise_salary(104, 5);
  DBMS_HPROF.STOP_PROFILING;
END;
/

-- analyze the trace file
DECLARE
  v_runid NUMBER;
BEGIN
  v_runid := DBMS_HPROF.ANALYZE('PLSHPROF_DIR', 'run1.trc');
  DBMS_OUTPUT.PUT_LINE('Run id: ' || v_runid);
END;
/""",
  "Run id: 1\n(then query DBMSHP_FUNCTION_INFO for function-level elapsed times)",
  "Needs a DIRECTORY object and the profiler tables created by dbmshptab.sql. Do not leave profiling enabled in production.", "employees")

q(TX, "Use a read-only transaction for a consistent report.",
  "See one snapshot of the data for the entire block.",
  "SET TRANSACTION READ ONLY gives statement-independent read consistency, so all queries show the data as of the start of the transaction.",
  r"""BEGIN
  SET TRANSACTION READ ONLY;
  DBMS_OUTPUT.PUT_LINE('Total 1: ' || get_total_salary);
  -- other sessions may commit changes here ...
  DBMS_OUTPUT.PUT_LINE('Total 2: ' || get_total_salary);
  COMMIT;
END;
/""",
  "Total 1: 35000\nTotal 2: 35000      (unchanged even if another session committed)",
  "DML in a read-only transaction raises ORA-01456. Assumes a helper function get_total_salary that sums salaries.", "employees")
