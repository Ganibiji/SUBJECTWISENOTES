# Beginner questions (1-35)
# tuple: (level, category, title, purpose, how, code, out, edge, tables)
B = "Beginner"
F = "PL/SQL Fundamentals"
C = "Control Flow"
K = "Cursors & Queries"
E = "Exception Handling"
S = "Procedures & Functions"

Q = []
def q(*a): Q.append((B,) + a)

q(F, "Write an anonymous PL/SQL block that prints a message.",
  "Show the basic structure of a PL/SQL block.",
  "A block has an optional DECLARE section, a mandatory BEGIN ... END executable section and an optional EXCEPTION section. DBMS_OUTPUT.PUT_LINE writes to a buffer that the client prints when SERVEROUTPUT is ON.",
  r"""SET SERVEROUTPUT ON
BEGIN
  DBMS_OUTPUT.PUT_LINE('Hello, PL/SQL!');
END;
/""",
  "Hello, PL/SQL!",
  "Nothing is displayed if SERVEROUTPUT is OFF. The closing / is a SQL*Plus/SQLcl terminator, not part of PL/SQL.", "")

q(F, "Declare a variable that takes its data type from a table column.",
  "Keep PL/SQL variables in sync with the table definition.",
  "%TYPE copies the data type and size of a column. If the column definition changes, the variable follows after recompilation.",
  r"""DECLARE
  v_salary employees.salary%TYPE;
BEGIN
  SELECT salary INTO v_salary
  FROM   employees
  WHERE  emp_id = 101;
  DBMS_OUTPUT.PUT_LINE('Salary: ' || v_salary);
END;
/""",
  "Salary: 9000",
  "%TYPE does not copy the NOT NULL constraint of the column. SELECT INTO raises NO_DATA_FOUND if the row does not exist.", "employees")

q(F, "Fetch a complete row into a %ROWTYPE record.",
  "Hold all columns of a row in a single variable.",
  "%ROWTYPE builds a record with one field per column. Fields are accessed with dot notation, for example v_emp.name.",
  r"""DECLARE
  v_emp employees%ROWTYPE;
BEGIN
  SELECT * INTO v_emp FROM employees WHERE emp_id = 102;
  DBMS_OUTPUT.PUT_LINE(v_emp.name || ' earns ' || v_emp.salary);
END;
/""",
  "Ravi earns 7000",
  "SELECT * breaks if the column order or count differs from the record. Prefer an explicit column list in production code.", "employees")

q(F, "Declare a constant and use it in a calculation.",
  "Protect a value from being changed accidentally.",
  "CONSTANT variables must be given a value at declaration. Any later assignment is rejected at compile time.",
  r"""DECLARE
  c_tax_rate CONSTANT NUMBER := 0.18;
  v_amount   NUMBER := 1000;
  v_tax      NUMBER;
BEGIN
  v_tax := v_amount * c_tax_rate;
  DBMS_OUTPUT.PUT_LINE('Tax: ' || v_tax);
END;
/""",
  "Tax: 180",
  "Assigning to c_tax_rate fails compilation with PLS-00363: expression 'C_TAX_RATE' cannot be used as an assignment target.", "")

q(F, "Explain variable scope using nested blocks.",
  "Understand which variables are visible in which block.",
  "An inner block can see the variables of its enclosing block. If it declares a variable with the same name, the inner one hides (shadows) the outer one until the inner block ends.",
  r"""DECLARE
  v_msg VARCHAR2(20) := 'outer';
BEGIN
  DECLARE
    v_msg VARCHAR2(20) := 'inner';
  BEGIN
    DBMS_OUTPUT.PUT_LINE('Inside : ' || v_msg);
  END;
  DBMS_OUTPUT.PUT_LINE('Outside: ' || v_msg);
END;
/""",
  "Inside : inner\nOutside: outer",
  "Use a block label (<<outer_blk>>) and qualify the name (outer_blk.v_msg) to reach a shadowed variable.", "")

