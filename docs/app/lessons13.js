// Subject courses (Nova Code Forge 12.0): short read-then-quiz lessons for languages and topics that do not run inside the app.
// Each lesson is a `guide: true` lesson with a quiz; finish the quiz to complete it. Voted for in the community survey.
(() => {
  const C = (track, n, title, body, qs) => LESSONS.push({ id: 'course-' + track.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + n, track: 'Course · ' + track, title: `${n}. ${title}`, guide: true,
    quiz: qs.map(([q, options, answer, why]) => ({ q, options, answer, why })),
    body: body + '<p class="info">Read the lesson, then answer the questions below and press <b>Check answers</b>. Install the language on your computer to try the examples for real.</p>' });

  C('TypeScript', 1, 'Types and annotations', `<p>TypeScript is JavaScript plus <b>types</b> that are checked before the code runs. Install: <code>npm i -D typescript</code>, check: <code>npx tsc --noEmit</code>.</p><pre>let count: number = 5;
let name = "Ada";            // inferred: string
let ids: number[] = [1, 2];
let value: string | number;  // a union: either type
count = "five";              // ✖ error: string is not assignable to number</pre><p>You rarely need to write types for simple variables: TypeScript <b>infers</b> them. Annotate function parameters and return values.</p>`,
    [['What does TypeScript do before your code runs?', ['Compiles it to machine code', 'Checks the types and reports mistakes', 'Formats it', 'Nothing'], 1, 'The checker finds type mistakes early; the output is plain JavaScript.'], ['<code>let x = "hi";</code> gives x the type…', ['any', 'string', 'number', 'unknown'], 1, 'Type inference works it out from the value.'], ['<code>string | number</code> means…', ['both at once', 'either a string or a number', 'a string joined to a number', 'an error'], 1, 'A union type.']]);
  C('TypeScript', 2, 'Interfaces and type aliases', `<pre>interface User {
  readonly id: number;
  name: string;
  email?: string;            // optional
}
const u: User = { id: 1, name: "Ada" };
u.id = 2;                    // ✖ readonly

type Id = string | number;   // a type alias
interface Admin extends User { level: number }</pre><p>Use an <b>interface</b> for the shape of objects and a <b>type</b> alias for unions and other combinations. The compiler checks that every object matches its shape.</p>`,
    [['A property written <code>email?: string</code> is…', ['required', 'optional', 'read-only', 'private'], 1, 'The ? makes it optional.'], ['<code>readonly</code> means…', ['it cannot be reassigned after creation', 'it is hidden', 'it is a string', 'it is optional'], 0, 'Assignments are errors.'], ['<code>interface Admin extends User</code> means Admin…', ['replaces User', 'has everything User has, plus more', 'is optional', 'is a union'], 1, 'Interfaces can build on each other.']]);
  C('TypeScript', 3, 'Generics and narrowing', `<pre>function first&lt;T&gt;(items: T[]): T | undefined {
  return items[0];
}
first([1, 2, 3]);      // number | undefined
first(["a", "b"]);     // string | undefined

function show(x: string | number) {
  if (typeof x === "string") return x.toUpperCase();   // narrowed to string
  return x.toFixed(2);                                 // narrowed to number
}</pre><p><b>Generics</b> let one function work for many types while keeping them checked. <b>Narrowing</b> (typeof, in, ===) tells the compiler which type a value has inside a branch. Prefer <code>unknown</code> over <code>any</code>: you must narrow it before use.</p>`,
    [['What is <code>T</code> in <code>first&lt;T&gt;</code>?', ['a keyword', 'a placeholder for a type chosen by the caller', 'a variable', 'a class'], 1, 'A type parameter.'], ['Why is <code>unknown</code> safer than <code>any</code>?', ['it is faster', 'you must check its type before using it', 'it is shorter', 'it is a number'], 1, 'any switches checking off.'], ['<code>typeof x === "string"</code> inside an if…', ['narrows x to string in that branch', 'converts x', 'throws', 'does nothing'], 0, 'Type guards narrow types.']]);

  C('Java', 1, 'Classes and main', `<p>Java programs live in <b>classes</b>. Compile with <code>javac Main.java</code>, run with <code>java Main</code> (or just <code>java Main.java</code>).</p><pre>public class Main {
    public static void main(String[] args) {
        int age = 30;
        double price = 9.99;
        String name = "Ada";
        boolean ok = true;
        System.out.println(name + " is " + age);
    }
}</pre><p>Java is <b>statically typed</b>: every variable has a type that cannot change. <code>String</code> starts with a capital because it is a class.</p>`,
    [['Where does a Java program start running?', ['the first line of the file', 'the main method', 'the constructor', 'index.java'], 1, 'public static void main(String[] args).'], ['<code>int x = "5";</code> is…', ['fine', 'a compile error', 'a warning', 'a runtime crash'], 1, 'The compiler rejects the wrong type.'], ['Which prints a line?', ['print()', 'System.out.println()', 'echo', 'console.log()'], 1, 'System.out.println.']]);
  C('Java', 2, 'Collections and loops', `<pre>import java.util.*;

List&lt;String&gt; names = new ArrayList&lt;&gt;();
names.add("Ada"); names.add("Linus");
for (String n : names) System.out.println(n);

Map&lt;String, Integer&gt; ages = new HashMap&lt;&gt;();
ages.put("Ada", 36);
int a = ages.get("Ada");

if (names.get(0).equals("Ada")) { }   // compare text with equals, not ==</pre><p>Arrays (<code>int[]</code>) have a fixed size; <b>ArrayList</b> grows. Use <code>.equals()</code> to compare strings: <code>==</code> compares whether two variables point at the same object.</p>`,
    [['Which collection grows automatically?', ['int[]', 'ArrayList', 'String', 'char'], 1, 'Arrays are fixed-size.'], ['How should you compare two Strings?', ['==', '.equals()', '=', '==='], 1, '== compares references.'], ['<code>Map&lt;String, Integer&gt;</code> stores…', ['keys of type String mapped to Integer values', 'only numbers', 'two lists', 'text files'], 0, 'A dictionary.']]);
  C('Java', 3, 'Objects and inheritance', `<pre>public class Animal {
    protected String name;
    public Animal(String name) { this.name = name; }
    public String speak() { return name + " makes a sound"; }
}
public class Dog extends Animal {
    public Dog(String name) { super(name); }
    @Override
    public String speak() { return name + " barks"; }
}
Animal a = new Dog("Rex");
System.out.println(a.speak());   // Rex barks  (polymorphism)</pre><p><code>extends</code> inherits from a class; an <code>interface</code> lists methods a class promises to have (<code>implements</code>). <code>@Override</code> makes the compiler check you really are overriding. Mark fields <code>private</code> and expose them with getters.</p>`,
    [['<code>class Dog extends Animal</code> means Dog…', ['contains an Animal', 'inherits from Animal', 'is an interface', 'is static'], 1, 'Dog gets Animal’s fields and methods.'], ['What does <code>@Override</code> do?', ['makes it faster', 'asks the compiler to check you replace a parent method', 'hides it', 'deletes it'], 1, 'It catches typos in method names.'], ['<code>private</code> fields…', ['are visible to everyone', 'can only be used inside their own class', 'are constants', 'are static'], 1, 'Encapsulation.']]);

  C('C#', 1, 'Hello, C# and types', `<p>C# runs on .NET. Create a project: <code>dotnet new console -o hello</code>, then <code>dotnet run</code>.</p><pre>int age = 30;
double price = 9.99;
string name = "Ada";
bool ok = true;
var city = "Oslo";                       // type inferred (still a string)
Console.WriteLine($"{name} is {age}");   // string interpolation</pre><p><code>var</code> is not dynamic typing: the compiler infers one fixed type. <code>decimal</code> is best for money. Nullable types are written with a question mark: <code>string? maybe</code>.</p>`,
    [['What does <code>$"{name} is {age}"</code> do?', ['nothing', 'builds a string with the values inserted', 'prints the dollar sign', 'declares variables'], 1, 'String interpolation.'], ['<code>var x = 5;</code> makes x…', ['dynamic', 'an int', 'a string', 'a double'], 1, 'The compiler infers int.'], ['Best type for money?', ['float', 'decimal', 'int only', 'string'], 1, 'decimal avoids binary rounding errors.']]);
  C('C#', 2, 'Collections and LINQ', `<pre>var nums = new List&lt;int&gt; { 5, 2, 8, 1 };
foreach (var n in nums) Console.WriteLine(n);

var evens = nums.Where(n =&gt; n % 2 == 0).ToList();      // filter
var squares = nums.Select(n =&gt; n * n).ToList();        // map
var total = nums.Sum();
var sorted = nums.OrderBy(n =&gt; n).ToList();

var ages = new Dictionary&lt;string, int&gt; { ["Ada"] = 36 };</pre><p><b>LINQ</b> (<code>using System.Linq;</code>) gives you Where, Select, OrderBy, GroupBy and more on any collection — like map/filter/reduce in other languages.</p>`,
    [['LINQ <code>Where</code> is like…', ['map', 'filter', 'sort', 'reduce'], 1, 'It keeps the items that pass the test.'], ['<code>Select(n =&gt; n * n)</code> returns…', ['one number', 'a sequence of squares', 'a string', 'void'], 1, 'Select maps each item.'], ['<code>List&lt;int&gt;</code> holds…', ['any type', 'only ints', 'only text', 'one value'], 1, 'A generic list of ints.']]);
  C('C#', 3, 'Classes, properties and async', `<pre>public class Account {
    public string Owner { get; }
    public decimal Balance { get; private set; }
    public Account(string owner) =&gt; Owner = owner;
    public void Deposit(decimal amount) {
        if (amount &lt;= 0) throw new ArgumentException("positive only");
        Balance += amount;
    }
}
public record Point(int X, int Y);             // immutable data type

async Task&lt;string&gt; GetAsync(HttpClient c) =&gt; await c.GetStringAsync("https://example.com");</pre><p><b>Properties</b> (<code>{ get; set; }</code>) replace getter/setter methods. <code>async</code>/<code>await</code> let your code wait for slow work (network, files) without freezing the program.</p>`,
    [['<code>{ get; private set; }</code> means…', ['anyone can set it', 'anyone can read it, only the class can change it', 'it is constant', 'it is static'], 1, 'Read publicly, write privately.'], ['A <code>record</code> is…', ['a loop', 'a concise, usually immutable data type', 'a database', 'a file'], 1, 'Great for small data holders.'], ['<code>await</code> is used to…', ['stop the program', 'wait for an async operation without blocking', 'delete data', 'loop'], 1, 'The method continues when the work finishes.']]);

  C('C and C++', 1, 'C basics', `<pre>#include &lt;stdio.h&gt;

int main(void) {
    int age = 30;
    double price = 9.99;
    printf("age %d, price %.2f\\n", age, price);
    return 0;
}</pre><p>Compile and run: <code>gcc main.c -o main</code> then <code>./main</code>. Format codes: <code>%d</code> int, <code>%f</code> double, <code>%s</code> string, <code>%c</code> char. C strings are arrays of characters ending in a zero byte (<code>'\\0'</code>). C has no garbage collector and no bounds checking: you are in charge of memory.</p>`,
    [['<code>%d</code> in printf prints…', ['a double', 'an int', 'a string', 'a pointer'], 1, '%d = decimal integer.'], ['A C string ends with…', ['a newline', 'a zero byte', 'a space', 'nothing'], 1, 'The null terminator.'], ['<code>return 0;</code> from main means…', ['error', 'success', 'loop', 'exit code 1'], 1, 'Zero conventionally means success.']]);
  C('C and C++', 2, 'Pointers and memory', `<pre>int x = 10;
int *p = &amp;x;          // p holds the ADDRESS of x
*p = 20;               // follow the pointer: x is now 20

int *arr = malloc(5 * sizeof *arr);   // ask for memory on the heap
if (arr == NULL) return 1;            // always check
arr[0] = 42;
free(arr);                            // give it back (once!)</pre><p><code>&amp;</code> means “address of”, <code>*</code> means “the thing at this address”. Classic bugs: forgetting <code>free</code> (memory leak), using memory after <code>free</code>, and reading or writing past the end of an array (buffer overflow — a major source of security holes).</p>`,
    [['<code>&amp;x</code> gives…', ['the value of x', 'the address of x', 'x squared', 'a copy'], 1, 'Address-of.'], ['Memory from <code>malloc</code> must be…', ['ignored', 'released with free', 'printed', 'doubled'], 1, 'Otherwise it leaks.'], ['Writing past the end of an array is…', ['safe in C', 'undefined behaviour and a security risk', 'caught by the compiler always', 'faster'], 1, 'C does not check bounds.']]);
  C('C and C++', 3, 'C++ compared with C', `<pre>#include &lt;iostream&gt;
#include &lt;vector&gt;
#include &lt;string&gt;

int main() {
    std::vector&lt;int&gt; nums = {3, 1, 2};
    nums.push_back(4);
    for (int n : nums) std::cout &lt;&lt; n &lt;&lt; "\\n";
    std::string s = "hello";
    s += " world";
}</pre><p>C++ adds <b>classes</b>, <b>templates</b>, a big standard library (<code>std::vector</code>, <code>std::string</code>, <code>std::map</code>) and <b>RAII</b>: objects clean up after themselves when they go out of scope. Prefer <code>std::vector</code> and <code>std::string</code> over raw arrays, and smart pointers (<code>std::unique_ptr</code>) over <code>new</code>/<code>delete</code>. Compile: <code>g++ main.cpp -o main</code>.</p>`,
    [['Prefer which over raw arrays in C++?', ['malloc', 'std::vector', 'goto', 'macros'], 1, 'It manages its own memory.'], ['RAII means…', ['resources are released automatically when the object goes out of scope', 'random access', 'a compiler flag', 'a library'], 0, 'Resource Acquisition Is Initialization.'], ['<code>std::cout</code> is used to…', ['read input', 'print output', 'allocate memory', 'compile'], 1, 'Standard output stream.']]);

  C('Go', 1, 'Go basics', `<pre>package main

import "fmt"

func divide(a, b float64) (float64, error) {
    if b == 0 { return 0, fmt.Errorf("divide by zero") }
    return a / b, nil
}

func main() {
    x := 5                       // := declares and infers the type
    var name string = "Ada"
    result, err := divide(10, 2)
    fmt.Println(x, name, result, err)
}</pre><p>Run: <code>go run main.go</code>. Functions can return <b>several values</b>; errors are ordinary values you check: <code>if err != nil { … }</code>. Go formats code for you with <code>gofmt</code>.</p>`,
    [['<code>x := 5</code> does what?', ['compares', 'declares x and infers its type', 'deletes x', 'prints x'], 1, 'The short declaration operator.'], ['How do Go functions usually report errors?', ['exceptions', 'returning an error value', 'printing', 'panic only'], 1, 'if err != nil.'], ['Run a Go file:', ['go run main.go', 'node main.go', 'python main.go', 'javac main.go'], 0, 'go run compiles and runs it.']]);
  C('Go', 2, 'Slices, maps and structs', `<pre>nums := []int{3, 1, 2}
nums = append(nums, 4)
for i, n := range nums { fmt.Println(i, n) }

ages := map[string]int{"Ada": 36}
if age, ok := ages["Linus"]; ok { fmt.Println(age) }

type Point struct { X, Y int }
func (p Point) Dist() float64 { return math.Hypot(float64(p.X), float64(p.Y)) }
p := Point{3, 4}
fmt.Println(p.Dist())   // 5</pre><p>A <b>slice</b> is a growable view of an array. A <b>struct</b> groups fields; you attach <b>methods</b> to a type with a receiver <code>(p Point)</code>. The “comma ok” form tells you whether a map key exists.</p>`,
    [['<code>append</code> is used to…', ['remove items', 'add items to a slice', 'sort', 'copy a map'], 1, 'append returns the grown slice.'], ['A struct is…', ['a loop', 'a group of named fields', 'a function', 'a package'], 1, 'Go’s way to build custom types.'], ['What does <code>v, ok := m[k]</code> tell you?', ['the length', 'whether the key exists', 'the type', 'nothing'], 1, 'ok is true if k is in the map.']]);
  C('Go', 3, 'Goroutines and defer', `<pre>func worker(id int, ch chan string) {
    ch &lt;- fmt.Sprintf("worker %d done", id)
}
func main() {
    ch := make(chan string)
    for i := 1; i &lt;= 3; i++ { go worker(i, ch) }   // run concurrently
    for i := 0; i &lt; 3; i++ { fmt.Println(&lt;-ch) }   // receive 3 results

    f, _ := os.Open("data.txt")
    defer f.Close()                                // runs when main returns
}</pre><p><code>go f()</code> starts a lightweight thread called a <b>goroutine</b>. <b>Channels</b> pass values between them safely. <code>defer</code> schedules cleanup for when the function ends. Go’s motto: “Don’t communicate by sharing memory; share memory by communicating.”</p>`,
    [['<code>go worker()</code> starts…', ['a goroutine', 'a package', 'a loop', 'an error'], 0, 'A concurrent lightweight thread.'], ['Channels are used to…', ['store files', 'pass values between goroutines', 'format code', 'import packages'], 1, 'Safe communication.'], ['<code>defer f.Close()</code> runs…', ['immediately', 'when the surrounding function returns', 'never', 'at compile time'], 1, 'Great for cleanup.']]);

  C('Rust', 1, 'Variables and ownership', `<pre>let x = 5;            // immutable by default
let mut y = 5;        // mut makes it changeable
y += 1;

let s1 = String::from("hi");
let s2 = s1;          // ownership MOVES to s2
// println!("{}", s1);   ✖ s1 is no longer valid
let s3 = s2.clone();  // a real copy: both usable</pre><p>Rust has no garbage collector. Instead each value has <b>one owner</b>; when the owner goes out of scope the value is freed. Assigning a <code>String</code> to another variable <b>moves</b> it. Simple types like integers are copied. Build with <code>cargo new app</code>, <code>cargo run</code>.</p>`,
    [['Variables in Rust are by default…', ['mutable', 'immutable', 'global', 'null'], 1, 'Use mut to change them.'], ['<code>let s2 = s1;</code> for a String…', ['copies it', 'moves ownership to s2', 'deletes s2', 'borrows it'], 1, 's1 can no longer be used.'], ['What frees memory in Rust?', ['a garbage collector', 'the owner going out of scope', 'free()', 'the OS only'], 1, 'Deterministic cleanup.']]);
  C('Rust', 2, 'Borrowing', `<pre>fn length(s: &amp;String) -&gt; usize { s.len() }   // borrows, does not take ownership

let name = String::from("Ada");
let n = length(&amp;name);                        // name is still usable
println!("{} {}", name, n);

fn add_bang(s: &amp;mut String) { s.push('!'); }
let mut t = String::from("hi");
add_bang(&amp;mut t);</pre><p>A reference <code>&amp;T</code> <b>borrows</b> a value without owning it. The rules: you may have <b>many immutable</b> references <i>or</i> <b>one mutable</b> reference at a time. The compiler checks this, which prevents data races and use-after-free bugs without a garbage collector.</p>`,
    [['<code>&amp;String</code> in a parameter means…', ['take ownership', 'borrow without owning', 'copy', 'delete'], 1, 'A shared reference.'], ['How many mutable references may exist at once?', ['any number', 'one', 'zero', 'two'], 1, 'This rule prevents data races.'], ['Who checks the borrowing rules?', ['the runtime', 'the compiler', 'the programmer only', 'the OS'], 1, 'Errors appear at compile time.']]);
  C('Rust', 3, 'Enums, Option and Result', `<pre>enum Shape { Circle(f64), Rect(f64, f64) }
fn area(s: &amp;Shape) -&gt; f64 {
    match s {
        Shape::Circle(r) =&gt; 3.14159 * r * r,
        Shape::Rect(w, h) =&gt; w * h,
    }
}
let maybe: Option&lt;i32&gt; = Some(3);          // instead of null
if let Some(n) = maybe { println!("{n}"); }

fn parse(s: &amp;str) -&gt; Result&lt;i32, std::num::ParseIntError&gt; { s.parse::&lt;i32&gt;() }
let n = parse("42")?;                       // ? returns the error early</pre><p>Rust has no null: a value that might be missing is an <code>Option</code> (<code>Some</code> / <code>None</code>). Operations that can fail return <code>Result</code> (<code>Ok</code> / <code>Err</code>). <code>match</code> must cover every case, so you cannot forget one.</p>`,
    [['<code>Option&lt;T&gt;</code> replaces…', ['loops', 'null', 'classes', 'macros'], 1, 'Some(value) or None.'], ['<code>match</code> must…', ['cover every possible case', 'be short', 'use numbers', 'return nothing'], 0, 'The compiler checks exhaustiveness.'], ['<code>Result</code> is used for…', ['printing', 'operations that can fail', 'loops', 'imports'], 1, 'Ok(value) or Err(error).']]);

  C('Data Science', 1, 'Tables with pandas', `<p>Install: <code>py -m pip install pandas matplotlib</code>.</p><pre>import pandas as pd
df = pd.read_csv("sales.csv")
df.head()                       # first 5 rows
df.describe()                   # count, mean, min, max…
df[df["amount"] &gt; 100]          # filter rows
df["total"] = df["qty"] * df["price"]
df.groupby("region")["total"].sum()     # total per region
df.sort_values("total", ascending=False).head(3)</pre><p>A <b>DataFrame</b> is a table: rows and named columns. <code>df["col"]</code> gets a column; a comparison inside the brackets filters rows; <code>groupby</code> splits by a column and summarises each group (like SQL GROUP BY).</p>`,
    [['<code>df.head()</code> shows…', ['the last rows', 'the first 5 rows', 'column names only', 'statistics'], 1, 'A quick peek.'], ['<code>df[df["amount"] &gt; 100]</code> does what?', ['sorts', 'keeps rows where amount is over 100', 'deletes the column', 'sums'], 1, 'Boolean filtering.'], ['<code>groupby</code> is like which SQL clause?', ['WHERE', 'GROUP BY', 'ORDER BY', 'LIMIT'], 1, 'Group, then aggregate.']]);
  C('Data Science', 2, 'Cleaning data', `<pre>df.isna().sum()                       # missing values per column
df["age"] = df["age"].fillna(df["age"].median())
df = df.dropna(subset=["email"])      # drop rows with no email
df = df.drop_duplicates()
df["date"] = pd.to_datetime(df["date"])
df["city"] = df["city"].str.strip().str.title()
df.dtypes                             # check column types</pre><p>Real data is messy: missing values, duplicates, wrong types, inconsistent spelling. Cleaning usually takes more time than analysis. Decide <i>why</i> a value is missing before you fill or drop it, and never edit the original file — keep the cleaning steps in code so they can be repeated.</p>`,
    [['<code>df.isna().sum()</code> tells you…', ['column types', 'how many values are missing in each column', 'duplicates', 'the mean'], 1, 'A first check for gaps.'], ['Why keep cleaning steps in code?', ['to look neat', 'so they can be repeated and checked', 'it is required', 'to save disk'], 1, 'Reproducibility.'], ['Which fixes inconsistent case and spaces?', ['.str.strip().str.title()', '.sum()', '.head()', '.drop()'], 0, 'String methods on a column.']]);
  C('Data Science', 3, 'Charts and honest conclusions', `<pre>import matplotlib.pyplot as plt
df.groupby("region")["total"].sum().plot(kind="bar")
plt.title("Sales by region"); plt.ylabel("Total"); plt.tight_layout()
plt.show()

plt.hist(df["age"], bins=10)      # distribution of one variable
plt.scatter(df["ads"], df["sales"])   # relationship between two</pre><p>Pick the chart for the question: <b>bar</b> to compare categories, <b>line</b> for change over time, <b>histogram</b> for a distribution, <b>scatter</b> for the relationship between two numbers. Always label axes and units. Remember: <b>correlation is not causation</b>, and a small or biased sample can mislead.</p>`,
    [['Best chart to compare categories?', ['bar chart', 'histogram', 'scatter', 'pie with 30 slices'], 0, 'Bars are easy to compare.'], ['A scatter plot shows…', ['change over time only', 'the relationship between two numbers', 'a distribution of one number', 'a table'], 1, 'Each point is one observation.'], ['Two things move together. Does one cause the other?', ['yes always', 'not necessarily: correlation is not causation', 'only in Python', 'only if the chart is red'], 1, 'There may be a third factor, or chance.']]);

  C('Linux & Shell', 1, 'Moving around', `<pre>pwd                    # where am I?
ls -la                 # list everything with details (includes hidden files)
cd projects            # go into a folder   (cd .. = up, cd ~ = home)
mkdir -p a/b/c         # make folders
cp file.txt backup.txt # copy
mv old.txt new.txt     # move or rename
rm file.txt            # delete (no recycle bin!)
touch notes.txt        # create an empty file</pre><p>Press <b>Tab</b> to complete names and <b>↑</b> for the previous command. <code>man ls</code> shows help for any command. On Windows, use WSL (<code>wsl --install</code>) to get a real Linux shell.</p>`,
    [['<code>cd ..</code> goes…', ['home', 'up one folder', 'to the root', 'back to the last folder'], 1, '.. is the parent.'], ['<code>rm</code> deletes files…', ['into a recycle bin', 'permanently', 'only if empty', 'never'], 1, 'Be careful: there is no undo.'], ['<code>ls -la</code> shows…', ['only folders', 'all files with details, including hidden ones', 'running programs', 'disk space'], 1, '-l long format, -a all.']]);
  C('Linux & Shell', 2, 'Pipes and text tools', `<pre>cat log.txt | grep ERROR | sort | uniq -c | sort -nr | head
grep -rn "TODO" src/       # search a folder recursively
wc -l file.txt             # count lines
head -n 5 file.txt         # first 5 lines
tail -f app.log            # follow a growing log
ls &gt; files.txt             # redirect output to a file (overwrite)
echo "more" &gt;&gt; files.txt  # append</pre><p>Each small tool does one job; the <b>pipe</b> <code>|</code> sends the output of one into the next. That is the Unix philosophy: combine simple tools to answer big questions.</p>`,
    [['What does <code>|</code> do?', ['runs two commands at once', 'sends one command’s output into the next', 'saves to a file', 'deletes'], 1, 'Pipes chain commands.'], ['<code>&gt;&gt;</code> compared with <code>&gt;</code>…', ['overwrites', 'appends', 'deletes', 'is the same'], 1, '>> adds to the end of the file.'], ['<code>tail -f app.log</code> is useful to…', ['delete a log', 'watch new lines as they arrive', 'sort a log', 'count lines'], 1, 'Follow a live log.']]);
  C('Linux & Shell', 3, 'Permissions and processes', `<pre>ls -l script.sh        # -rwxr-xr-x  owner group size date name
chmod +x script.sh     # make it executable;  ./script.sh to run
chmod 644 notes.txt    # rw-r--r--
ps aux | grep python   # find processes
kill 1234              # ask a process to stop  (kill -9 forces it)
export API_KEY=abc     # set an environment variable
echo $API_KEY
sudo apt install git   # run one command as the administrator</pre><p>Permissions are three triples — owner, group, others — of <b>r</b>ead (4), <b>w</b>rite (2), e<b>x</b>ecute (1): 755 = rwxr-xr-x, 644 = rw-r--r--. Use <code>sudo</code> only when you must and you understand the command.</p>`,
    [['<code>chmod 755 file</code> gives the owner…', ['read only', 'read, write and execute', 'nothing', 'execute only'], 1, '7 = 4+2+1.'], ['Environment variables are set with…', ['export NAME=value', 'echo', 'ls', 'cd'], 0, 'And read with $NAME.'], ['Why be careful with <code>sudo</code>?', ['it is slow', 'it runs with full administrator power', 'it deletes history', 'it is optional'], 1, 'A typo can damage the system.']]);

  C('HTML & CSS', 1, 'HTML structure', `<pre>&lt;!doctype html&gt;
&lt;html lang="en"&gt;
&lt;head&gt;&lt;meta charset="utf-8"&gt;&lt;title&gt;My page&lt;/title&gt;&lt;/head&gt;
&lt;body&gt;
  &lt;header&gt;&lt;h1&gt;Hello&lt;/h1&gt;&lt;/header&gt;
  &lt;main&gt;
    &lt;p&gt;A paragraph with a &lt;a href="https://example.com"&gt;link&lt;/a&gt;.&lt;/p&gt;
    &lt;img src="cat.jpg" alt="A cat on a sofa"&gt;
    &lt;ul&gt;&lt;li&gt;One&lt;/li&gt;&lt;li&gt;Two&lt;/li&gt;&lt;/ul&gt;
  &lt;/main&gt;
&lt;/body&gt;&lt;/html&gt;</pre><p>HTML describes <b>meaning</b>, not looks. Use semantic tags (<code>header</code>, <code>nav</code>, <code>main</code>, <code>article</code>, <code>footer</code>), one <code>h1</code>, headings in order, and always give images an <code>alt</code> description. Try it in 🧪 <b>Web playground</b>.</p>`,
    [['What is the <code>alt</code> attribute for?', ['styling', 'describing an image for people who cannot see it', 'linking', 'sizing'], 1, 'It helps screen readers and shows if the image fails.'], ['Which tag makes a link?', ['&lt;link&gt;', '&lt;a href&gt;', '&lt;url&gt;', '&lt;go&gt;'], 1, 'The anchor tag.'], ['HTML is mainly for…', ['layout maths', 'structure and meaning', 'storing data', 'animations'], 1, 'CSS handles the looks.']]);
  C('HTML & CSS', 2, 'CSS selectors and the box model', `<pre>.card { padding: 16px; border: 1px solid #ccc; margin: 12px 0; border-radius: 8px; }
#title { color: #ff5a14; }
a:hover { text-decoration: underline; }
* { box-sizing: border-box; }   /* width includes padding and border */</pre><p>Every element is a box: <b>content</b>, then <b>padding</b>, <b>border</b> and <b>margin</b> around it. A <b>class</b> (<code>.card</code>) can be reused; an <b>id</b> (<code>#title</code>) should be unique. If two rules conflict, the more <b>specific</b> selector wins (id &gt; class &gt; tag); if equal, the later one wins.</p>`,
    [['Order of the box from inside to outside:', ['margin, border, padding, content', 'content, padding, border, margin', 'content, margin, padding, border', 'border, content, margin, padding'], 1, 'Content, padding, border, margin.'], ['Which is more specific?', ['a tag', 'a class', 'an id', 'they are equal'], 2, 'id beats class beats tag.'], ['<code>box-sizing: border-box</code> makes width include…', ['margin', 'padding and border', 'only content', 'the shadow'], 1, 'Much easier sizing.']]);
  C('HTML & CSS', 3, 'Layout with flexbox and grid', `<pre>.row  { display: flex; gap: 12px; justify-content: space-between; align-items: center; }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 1rem; }
@media (max-width: 600px) { .row { flex-direction: column; } }
body { font-size: 1rem; }  h1 { font-size: 2rem; }</pre><p><b>Flexbox</b> lays items out in one direction; <b>Grid</b> in rows and columns. <code>@media</code> queries adapt the layout to the screen width — start with the phone layout and add rules for wider screens. Use <code>rem</code> units for text so users’ font settings keep working. Practice in 🧪 <b>Web playground</b> (Ctrl+Alt+U).</p>`,
    [['Flexbox arranges items…', ['in one direction (a row or column)', 'in 3D', 'only in tables', 'randomly'], 0, 'Grid is for two dimensions.'], ['A media query lets you…', ['load images', 'change styles for certain screen sizes', 'play video', 'add scripts'], 1, 'Responsive design.'], ['<code>1rem</code> equals…', ['one pixel', 'the root font size', 'the screen width', 'one character'], 1, 'Usually 16px unless the user changes it.']]);

  finalizeLessons();
})();