q(F, "Handle NULL values safely in a calculation.",
  "Avoid a NULL wiping out an arithmetic result.",
  "Any arithmetic with NULL returns NULL. NVL or COALESCE replace NULL with a default before the calculation.",
  r"""DECLARE
  v_base  NUMBER := 5000;
  v_bonus NUMBER;              -- NULL
  v_total NUMBER;
BEGIN
  v_total := v_base + NVL(v_bonus, 0);
  DBMS_OUTPUT.PUT_LINE('Total: ' || v_total);
END;
/""",
  "Total: 5000",
  "Without NVL the result is NULL and the output line would read 'Total: ' (concatenating NULL gives an empty string).", "")

q(F, "Print the value of a BOOLEAN variable.",
  "Work around the fact that PUT_LINE does not accept BOOLEAN.",
  "BOOLEAN can be TRUE, FALSE or NULL but cannot be concatenated or printed directly. Convert it with a CASE expression.",
  r"""DECLARE
  v_salary      NUMBER := 9000;
  v_high_earner BOOLEAN := (v_salary > 8000);
BEGIN
  DBMS_OUTPUT.PUT_LINE('High earner: ' ||
    CASE WHEN v_high_earner THEN 'TRUE'
         WHEN NOT v_high_earner THEN 'FALSE'
         ELSE 'NULL' END);
END;
/""",
  "High earner: TRUE",
  "BOOLEAN exists in PL/SQL but (before Oracle 23ai) not as a SQL column or bind type, so it cannot be returned from a SELECT.", "")

q(F, "Use common string functions inside PL/SQL.",
  "Manipulate text with UPPER, SUBSTR, LENGTH and INSTR.",
  "These SQL functions can be called directly in PL/SQL expressions. SUBSTR and INSTR are 1-based.",
  r"""DECLARE
  v_text VARCHAR2(30) := 'Oracle PL/SQL';
BEGIN
  DBMS_OUTPUT.PUT_LINE(UPPER(v_text));
  DBMS_OUTPUT.PUT_LINE(SUBSTR(v_text, 1, 6));
  DBMS_OUTPUT.PUT_LINE(LENGTH(v_text));
  DBMS_OUTPUT.PUT_LINE(INSTR(v_text, 'PL'));
END;
/""",
  "ORACLE PL/SQL\nOracle\n13\n8",
  "In Oracle an empty string is NULL, so LENGTH('') returns NULL, not 0.", "")

q(F, "Perform date arithmetic with ADD_MONTHS, LAST_DAY and TRUNC.",
  "Calculate dates without manual day counting.",
  "Adding a number to a DATE adds days. ADD_MONTHS moves by calendar months and LAST_DAY returns the final day of the month.",
  r"""DECLARE
  v_d DATE := DATE '2024-01-31';
BEGIN
  DBMS_OUTPUT.PUT_LINE(TO_CHAR(ADD_MONTHS(v_d, 1), 'YYYY-MM-DD'));
  DBMS_OUTPUT.PUT_LINE(TO_CHAR(LAST_DAY(v_d), 'YYYY-MM-DD'));
  DBMS_OUTPUT.PUT_LINE(TO_CHAR(v_d + 10, 'YYYY-MM-DD'));
END;
/""",
  "2024-02-29\n2024-01-31\n2024-02-10",
  "A DATE carries a time part. Use TRUNC(date) before comparing dates for equality.", "")

q(C, "Classify a salary using IF / ELSIF / ELSE.",
  "Choose one branch out of several ordered conditions.",
  "Conditions are tested top to bottom. The first TRUE branch runs and the rest are skipped, so the order of the conditions matters.",
  r"""DECLARE
  v_salary employees.salary%TYPE;
  v_grade  CHAR(1);
BEGIN
  SELECT salary INTO v_salary FROM employees WHERE emp_id = 103;
  IF v_salary >= 8000 THEN
    v_grade := 'A';
  ELSIF v_salary >= 6000 THEN
    v_grade := 'B';
  ELSE
    v_grade := 'C';
  END IF;
  DBMS_OUTPUT.PUT_LINE('Grade: ' || v_grade);
END;
/""",
  "Grade: B",
  "The keyword is ELSIF (not ELSEIF or ELSE IF). If v_salary is NULL every condition is NULL and the ELSE branch runs.", "employees")

q(C, "Use a searched CASE statement to map a code to a name.",
  "Replace long IF chains with a CASE.",
  "A CASE statement evaluates WHEN conditions in order. Unlike a CASE expression, it needs END CASE and raises CASE_NOT_FOUND if no branch matches and there is no ELSE.",
  r"""DECLARE
  v_dept_id NUMBER := 20;
  v_name    VARCHAR2(20);
BEGIN
  CASE v_dept_id
    WHEN 10 THEN v_name := 'Engineering';
    WHEN 20 THEN v_name := 'Sales';
    WHEN 30 THEN v_name := 'Support';
    ELSE v_name := 'Unknown';
  END CASE;
  DBMS_OUTPUT.PUT_LINE(v_name);
END;
/""",
  "Sales",
  "Omitting ELSE and passing 99 raises ORA-06592: CASE not found while executing CASE statement.", "departments")

q(C, "Use a numeric FOR loop to sum the numbers 1 to 5.",
  "Repeat a block a fixed number of times.",
  "The loop index is declared implicitly, is read-only inside the loop and disappears afterwards.",
  r"""DECLARE
  v_sum NUMBER := 0;
BEGIN
  FOR i IN 1 .. 5 LOOP
    v_sum := v_sum + i;
  END LOOP;
  DBMS_OUTPUT.PUT_LINE('Sum: ' || v_sum);
END;
/""",
  "Sum: 15",
  "If the lower bound is greater than the upper bound (5 .. 1) the loop body never runs.", "")

q(C, "Repeat work with a basic LOOP and EXIT WHEN.",
  "Run a loop until an explicit stop condition.",
  "A basic LOOP has no built-in end. EXIT WHEN is checked each time and leaves the loop when the condition is TRUE.",
  r"""DECLARE
  v_counter NUMBER := 1;
BEGIN
  LOOP
    DBMS_OUTPUT.PUT_LINE('Count: ' || v_counter);
    v_counter := v_counter + 1;
    EXIT WHEN v_counter > 3;
  END LOOP;
END;
/""",
  "Count: 1\nCount: 2\nCount: 3",
  "Forgetting to change the variable used in EXIT WHEN creates an infinite loop.", "")

q(C, "Calculate a factorial with a WHILE loop.",
  "Loop only while a condition remains true.",
  "A WHILE loop tests its condition before every iteration, so it can run zero times.",
  r"""DECLARE
  v_n    NUMBER := 5;
  v_fact NUMBER := 1;
BEGIN
  WHILE v_n > 1 LOOP
    v_fact := v_fact * v_n;
    v_n    := v_n - 1;
  END LOOP;
  DBMS_OUTPUT.PUT_LINE('5! = ' || v_fact);
END;
/""",
  "5! = 120",
  "For v_n = 0 or 1 the loop is skipped and the result stays 1, which is the correct value for 0! and 1!.", "")

q(C, "Count down with FOR ... IN REVERSE.",
  "Iterate from a high value to a low value.",
  "With REVERSE the bounds are still written low .. high, but the index runs from high to low.",
  r"""BEGIN
  FOR i IN REVERSE 1 .. 3 LOOP
    DBMS_OUTPUT.PUT_LINE(i);
  END LOOP;
END;
/""",
  "3\n2\n1",
  "Writing 3 .. 1 with REVERSE gives zero iterations. The range is always low .. high.", "")

q(C, "Skip an iteration with CONTINUE.",
  "Jump to the next loop iteration without exiting.",
  "CONTINUE WHEN ends the current iteration early. It is available from Oracle 11g.",
  r"""BEGIN
  FOR i IN 1 .. 5 LOOP
    CONTINUE WHEN MOD(i, 2) = 0;   -- skip even numbers
    DBMS_OUTPUT.PUT_LINE('Odd: ' || i);
  END LOOP;
END;
/""",
  "Odd: 1\nOdd: 3\nOdd: 5",
  "In a WHILE or basic LOOP, make sure the counter is updated before CONTINUE, otherwise the loop may never end.", "")

q(C, "Exit an outer loop from inside a nested loop using labels.",
  "Break out of two loops at once.",
  "Labels written as <<name>> let EXIT or CONTINUE target a specific enclosing loop.",
  r"""BEGIN
  <<outer_loop>>
  FOR i IN 1 .. 3 LOOP
    FOR j IN 1 .. 3 LOOP
      IF i * j = 6 THEN
        DBMS_OUTPUT.PUT_LINE('Found ' || i || ' x ' || j);
        EXIT outer_loop;
      END IF;
    END LOOP;
  END LOOP outer_loop;
END;
/""",
  "Found 2 x 3",
  "A plain EXIT would only leave the inner loop and the outer loop would continue with i = 3.", "")

q(K, "Fetch one row with SELECT INTO and handle a missing row.",
  "Read a single row safely.",
  "SELECT INTO must return exactly one row. Zero rows raise NO_DATA_FOUND and more than one raises TOO_MANY_ROWS.",
  r"""DECLARE
  v_name employees.name%TYPE;
BEGIN
  SELECT name INTO v_name FROM employees WHERE emp_id = 999;
  DBMS_OUTPUT.PUT_LINE(v_name);
EXCEPTION
  WHEN NO_DATA_FOUND THEN
    DBMS_OUTPUT.PUT_LINE('No employee found');
  WHEN TOO_MANY_ROWS THEN
    DBMS_OUTPUT.PUT_LINE('More than one employee found');
END;
/""",
  "No employee found",
  "An aggregate query such as SELECT MAX(salary) INTO ... always returns one row, so NO_DATA_FOUND is never raised (the value is NULL instead).", "employees")

q(K, "Find how many rows an UPDATE changed using SQL%ROWCOUNT.",
  "Check the result of a DML statement.",
  "After every DML statement, the implicit cursor SQL holds attributes such as %ROWCOUNT, %FOUND and %NOTFOUND.",
  r"""BEGIN
  UPDATE employees
  SET    salary = salary * 1.10
  WHERE  dept_id = 20;

  DBMS_OUTPUT.PUT_LINE('Rows updated: ' || SQL%ROWCOUNT);
  ROLLBACK;
END;
/""",
  "Rows updated: 2",
  "SQL%ROWCOUNT is reset by the next SQL statement, so read it immediately. An UPDATE that matches no rows does not raise an error.", "employees")

q(K, "Process rows with an explicit cursor (OPEN, FETCH, CLOSE).",
  "Control every step of cursor processing manually.",
  "OPEN runs the query, FETCH moves to the next row and %NOTFOUND becomes TRUE when no row was fetched. CLOSE releases resources.",
  r"""DECLARE
  CURSOR c_emp IS
    SELECT name, salary FROM employees
    WHERE dept_id = 10 ORDER BY emp_id;
  v_name   employees.name%TYPE;
  v_salary employees.salary%TYPE;
BEGIN
  OPEN c_emp;
  LOOP
    FETCH c_emp INTO v_name, v_salary;
    EXIT WHEN c_emp%NOTFOUND;
    DBMS_OUTPUT.PUT_LINE(v_name || ' - ' || v_salary);
  END LOOP;
  CLOSE c_emp;
END;
/""",
  "Asha - 9000\nRavi - 7000",
  "Put EXIT WHEN right after FETCH. Testing %NOTFOUND before the first FETCH returns NULL, not TRUE.", "employees")

q(K, "Use a cursor FOR loop.",
  "Loop over query results with the least code.",
  "A cursor FOR loop opens, fetches and closes the cursor automatically and declares the record variable implicitly.",
  r"""BEGIN
  FOR r IN (SELECT name, salary FROM employees
            WHERE dept_id = 30 ORDER BY emp_id)
  LOOP
    DBMS_OUTPUT.PUT_LINE(r.name || ': ' || r.salary);
  END LOOP;
END;
/""",
  "Priya: 5500\nKiran: 3000",
  "The loop record is only visible inside the loop. If the query returns no rows the body simply never runs.", "employees")

q(K, "Create a parameterized cursor.",
  "Reuse one cursor definition with different inputs.",
  "Parameters are listed after the cursor name and supplied when the cursor is opened or used in a FOR loop.",
  r"""DECLARE
  CURSOR c_dept(p_dept NUMBER) IS
    SELECT name FROM employees
    WHERE dept_id = p_dept ORDER BY emp_id;
BEGIN
  FOR r IN c_dept(20) LOOP
    DBMS_OUTPUT.PUT_LINE(r.name);
  END LOOP;
END;
/""",
  "Meena\nJohn",
  "Cursor parameters are IN only and cannot be modified inside the cursor query.", "employees")

q(E, "Handle division by zero with a predefined exception.",
  "Catch a common runtime error instead of letting the block fail.",
  "Oracle maps frequent errors to named exceptions such as ZERO_DIVIDE, NO_DATA_FOUND and VALUE_ERROR. Control jumps to the matching handler.",
  r"""DECLARE
  v_result NUMBER;
BEGIN
  v_result := 10 / 0;
  DBMS_OUTPUT.PUT_LINE(v_result);
EXCEPTION
  WHEN ZERO_DIVIDE THEN
    DBMS_OUTPUT.PUT_LINE('Division by zero handled');
END;
/""",
  "Division by zero handled",
  "Statements after the failing one inside the BEGIN section are not executed.", "")

q(E, "Define and raise a user-defined exception.",
  "Model a business rule violation.",
  "Declare an EXCEPTION variable, RAISE it when the rule breaks and handle it in the EXCEPTION section.",
  r"""DECLARE
  e_negative_salary EXCEPTION;
  v_salary NUMBER := -500;
BEGIN
  IF v_salary < 0 THEN
    RAISE e_negative_salary;
  END IF;
  DBMS_OUTPUT.PUT_LINE('Salary OK');
EXCEPTION
  WHEN e_negative_salary THEN
    DBMS_OUTPUT.PUT_LINE('Salary cannot be negative');
END;
/""",
  "Salary cannot be negative",
  "A user-defined exception with no handler propagates to the caller as ORA-06510: PL/SQL: unhandled user-defined exception.", "")

q(E, "Raise a custom error with RAISE_APPLICATION_ERROR.",
  "Return a meaningful error number and message to the caller.",
  "The error number must be between -20000 and -20999. The message can be up to 2048 bytes.",
  r"""BEGIN
  RAISE_APPLICATION_ERROR(-20001, 'Salary cannot be negative');
EXCEPTION
  WHEN OTHERS THEN
    DBMS_OUTPUT.PUT_LINE(SQLERRM);
END;
/""",
  "ORA-20001: Salary cannot be negative",
  "Numbers outside -20999 .. -20000 raise ORA-21000. Reserve a range per application to avoid clashes.", "")

q(E, "Display SQLCODE and SQLERRM in a WHEN OTHERS handler.",
  "Identify an unexpected error.",
  "SQLCODE returns the error number and SQLERRM the message. Save them in variables first if you call other SQL in the handler.",
  r"""DECLARE
  v_num NUMBER;
BEGIN
  v_num := TO_NUMBER('abc');
EXCEPTION
  WHEN OTHERS THEN
    DBMS_OUTPUT.PUT_LINE('Code   : ' || SQLCODE);
    DBMS_OUTPUT.PUT_LINE('Message: ' || SQLERRM);
END;
/""",
  "Code   : -1722\nMessage: ORA-01722: invalid number",
  "A WHEN OTHERS handler that only prints and does not re-raise hides real failures from the caller.", "")

q(S, "Create and call a simple procedure.",
  "Package reusable logic with a name.",
  "A stored procedure is compiled and saved in the database. It can be called from other PL/SQL, SQL*Plus (EXEC) or applications.",
  r"""CREATE OR REPLACE PROCEDURE print_employee(p_emp_id IN NUMBER) IS
  v_name employees.name%TYPE;
BEGIN
  SELECT name INTO v_name FROM employees WHERE emp_id = p_emp_id;
  DBMS_OUTPUT.PUT_LINE('Employee: ' || v_name);
END print_employee;
/

BEGIN
  print_employee(101);
END;
/""",
  "Employee: Asha",
  "Do not put a size on parameter types (IN NUMBER, not NUMBER(10)). Compilation errors are visible with SHOW ERRORS or USER_ERRORS.", "employees")

q(S, "Create a function that returns a value.",
  "Compute a value that can be used inside expressions and SQL.",
  "A function must RETURN a value of the declared type. A function that only reads data can be called directly from SELECT.",
  r"""CREATE OR REPLACE FUNCTION get_annual_salary(p_emp_id IN NUMBER)
RETURN NUMBER IS
  v_salary employees.salary%TYPE;
BEGIN
  SELECT salary INTO v_salary FROM employees WHERE emp_id = p_emp_id;
  RETURN v_salary * 12;
END get_annual_salary;
/

SELECT get_annual_salary(101) AS annual_salary FROM dual;""",
  "ANNUAL_SALARY\n-------------\n       108000",
  "A function with no executed RETURN raises ORA-06503: PL/SQL: Function returned without value.", "employees")

q(S, "Return several values using OUT parameters.",
  "Give a caller more than one result from a procedure.",
  "OUT parameters are assigned inside the procedure and copied to the caller's variables when it finishes successfully.",
  r"""CREATE OR REPLACE PROCEDURE get_emp_info(
  p_emp_id IN  NUMBER,
  p_name   OUT VARCHAR2,
  p_salary OUT NUMBER) IS
BEGIN
  SELECT name, salary INTO p_name, p_salary
  FROM employees WHERE emp_id = p_emp_id;
END;
/

DECLARE
  v_name   VARCHAR2(50);
  v_salary NUMBER;
BEGIN
  get_emp_info(103, v_name, v_salary);
  DBMS_OUTPUT.PUT_LINE(v_name || ' / ' || v_salary);
END;
/""",
  "Meena / 6500",
  "If the procedure raises an exception, the OUT variables of the caller are not updated (unless NOCOPY is used).", "employees")

q(S, "Use an IN OUT parameter.",
  "Pass a value in and get a changed value back.",
  "An IN OUT parameter carries the caller's value in, can be modified, and is returned to the caller.",
  r"""CREATE OR REPLACE PROCEDURE double_it(p_value IN OUT NUMBER) IS
BEGIN
  p_value := p_value * 2;
END;
/

DECLARE
  v_num NUMBER := 21;
BEGIN
  double_it(v_num);
  DBMS_OUTPUT.PUT_LINE(v_num);
END;
/""",
  "42",
  "The actual parameter must be a variable. You cannot pass a literal such as 21 to an IN OUT parameter.", "")

q(S, "Use default parameter values and named notation.",
  "Make arguments optional and calls more readable.",
  "A DEFAULT value lets callers omit the argument. Named notation (param => value) allows arguments in any order.",
  r"""CREATE OR REPLACE FUNCTION calc_bonus(
  p_salary IN NUMBER,
  p_pct    IN NUMBER DEFAULT 10) RETURN NUMBER IS
BEGIN
  RETURN p_salary * p_pct / 100;
END;
/

BEGIN
  DBMS_OUTPUT.PUT_LINE(calc_bonus(p_salary => 7000));
  DBMS_OUTPUT.PUT_LINE(calc_bonus(7000, 20));
END;
/""",
  "700\n1400",
  "Positional arguments must come before named ones when you mix both notations.", "")

q(S, "Declare a local subprogram inside a block.",
  "Create a helper that is visible only to its enclosing block.",
  "Procedures and functions can be declared in the DECLARE section. They are not stored in the database and disappear when the block ends.",
  r"""DECLARE
  FUNCTION square(p_n NUMBER) RETURN NUMBER IS
  BEGIN
    RETURN p_n * p_n;
  END;
BEGIN
  DBMS_OUTPUT.PUT_LINE('Square of 7 = ' || square(7));
END;
/""",
  "Square of 7 = 49",
  "Local subprograms must be declared after all variables and cursors in the DECLARE section.", "")

q(S, "Format a number for output with TO_CHAR.",
  "Present values as currency or with separators.",
  "TO_CHAR with a format model controls grouping and decimals. The FM prefix removes leading blanks.",
  r"""BEGIN
  DBMS_OUTPUT.PUT_LINE(TO_CHAR(9000, 'FM$99,999.00'));
END;
/""",
  "$9,000.00",
  "If the number has more digits than the format allows, the result is a string of # characters.", "")

q(S, "Check compilation errors of a stored program.",
  "Find out why a procedure compiled with errors.",
  "A failed CREATE leaves an INVALID object. SHOW ERRORS (SQL*Plus) or the USER_ERRORS view shows line numbers and messages.",
  r"""CREATE OR REPLACE PROCEDURE bad_proc IS
BEGIN
  SELEC 1 FROM dual;   -- typo on purpose
END;
/

SHOW ERRORS PROCEDURE bad_proc

SELECT line, position, text
FROM   user_errors
WHERE  name = 'BAD_PROC';""",
  "Warning: Procedure created with compilation errors.\n\nLINE POSITION TEXT\n---- -------- -------------------------------\n   3        3 PLS-00103: Encountered the symbol ...",
  "The exact PLS message text differs between Oracle versions. Invalid objects can be recompiled with ALTER PROCEDURE bad_proc COMPILE.", "")

q(S, "Check whether a stored program is VALID.",
  "Inspect the status of PL/SQL objects.",
  "USER_OBJECTS shows STATUS = VALID or INVALID. When a dependency changes, dependent objects are invalidated and recompiled automatically on next use.",
  r"""SELECT object_name, object_type, status
FROM   user_objects
WHERE  object_type IN ('PROCEDURE', 'FUNCTION', 'PACKAGE')
ORDER  BY object_name;""",
  "OBJECT_NAME          OBJECT_TYPE  STATUS\n-------------------- ------------ -------\nCALC_BONUS           FUNCTION     VALID\nDOUBLE_IT            PROCEDURE    VALID\nGET_ANNUAL_SALARY    FUNCTION     VALID\nPRINT_EMPLOYEE       PROCEDURE    VALID",
  "Your list will show the objects that exist in your schema. A big recompile after DDL can be avoided by using packages.", "")

q(F, "Use SUBSTR and string concatenation to build a display name.",
  "Join pieces of text into one value.",
  "The || operator concatenates. NULL values are treated as empty strings in concatenation.",
  r"""DECLARE
  v_first VARCHAR2(20) := 'Asha';
  v_last  VARCHAR2(20) := 'Verma';
BEGIN
  DBMS_OUTPUT.PUT_LINE(SUBSTR(v_first, 1, 1) || '. ' || v_last);
END;
/""",
  "A. Verma",
  "CONCAT only accepts two arguments, so || is easier for longer expressions.", "")

q(F, "Convert between data types explicitly.",
  "Avoid implicit conversion problems.",
  "TO_NUMBER, TO_CHAR and TO_DATE with a format mask make conversions predictable and independent of session NLS settings.",
  r"""DECLARE
  v_date DATE;
  v_num  NUMBER;
BEGIN
  v_date := TO_DATE('15-03-2024', 'DD-MM-YYYY');
  v_num  := TO_NUMBER('1,250.50', '9,999.99');
  DBMS_OUTPUT.PUT_LINE(TO_CHAR(v_date, 'DD Mon YYYY'));
  DBMS_OUTPUT.PUT_LINE(v_num);
END;
/""",
  "15 Mar 2024\n1250.5",
  "Relying on the default date format (NLS_DATE_FORMAT) can break the same code in another session.", "")

q(K, "Use SQL%FOUND after an UPDATE to detect a missing row.",
  "Give feedback when a DML statement affects nothing.",
  "SQL%FOUND is TRUE when the last DML statement changed at least one row.",
  r"""BEGIN
  UPDATE employees SET salary = 5000 WHERE emp_id = 999;
  IF SQL%FOUND THEN
    DBMS_OUTPUT.PUT_LINE('Updated');
  ELSE
    DBMS_OUTPUT.PUT_LINE('No such employee');
  END IF;
  ROLLBACK;
END;
/""",
  "No such employee",
  "An UPDATE that finds no rows is not an error, so NO_DATA_FOUND is not raised.", "employees")

q(F, "Store the current user and date in variables.",
  "Read session information from PL/SQL.",
  "SYSDATE gives the database server date and time. SYS_CONTEXT reads session attributes such as the current user.",
  r"""DECLARE
  v_user VARCHAR2(30) := SYS_CONTEXT('USERENV', 'SESSION_USER');
  v_date VARCHAR2(30) := TO_CHAR(SYSDATE, 'YYYY-MM-DD');
BEGIN
  DBMS_OUTPUT.PUT_LINE(v_user || ' ran this on ' || v_date);
END;
/""",
  "HR ran this on 2024-06-15   (values depend on your session)",
  "SYSDATE uses the database server time zone, while SYSTIMESTAMP and CURRENT_DATE depend on the session.", "")
