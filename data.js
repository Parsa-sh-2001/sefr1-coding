// ===== Shared course data =====
const COURSES = [
  {
    id: "python",
    name: "Python",
    order: "01",
    short: "شروع برنامه‌نویسی با ساده‌ترین و خوانا‌ترین زبان دنیا",
    level: "مقدماتی",
    duration: "۶ هفته",
    advancedPrice: "590,000",
    topics: [
      {
        slug: "install",
        title: "نصب پایتون و راه‌اندازی محیط توسعه",
        explanation: "اولین قدم نصب خود زبان پایتون از سایت رسمی python.org و یک ادیتور کد مثل VS Code است. بعد از نصب، پایتون یک ابزار خط‌فرمان به نام «ترمینال» در اختیارتان می‌گذارد که می‌توانید دستورات پایتون را مستقیماً در آن اجرا کنید — به این محیط REPL گفته می‌شود. برای اجرای یک فایل کامل هم کافی است نام فایل را بعد از دستور python بنویسید.",
        code: "# اجرای این فایل با دستور زیر در ترمینال:\n# python hello.py\n\nprint(\"پایتون نصب شد و آماده‌ست!\")",
        codeNote: "دستور print هرچه داخل پرانتزش بنویسید را روی صفحه نمایش می‌دهد. این اولین ابزار شماست برای دیدن نتیجه‌ی کدتان."
      },
      {
        slug: "first-program",
        title: "اولین برنامه: دستور print و Syntax پایتون",
        explanation: "پایتون به‌جای آکولاد { } برای جداسازی بلوک‌های کد، از تورفتگی (Indentation) استفاده می‌کند؛ یعنی فاصله یا تب در ابتدای خط معنا دارد. هر خط کد معمولاً یک دستور است و نیازی به سمی‌کالن در پایان خط نیست. دستور print() پرکاربردترین راه برای نمایش خروجی است.",
        code: "print(\"سلام دنیا!\")\nprint(\"این خط دوم است\")\nprint(\"پایتون\", \"ساده\", \"است\")  # چند مقدار با کاما",
        codeNote: "وقتی چند مقدار را با کاما به print بدهید، پایتون آن‌ها را با یک فاصله از هم جدا و در یک خط چاپ می‌کند."
      },
      {
        slug: "variables",
        title: "متغیرها و انواع داده",
        explanation: "متغیر مثل یک جای ذخیره با اسم است که یک مقدار را نگه می‌دارد. در پایتون لازم نیست نوع داده را مشخص کنید؛ خود زبان از روی مقدار تشخیص می‌دهد. مهم‌ترین نوع‌ها: int برای عدد صحیح، float برای اعشاری، str برای رشته متنی، و bool برای درست/غلط.",
        code: "name = \"آرمان\"          # str\nage = 21                # int\nheight = 1.78           # float\nis_student = True       # bool\n\nprint(name, age, height, is_student)\nprint(type(age))        # نشان می‌دهد نوع داده چیست",
        codeNote: "تابع type() به شما می‌گوید یک متغیر از چه نوعی است؛ ابزار خوبی برای دیباگ کردن کد است."
      },
      {
        slug: "input",
        title: "ورودی گرفتن از کاربر با input",
        explanation: "تابع input() برنامه را متوقف می‌کند تا کاربر چیزی تایپ کند و Enter بزند، سپس همان متن را به‌صورت رشته (str) برمی‌گرداند. اگر بخواهید ورودی را به‌عنوان عدد استفاده کنید، باید آن را با int() یا float() تبدیل کنید.",
        code: "name = input(\"اسمت چیه؟ \")\nage_text = input(\"چند سالته؟ \")\nage = int(age_text)  # تبدیل رشته به عدد صحیح\n\nprint(f\"سلام {name}! سال بعد {age + 1} سالته.\")",
        codeNote: "f\"...\" یک رشته‌ی فرمت‌دار (f-string) است که اجازه می‌دهد متغیرها را مستقیماً داخل { } درون متن قرار دهید."
      },
      {
        slug: "operators",
        title: "عملگرهای ریاضی، مقایسه‌ای و منطقی",
        explanation: "عملگرهای ریاضی مثل +, -, *, / محاسبات معمول را انجام می‌دهند و // تقسیم صحیح و % باقی‌مانده تقسیم را برمی‌گرداند. عملگرهای مقایسه‌ای مثل ==, !=, >, < یک مقدار بولین (True/False) برمی‌گردانند. عملگرهای منطقی and، or و not برای ترکیب چند شرط با هم استفاده می‌شوند.",
        code: "a, b = 10, 3\nprint(a + b, a - b, a * b)\nprint(a // b, a % b)       # تقسیم صحیح و باقی‌مانده\n\nprint(a > b and b > 0)    # ترکیب دو شرط با and\nprint(a == 10 or b == 100)",
        codeNote: "a, b = 10, 3 یک روش کوتاه برای تعریف چند متغیر در یک خط است."
      },
      {
        slug: "conditionals",
        title: "شرط‌ها: if / elif / else",
        explanation: "با if می‌توانید بخشی از کد را فقط در صورت برقرار بودن یک شرط اجرا کنید. elif (مخفف else if) برای بررسی شرط‌های بیشتر و else برای حالتی است که هیچ‌کدام از شرط‌های قبلی درست نبودند. تورفتگی زیر هر شرط مشخص می‌کند چه کدی به آن شرط تعلق دارد.",
        code: "score = 75\n\nif score >= 90:\n    print(\"عالی\")\nelif score >= 60:\n    print(\"قبول\")\nelse:\n    print(\"نیاز به تلاش بیشتر\")",
        codeNote: "فقط یکی از این سه پیام چاپ می‌شود؛ به‌محض اینکه یک شرط درست باشد، بقیه نادیده گرفته می‌شوند."
      },
      {
        slug: "loops",
        title: "حلقه‌های تکرار: for و while",
        explanation: "حلقه for معمولاً برای تکرار روی یک مجموعه‌ی مشخص (مثل یک بازه‌ی عددی یا یک لیست) استفاده می‌شود. حلقه while تا زمانی که شرطش درست باشد، کد داخلش را تکرار می‌کند — مناسب وقتی تعداد تکرار از قبل معلوم نیست.",
        code: "# حلقه for روی یک بازه عددی\nfor i in range(5):\n    print(\"شمارش:\", i)\n\n# حلقه while\ncount = 3\nwhile count > 0:\n    print(\"باقی‌مانده:\", count)\n    count -= 1",
        codeNote: "range(5) عددهای ۰ تا ۴ را تولید می‌کند؛ پایتون از صفر شمارش را شروع می‌کند."
      },
      {
        slug: "strings",
        title: "رشته‌ها (Strings) و متدهای پرکاربرد",
        explanation: "رشته یک دنباله از کاراکترهاست. پایتون متدهای آماده‌ی زیادی برای کار با رشته دارد: upper() و lower() برای تغییر حروف بزرگ/کوچک، strip() برای حذف فاصله‌های اضافه، split() برای شکستن رشته به لیست، و len() برای گرفتن طول آن.",
        code: "text = \"  Salam Donya  \"\n\nprint(text.strip())          # حذف فاصله‌های دو طرف\nprint(text.upper())          # حروف بزرگ\nprint(len(text))             # طول رشته\nprint(text.strip().split())  # شکستن به لیست کلمات",
        codeNote: "می‌توانید متدها را پشت سر هم زنجیر کنید، مثل text.strip().split() که اول فاصله را حذف می‌کند، بعد به کلمات می‌شکند."
      },
      {
        slug: "lists-tuples",
        title: "لیست (List) و تاپل (Tuple)",
        explanation: "لیست یک مجموعه‌ی قابل‌تغییر از مقادیر است که با [ ] تعریف می‌شود؛ می‌توانید عنصر اضافه، حذف یا تغییر دهید. تاپل شبیه لیست است اما با ( ) تعریف می‌شود و بعد از ساختن، تغییرناپذیر (immutable) است — مناسب برای داده‌هایی که نباید عوض شوند.",
        code: "fruits = [\"سیب\", \"موز\", \"پرتقال\"]\nfruits.append(\"انگور\")     # اضافه کردن به لیست\nprint(fruits[0])            # دسترسی با ایندکس\nprint(fruits)\n\ncoordinates = (35.7, 51.4)  # تاپل\nprint(coordinates[0])",
        codeNote: "ایندکس‌گذاری در پایتون از صفر شروع می‌شود، یعنی fruits[0] اولین عنصر لیست است."
      },
      {
        slug: "dictionaries",
        title: "دیکشنری (Dictionary) و کلید-مقدار",
        explanation: "دیکشنری داده‌ها را به‌صورت جفت‌های کلید-مقدار نگه می‌دارد، نه با ایندکس عددی. این ساختار وقتی می‌خواهید چیزی را با یک نام مشخص (کلید) پیدا کنید بسیار کاربردی است، مثل ذخیره‌ی اطلاعات یک شخص.",
        code: "student = {\n    \"name\": \"آرمان\",\n    \"age\": 21,\n    \"is_active\": True\n}\n\nprint(student[\"name\"])\nstudent[\"age\"] = 22       # تغییر مقدار\nstudent[\"city\"] = \"تهران\" # اضافه کردن کلید جدید\nprint(student)",
        codeNote: "اگر به کلیدی که وجود ندارد دسترسی پیدا کنید پایتون خطا می‌دهد؛ برای جلوگیری از این خطا می‌توانید از student.get(\"city\") استفاده کنید."
      },
      {
        slug: "functions",
        title: "نوشتن و فراخوانی فانکشن با def",
        explanation: "فانکشن یک بلوک کد قابل‌استفاده‌ی مجدد است که با کلیدواژه‌ی def تعریف می‌شود. به‌جای نوشتن یک کد تکراری در چند جا، آن را یک‌بار داخل فانکشن می‌نویسید و هر جا لازم بود فقط نامش را صدا می‌زنید (فراخوانی می‌کنید).",
        code: "def greet():\n    print(\"سلام! خوش اومدی\")\n\ngreet()  # فراخوانی فانکشن\ngreet()  # می‌توانید چندبار صدایش بزنید",
        codeNote: "این اولین فانکشن شماست. تا اینجا، نسخه‌ی رایگان دوره پایتون پوشش داده شده است."
      },
      {
        slug: "function-args-return",
        title: "آرگومان‌ها، مقدار بازگشتی و پارامتر پیش‌فرض",
        explanation: "فانکشن‌ها می‌توانند ورودی (آرگومان) بگیرند تا رفتارشان قابل تغییر باشد، و با return یک مقدار به بیرون از خودشان برگردانند. پارامتر پیش‌فرض هم به شما اجازه می‌دهد یک مقدار اولیه برای آرگومان تعیین کنید که اگر کاربر چیزی ندهد، همان استفاده شود.",
        code: "def add(a, b=10):\n    return a + b\n\nresult1 = add(5, 3)   # هر دو آرگومان داده شده\nresult2 = add(5)      # b از مقدار پیش‌فرض ۱۰ استفاده می‌کند\n\nprint(result1)  # 8\nprint(result2)  # 15",
        codeNote: "return مقدار را برمی‌گرداند تا بتوانید آن را در متغیر ذخیره کنید یا دوباره استفاده کنید — برخلاف print که فقط نمایش می‌دهد."
      }
    ]
  },
  {
    id: "java",
    name: "Java",
    order: "02",
    short: "زبان شیءگرای قدرتمند برای ورود به دنیای نرم‌افزارهای بزرگ",
    level: "مقدماتی",
    duration: "۷ هفته",
    advancedPrice: "470,000",
    topics: [
      {
        slug: "install",
        title: "نصب JDK و راه‌اندازی محیط توسعه",
        explanation: "جاوا برای اجرا شدن نیاز به JDK (Java Development Kit) دارد که شامل کامپایلر و ابزارهای لازم برای ساخت برنامه است. بعد از نصب JDK، یک ادیتور مثل IntelliJ IDEA یا VS Code با افزونه‌ی جاوا کافی است تا بتوانید کدنویسی را شروع کنید. برخلاف پایتون که مستقیم اجرا می‌شود، جاوا اول کامپایل و بعد اجرا می‌شود.",
        code: "// اجرای این فایل:\n// javac Main.java   (کامپایل)\n// java Main          (اجرا)\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"جاوا نصب شد!\");\n    }\n}",
        codeNote: "هر فایل جاوا باید یک کلاس هم‌نام خودش داشته باشد، و نقطه‌ی شروع برنامه همیشه متد main است."
      },
      {
        slug: "structure",
        title: "ساختار یک برنامه جاوا و کلاس main",
        explanation: "جاوا یک زبان کاملاً شیءگراست؛ یعنی هر کد باید داخل یک کلاس (class) نوشته شود. متد main نقطه‌ی شروع اجرای برنامه است و امضای ثابتی دارد: public static void main(String[] args). System.out.println برای چاپ خروجی همراه با رفتن به خط بعد استفاده می‌شود.",
        code: "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"سلام دنیا!\");\n        System.out.println(\"این خط دوم است\");\n    }\n}",
        codeNote: "println یعنی print + خط جدید (newline)؛ اگر فقط بخواهید بدون رفتن به خط بعد چاپ کنید، از print استفاده می‌شود."
      },
      {
        slug: "variables",
        title: "متغیرها و تایپ‌های اولیه",
        explanation: "جاوا یک زبان Statically Typed است، یعنی باید نوع داده‌ی هر متغیر را هنگام تعریف مشخص کنید. مهم‌ترین تایپ‌های اولیه: int برای عدد صحیح، double برای اعشاری، String برای متن، و boolean برای true/false.",
        code: "int age = 21;\ndouble height = 1.78;\nString name = \"آرمان\";\nboolean isStudent = true;\n\nSystem.out.println(name + \" \" + age + \" \" + height);",
        codeNote: "علامت + بین رشته‌ها و عددها در جاوا برای الحاق (Concatenation) متن استفاده می‌شود."
      },
      {
        slug: "input",
        title: "ورودی گرفتن از کاربر با Scanner",
        explanation: "برای گرفتن ورودی از کاربر در جاوا، اول یک شیء از کلاس Scanner می‌سازیم، سپس با متدهایی مثل nextLine() (برای متن) یا nextInt() (برای عدد صحیح) مقدار را می‌خوانیم.",
        code: "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        System.out.print(\"اسمت چیه؟ \");\n        String name = scanner.nextLine();\n        System.out.println(\"سلام \" + name + \"!\");\n    }\n}",
        codeNote: "حتماً باید import java.util.Scanner; را در ابتدای فایل بنویسید تا این کلاس قابل استفاده باشد."
      },
      {
        slug: "conditionals",
        title: "عملگرها و شرط‌ها: if / else if / else / switch",
        explanation: "شرط‌های جاوا شبیه بقیه زبان‌ها با if، else if و else کار می‌کنند، با این تفاوت که هر بلوک باید داخل آکولاد { } قرار بگیرد. switch هم وقتی یک متغیر را با چند مقدار مشخص مقایسه می‌کنید، خواناتر از زنجیره‌ی else if است.",
        code: "int score = 75;\n\nif (score >= 90) {\n    System.out.println(\"عالی\");\n} else if (score >= 60) {\n    System.out.println(\"قبول\");\n} else {\n    System.out.println(\"نیاز به تلاش بیشتر\");\n}",
        codeNote: "برخلاف پایتون، در جاوا حتماً باید شرط داخل پرانتز ( ) و بدنه‌اش داخل آکولاد { } باشد."
      },
      {
        slug: "loops",
        title: "حلقه‌های تکرار: for، while و do-while",
        explanation: "حلقه for زمانی مناسب است که تعداد تکرار از قبل معلوم باشد. حلقه while تا زمانی که شرطش درست باشد ادامه می‌یابد. do-while هم شبیه while است با این تفاوت که حداقل یک‌بار بدنه‌ی حلقه اجرا می‌شود، حتی اگر شرط از ابتدا غلط باشد.",
        code: "for (int i = 0; i < 5; i++) {\n    System.out.println(\"شمارش: \" + i);\n}\n\nint count = 3;\nwhile (count > 0) {\n    System.out.println(\"باقی‌مانده: \" + count);\n    count--;\n}",
        codeNote: "ساختار for در جاوا سه بخش دارد: مقدار اولیه، شرط ادامه، و تغییر متغیر در هر تکرار."
      },
      {
        slug: "arrays",
        title: "آرایه‌ها (Array) در جاوا",
        explanation: "آرایه یک ساختار برای نگه‌داری چند مقدار از یک نوع است، با اندازه‌ی ثابت که هنگام ساخت تعیین می‌شود. برای پیمایش راحت آرایه می‌توانید از حلقه‌ی for-each استفاده کنید.",
        code: "int[] numbers = {10, 20, 30, 40};\n\nSystem.out.println(numbers[0]);  // دسترسی با ایندکس\n\nfor (int num : numbers) {        // حلقه for-each\n    System.out.println(num);\n}",
        codeNote: "اندازه‌ی آرایه بعد از ساختن قابل تغییر نیست؛ اگر به ساختار قابل‌تغییر نیاز دارید، از ArrayList استفاده می‌شود."
      },
      {
        slug: "classes-objects",
        title: "آشنایی مقدماتی با کلاس، شیء و فیلد",
        explanation: "کلاس یک الگو یا قالب برای ساختن شیء (Object) است. فیلدها مشخصاتی هستند که هر شیء از آن کلاس دارد. با new یک شیء جدید از روی کلاس می‌سازیم که به آن نمونه‌سازی (Instantiation) می‌گویند.",
        code: "class Student {\n    String name;\n    int age;\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Student s1 = new Student();\n        s1.name = \"آرمان\";\n        s1.age = 21;\n        System.out.println(s1.name + \" - \" + s1.age);\n    }\n}",
        codeNote: "هر شیء جدید (مثل s1) فضای جداگانه‌ای برای فیلدهای خودش دارد و مستقل از بقیه‌ی اشیاست."
      },
      {
        slug: "methods",
        title: "نوشتن متد (Method) با پارامتر و مقدار بازگشتی",
        explanation: "متد در جاوا همان فانکشن است، با این تفاوت که معمولاً داخل یک کلاس تعریف می‌شود. متد می‌تواند پارامتر بگیرد و با return یک مقدار برگرداند. نوع مقدار بازگشتی باید قبل از نام متد نوشته شود؛ اگر متد چیزی برنمی‌گرداند، از void استفاده می‌شود.",
        code: "public class Main {\n    static int add(int a, int b) {\n        return a + b;\n    }\n\n    public static void main(String[] args) {\n        int result = add(5, 3);\n        System.out.println(result);  // 8\n    }\n}",
        codeNote: "این اولین متد شماست با ورودی و خروجی مشخص. تا اینجا، نسخه‌ی رایگان دوره‌ی جاوا پوشش داده شده است."
      },
      {
        slug: "static",
        title: "متدهای static و تفاوتشون با متدهای معمولی",
        explanation: "متد static به خود کلاس تعلق دارد و نه به یک شیء خاص، یعنی بدون نیاز به ساختن شیء می‌توانید آن را صدا بزنید. متدهای معمولی (Instance Method) برعکس، نیاز به یک شیء از کلاس دارند تا فراخوانی شوند، چون معمولاً با فیلدهای همان شیء کار می‌کنند.",
        code: "class MathHelper {\n    static int square(int x) {   // متد static\n        return x * x;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        int result = MathHelper.square(4);  // بدون ساختن شیء\n        System.out.println(result);  // 16\n    }\n}",
        codeNote: "متد main هم خودش static است، به همین دلیل جاوا می‌تواند آن را بدون ساختن شیء از کلاس اجرا کند."
      }
    ]
  },
  {
    id: "csharp",
    name: "C#",
    order: "03",
    short: "زبان رسمی اکوسیستم مایکروسافت برای ساخت اپلیکیشن و بازی",
    level: "مقدماتی",
    duration: "۷ هفته",
    advancedPrice: "710,000",
    topics: [
      {
        slug: "install",
        title: "نصب Visual Studio و راه‌اندازی پروژه #C",
        explanation: "برای کار با #C معمولاً از Visual Studio یا VS Code همراه با .NET SDK استفاده می‌شود. بعد از نصب، می‌توانید یک پروژه‌ی Console App بسازید که ساده‌ترین نوع پروژه برای شروع یادگیری است. این پروژه به‌صورت خودکار یک فایل Program.cs با کد آماده می‌سازد.",
        code: "// اجرای پروژه:\n// dotnet run\n\nConsole.WriteLine(\"#C نصب شد و آماده‌ست!\");",
        codeNote: "Console.WriteLine متن را چاپ می‌کند و به خط بعد می‌رود؛ پرکاربردترین دستور برای دیدن خروجی برنامه."
      },
      {
        slug: "structure",
        title: "ساختار برنامه، namespace و کلاس Program",
        explanation: "هر برنامه‌ی #C از یک یا چند namespace تشکیل شده که برای دسته‌بندی کد استفاده می‌شود. نقطه‌ی شروع برنامه معمولاً داخل کلاس Program و متد Main قرار دارد. در نسخه‌های جدید #C، می‌توانید بدون نوشتن کلاس و namespace هم کد بنویسید (Top-level statements).",
        code: "using System;\n\nnamespace MyApp\n{\n    class Program\n    {\n        static void Main(string[] args)\n        {\n            Console.WriteLine(\"سلام دنیا!\");\n        }\n    }\n}",
        codeNote: "using System; به برنامه اجازه می‌دهد از کلاس‌های پایه مثل Console استفاده کند."
      },
      {
        slug: "variables",
        title: "متغیرها و تایپ‌های داده در #C",
        explanation: "#C هم مثل جاوا، Statically Typed است؛ یعنی باید نوع هر متغیر را مشخص کنید. مهم‌ترین تایپ‌ها: int برای عدد صحیح، double برای اعشاری، string برای متن، و bool برای true/false. کلیدواژه‌ی var هم می‌تواند نوع را خودکار از روی مقدار تشخیص دهد.",
        code: "int age = 21;\ndouble height = 1.78;\nstring name = \"آرمان\";\nbool isStudent = true;\n\nConsole.WriteLine($\"{name} - {age} - {height}\");",
        codeNote: "$\"...\" یک رشته‌ی فرمت‌دار است که با { } اجازه می‌دهد متغیرها را مستقیم داخل متن قرار دهید — شبیه f-string در پایتون."
      },
      {
        slug: "input",
        title: "ورودی گرفتن از کاربر با Console.ReadLine",
        explanation: "Console.ReadLine() برنامه را متوقف می‌کند تا کاربر چیزی تایپ کرده و Enter بزند، و همان متن را به‌صورت رشته برمی‌گرداند. اگر بخواهید ورودی را به‌عنوان عدد استفاده کنید، باید آن را با Convert.ToInt32 یا int.Parse تبدیل کنید.",
        code: "Console.Write(\"اسمت چیه؟ \");\nstring name = Console.ReadLine();\n\nConsole.Write(\"چند سالته؟ \");\nint age = int.Parse(Console.ReadLine());\n\nConsole.WriteLine($\"سلام {name}! سال بعد {age + 1} سالته.\");",
        codeNote: "Console.Write برخلاف Console.WriteLine بعد از چاپ به خط بعد نمی‌رود."
      },
      {
        slug: "conditionals",
        title: "شرط‌ها: if / else if / else / switch",
        explanation: "ساختار شرط در #C شبیه جاوا با if، else if و else است، با بدنه داخل آکولاد { }. دستور switch هم برای مقایسه‌ی یک متغیر با چند مقدار مشخص خواناتر از زنجیره‌ی else if عمل می‌کند.",
        code: "int score = 75;\n\nif (score >= 90)\n{\n    Console.WriteLine(\"عالی\");\n}\nelse if (score >= 60)\n{\n    Console.WriteLine(\"قبول\");\n}\nelse\n{\n    Console.WriteLine(\"نیاز به تلاش بیشتر\");\n}",
        codeNote: "شرط همیشه داخل پرانتز ( ) نوشته می‌شود، و هر بلوک کد داخل آکولاد { } قرار می‌گیرد."
      },
      {
        slug: "loops",
        title: "حلقه‌های تکرار: for، while و foreach",
        explanation: "حلقه‌ی for برای تکرار با تعداد مشخص، while برای تکرار تا برقرار بودن یک شرط، و foreach مخصوص پیمایش روی عناصر یک مجموعه مثل آرایه یا لیست است — بدون نیاز به مدیریت دستی ایندکس.",
        code: "for (int i = 0; i < 5; i++)\n{\n    Console.WriteLine(\"شمارش: \" + i);\n}\n\nint[] numbers = {10, 20, 30};\nforeach (int num in numbers)\n{\n    Console.WriteLine(num);\n}",
        codeNote: "foreach ساده‌ترین راه برای پیمایش یک مجموعه است، چون خودش ایندکس را مدیریت می‌کند."
      },
      {
        slug: "arrays-lists",
        title: "آرایه (Array) و لیست (List<T>)",
        explanation: "آرایه یک مجموعه با اندازه‌ی ثابت است. List<T> ساختار قابل‌تغییرتری است که می‌توانید با Add عنصر اضافه یا با Remove حذف کنید — مناسب وقتی تعداد عنصرها از قبل معلوم نیست.",
        code: "using System.Collections.Generic;\n\nint[] fixedNumbers = {1, 2, 3};\n\nList<string> fruits = new List<string>();\nfruits.Add(\"سیب\");\nfruits.Add(\"موز\");\nConsole.WriteLine(fruits[0]);\nConsole.WriteLine(fruits.Count);  // تعداد عنصرها",
        codeNote: "<T> یعنی این لیست برای یک نوع خاص (در این مثال string) تعریف شده؛ به این ویژگی Generic می‌گویند."
      },
      {
        slug: "classes",
        title: "آشنایی مقدماتی با کلاس و سازنده (Constructor)",
        explanation: "کلاس قالبی برای ساختن شیء است که شامل فیلد (داده) و متد (رفتار) می‌شود. سازنده (Constructor) یک متد خاص هم‌نام کلاس است که هنگام ساختن شیء جدید با new به‌صورت خودکار اجرا می‌شود — معمولاً برای مقداردهی اولیه به فیلدها.",
        code: "class Student\n{\n    public string Name;\n    public int Age;\n\n    public Student(string name, int age)\n    {\n        Name = name;\n        Age = age;\n    }\n}\n\nStudent s1 = new Student(\"آرمان\", 21);\nConsole.WriteLine($\"{s1.Name} - {s1.Age}\");",
        codeNote: "با تعریف سازنده، مجبورید هنگام ساختن شیء جدید مقدارهای لازم (نام و سن) را بدهید."
      },
      {
        slug: "methods",
        title: "نوشتن متد (Method) با پارامتر ورودی و خروجی",
        explanation: "متد بلوک کد قابل‌استفاده‌ی مجدد است که می‌تواند پارامتر بگیرد و با return یک مقدار برگرداند. نوع مقدار بازگشتی قبل از نام متد نوشته می‌شود؛ اگر متد چیزی برنمی‌گرداند، از void استفاده می‌شود.",
        code: "static int Add(int a, int b)\n{\n    return a + b;\n}\n\nint result = Add(5, 3);\nConsole.WriteLine(result);  // 8",
        codeNote: "این اولین متد شماست با ورودی و خروجی مشخص. تا اینجا، نسخه‌ی رایگان دوره‌ی #C پوشش داده شده است."
      },
      {
        slug: "properties",
        title: "Property ساده و تفاوتش با فیلد",
        explanation: "Property شبیه فیلد است اما به شما اجازه می‌دهد منطق خواندن (get) و نوشتن (set) مقدار را کنترل کنید. این ویژگی یکی از تفاوت‌های مهم #C با زبان‌هایی مثل جاوا است که فیلدها معمولاً مستقیماً در دسترس نیستند و از طریق متد خوانده می‌شوند.",
        code: "class Student\n{\n    public string Name { get; set; }\n    public int Age { get; set; }\n}\n\nStudent s1 = new Student();\ns1.Name = \"آرمان\";  // استفاده مثل یک فیلد معمولی\ns1.Age = 21;\nConsole.WriteLine($\"{s1.Name} - {s1.Age}\");",
        codeNote: "{ get; set; } به‌صورت خودکار یک Property ساده می‌سازد که هم قابل خواندن و هم قابل نوشتن است."
      }
    ]
  },
  {
    id: "go",
    name: "Go",
    order: "04",
    short: "زبان سریع و ساده گوگل برای ساخت سرویس‌های بک‌اند مقیاس‌پذیر",
    level: "مقدماتی",
    duration: "۵ هفته",
    advancedPrice: "300,000",
    topics: [
      {
        slug: "install",
        title: "نصب Go و راه‌اندازی محیط (Go Modules)",
        explanation: "بعد از نصب Go از سایت رسمی go.dev، با دستور go mod init یک پروژه‌ی جدید می‌سازید که فایل go.mod آن وابستگی‌های پروژه را مدیریت می‌کند. Go زبانی است که کدش کامپایل می‌شود ولی اجرای آن بسیار سریع و ساده است.",
        code: "// اجرای این فایل:\n// go run main.go\n\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n\tfmt.Println(\"Go نصب شد و آماده‌ست!\")\n}",
        codeNote: "fmt.Println برای چاپ متن همراه با رفتن به خط بعد استفاده می‌شود؛ fmt پکیج پایه برای ورودی و خروجی است."
      },
      {
        slug: "structure",
        title: "ساختار یک فایل Go، پکیج main و تابع main",
        explanation: "هر فایل Go با اعلام package شروع می‌شود. پکیج main مشخص می‌کند که این فایل یک برنامه‌ی قابل‌اجرا (نه یک کتابخانه) است. تابع main نقطه‌ی شروع اجرای برنامه است، دقیقاً مثل main در جاوا و #C.",
        code: "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tfmt.Println(\"سلام دنیا!\")\n\tfmt.Println(\"این خط دوم است\")\n}",
        codeNote: "import \"fmt\" پکیج fmt را وارد برنامه می‌کند تا بتوانید از Println و توابع مشابه استفاده کنید."
      },
      {
        slug: "variables",
        title: "متغیرها و تایپ‌های داده",
        explanation: "در Go می‌توانید متغیر را با var و مشخص کردن نوع تعریف کنید، یا با := که نوع را خودکار از روی مقدار تشخیص می‌دهد. مهم‌ترین تایپ‌ها: int، float64، string و bool.",
        code: "var age int = 21\nname := \"آرمان\"        // تشخیص خودکار نوع (string)\nheight := 1.78          // تشخیص خودکار نوع (float64)\n\nfmt.Println(name, age, height)",
        codeNote: ":= فقط برای تعریف اولین بار متغیر استفاده می‌شود؛ برای تغییر مقدار بعدی، فقط = به‌کار می‌رود."
      },
      {
        slug: "io",
        title: "ورودی و خروجی با fmt.Println و fmt.Scan",
        explanation: "fmt.Println برای چاپ خروجی و fmt.Scan برای خواندن ورودی از کاربر استفاده می‌شود. هنگام خواندن ورودی، باید آدرس متغیر (با &) را به Scan بدهید تا مقدار وارد‌شده مستقیماً در آن متغیر ذخیره شود.",
        code: "var name string\nfmt.Print(\"اسمت چیه؟ \")\nfmt.Scan(&name)\n\nfmt.Println(\"سلام\", name+\"!\")",
        codeNote: "علامت & به معنای «آدرس حافظه‌ی این متغیر» است؛ Go باید بداند کجا مقدار خوانده‌شده را ذخیره کند."
      },
      {
        slug: "conditionals",
        title: "شرط‌ها: if / else if / else",
        explanation: "ساختار شرط در Go شبیه بقیه زبان‌هاست اما نکته‌ی مهم این است که شرط نیاز به پرانتز ندارد، فقط باید بدنه داخل آکولاد { } باشد.",
        code: "score := 75\n\nif score >= 90 {\n\tfmt.Println(\"عالی\")\n} else if score >= 60 {\n\tfmt.Println(\"قبول\")\n} else {\n\tfmt.Println(\"نیاز به تلاش بیشتر\")\n}",
        codeNote: "برخلاف جاوا و #C، در Go شرط بدون پرانتز نوشته می‌شود: if score >= 90 { ... }"
      },
      {
        slug: "loops",
        title: "حلقه تکرار for (تنها حلقه‌ی Go)",
        explanation: "Go برخلاف بقیه زبان‌ها فقط یک نوع حلقه دارد: for. اما همین یک حلقه می‌تواند مثل for معمولی، مثل while، یا حتی به‌صورت بی‌نهایت استفاده شود؛ این سادگی یکی از ویژگی‌های شناخته‌شده‌ی Go است.",
        code: "for i := 0; i < 5; i++ {\n\tfmt.Println(\"شمارش:\", i)\n}\n\ncount := 3\nfor count > 0 {       // استفاده از for شبیه while\n\tfmt.Println(\"باقی‌مانده:\", count)\n\tcount--\n}",
        codeNote: "وقتی فقط یک شرط بعد از for بنویسید (بدون مقدار اولیه و گام)، رفتارش دقیقاً مثل while در زبان‌های دیگر است."
      },
      {
        slug: "slices-arrays",
        title: "اسلایس (Slice) و آرایه",
        explanation: "آرایه در Go اندازه‌ی ثابت دارد. اسلایس ساختار قابل‌تغییرتری روی آرایه است که می‌توانید با append عنصر اضافه کنید — مشابه List در زبان‌های دیگر و پرکاربردتر از آرایه‌ی معمولی.",
        code: "numbers := []int{10, 20, 30}  // اسلایس\nnumbers = append(numbers, 40)  // اضافه کردن عنصر\n\nfmt.Println(numbers[0])\nfmt.Println(len(numbers))      // تعداد عنصرها",
        codeNote: "append همیشه یک اسلایس جدید برمی‌گرداند، به همین دلیل باید نتیجه را دوباره در numbers ذخیره کنید."
      },
      {
        slug: "maps",
        title: "مپ (Map) و کار با کلید-مقدار",
        explanation: "مپ ساختاری برای نگه‌داری داده به‌صورت جفت‌های کلید-مقدار است، شبیه دیکشنری در پایتون. برای ساختن مپ از make یا یک مقدار اولیه با { } استفاده می‌شود.",
        code: "student := map[string]string{\n\t\"name\": \"آرمان\",\n\t\"city\": \"تهران\",\n}\n\nfmt.Println(student[\"name\"])\nstudent[\"age\"] = \"21\"   // اضافه کردن کلید جدید\nfmt.Println(student)",
        codeNote: "اگر به کلیدی که وجود ندارد دسترسی پیدا کنید، Go به‌جای خطا، مقدار پیش‌فرض آن نوع (مثلاً رشته‌ی خالی) را برمی‌گرداند."
      },
      {
        slug: "functions",
        title: "نوشتن فانکشن با func و بازگشت چندمقداری",
        explanation: "فانکشن در Go با کلیدواژه‌ی func تعریف می‌شود. یکی از ویژگی‌های خاص Go این است که یک فانکشن می‌تواند چند مقدار را همزمان برگرداند — قابلیتی که در بسیاری از زبان‌های دیگر به این سادگی وجود ندارد.",
        code: "func divide(a int, b int) (int, int) {\n\tquotient := a / b\n\tremainder := a % b\n\treturn quotient, remainder\n}\n\nq, r := divide(17, 5)\nfmt.Println(q, r)  // 3 2",
        codeNote: "این اولین فانکشن شماست با بازگشت چندمقداری. تا اینجا، نسخه‌ی رایگان دوره‌ی Go پوشش داده شده است."
      },
      {
        slug: "errors",
        title: "مقدار خطا (error) به‌عنوان خروجی دوم فانکشن",
        explanation: "در Go رسم بر این است که فانکشن‌ها به‌جای پرتاب استثنا (Exception)، یک مقدار error را به‌عنوان آخرین خروجی برمی‌گردانند. اگر همه‌چیز درست پیش رفته باشد، این مقدار nil است؛ در غیر این صورت شامل توضیح خطاست.",
        code: "import \"errors\"\n\nfunc divide(a, b int) (int, error) {\n\tif b == 0 {\n\t\treturn 0, errors.New(\"تقسیم بر صفر ممکن نیست\")\n\t}\n\treturn a / b, nil\n}\n\nresult, err := divide(10, 0)\nif err != nil {\n\tfmt.Println(\"خطا:\", err)\n} else {\n\tfmt.Println(\"نتیجه:\", result)\n}",
        codeNote: "بررسی if err != nil بعد از هر فراخوانی، الگوی استاندارد مدیریت خطا در Go است."
      }
    ]
  },
  {
    id: "rust",
    name: "Rust",
    order: "05",
    short: "زبان سیستمی امن و پرسرعت، انتخاب پروژه‌های حرفه‌ای و بحرانی",
    level: "مقدماتی",
    duration: "۸ هفته",
    advancedPrice: "1,100,000",
    topics: [
      {
        slug: "install",
        title: "نصب Rust و ابزار Cargo برای مدیریت پروژه",
        explanation: "Rust به همراه ابزار Cargo نصب می‌شود که هم وظیفه‌ی مدیریت وابستگی‌ها (مثل npm یا pip) و هم کامپایل و اجرای پروژه را دارد. با دستور cargo new یک پروژه‌ی جدید می‌سازید که شامل یک فایل main.rs آماده است.",
        code: "// اجرای پروژه:\n// cargo run\n\nfn main() {\n    println!(\"Rust نصب شد و آماده‌ست!\");\n}",
        codeNote: "println! یک ماکرو است نه یک فانکشن معمولی، به همین دلیل علامت ! بعدش می‌آید."
      },
      {
        slug: "first-program",
        title: "اولین برنامه با println! و ساختار fn main",
        explanation: "هر برنامه‌ی Rust از تابع fn main شروع می‌شود، دقیقاً مثل جاوا، #C و Go. println! متن را چاپ می‌کند و خودکار به خط بعد می‌رود. برخلاف پایتون، در Rust هر دستور باید با سمی‌کالن (;) پایان یابد.",
        code: "fn main() {\n    println!(\"سلام دنیا!\");\n    println!(\"این خط دوم است\");\n}",
        codeNote: "فراموش کردن سمی‌کالن در پایان دستور، یکی از رایج‌ترین خطاهای کامپایل در Rust برای تازه‌کارهاست."
      },
      {
        slug: "variables-mut",
        title: "متغیرها، تغییرناپذیری (immutability) و mut",
        explanation: "در Rust، متغیرها به‌صورت پیش‌فرض تغییرناپذیر (immutable) هستند — یعنی بعد از مقداردهی اولیه نمی‌توانید مقدارشان را عوض کنید. اگر بخواهید متغیری قابل تغییر باشد، باید صریحاً کلیدواژه‌ی mut را اضافه کنید. این یکی از تفاوت‌های اصلی فلسفه‌ی Rust با بقیه زبان‌هاست.",
        code: "let name = \"آرمان\";      // immutable - قابل تغییر نیست\nlet mut age = 21;        // mutable - قابل تغییر است\n\nage = 22;                 // مجاز است چون mut دارد\nprintln!(\"{} - {}\", name, age);",
        codeNote: "اگر سعی کنید مقدار name را بدون mut تغییر دهید، کامپایلر Rust خطا می‌دهد و اجازه نمی‌دهد."
      },
      {
        slug: "data-types",
        title: "تایپ‌های داده اولیه",
        explanation: "Rust هم Statically Typed است، اما در بسیاری از موارد کامپایلر می‌تواند نوع را خودکار تشخیص دهد. مهم‌ترین تایپ‌ها: i32 برای عدد صحیح، f64 برای اعشاری، bool برای true/false، و char برای یک کاراکتر تکی.",
        code: "let age: i32 = 21;\nlet height: f64 = 1.78;\nlet is_student: bool = true;\nlet grade: char = 'A';\n\nprintln!(\"{} {} {} {}\", age, height, is_student, grade);",
        codeNote: "نوشتن نوع داده بعد از : اختیاری است؛ اگر ننویسید، کامپایلر از روی مقدار آن را تشخیص می‌دهد."
      },
      {
        slug: "conditionals",
        title: "شرط‌ها: if / else if / else",
        explanation: "شرط‌ها در Rust نیازی به پرانتز اطراف شرط ندارند، فقط بدنه باید داخل آکولاد { } باشد — شبیه Go. نکته‌ی مهم این است که if در Rust می‌تواند یک مقدار هم برگرداند و در یک متغیر ذخیره شود.",
        code: "let score = 75;\n\nif score >= 90 {\n    println!(\"عالی\");\n} else if score >= 60 {\n    println!(\"قبول\");\n} else {\n    println!(\"نیاز به تلاش بیشتر\");\n}",
        codeNote: "برخلاف جاوا و #C، اینجا هم شرط بدون پرانتز نوشته می‌شود: if score >= 90 { ... }"
      },
      {
        slug: "loops",
        title: "حلقه‌های loop، while و for",
        explanation: "loop یک حلقه‌ی بی‌نهایت است که تا رسیدن به break ادامه دارد. while تا برقرار بودن شرط تکرار می‌کند. for برای پیمایش روی یک بازه یا مجموعه استفاده می‌شود — مشابه پایتون اما با سینتکس Rust.",
        code: "let mut count = 3;\nwhile count > 0 {\n    println!(\"باقی‌مانده: {}\", count);\n    count -= 1;\n}\n\nfor i in 0..5 {\n    println!(\"شمارش: {}\", i);\n}",
        codeNote: "0..5 یک بازه (Range) از ۰ تا ۴ تولید می‌کند؛ مثل range(5) در پایتون."
      },
      {
        slug: "ownership",
        title: "آشنایی مقدماتی با مالکیت (Ownership) و Borrowing",
        explanation: "مالکیت مهم‌ترین و خاص‌ترین مفهوم Rust است: هر مقدار در حافظه دقیقاً یک «مالک» دارد، و وقتی مالکیت به متغیر دیگری منتقل شود، متغیر قبلی دیگر قابل استفاده نیست. Borrowing (با علامت &) به شما اجازه می‌دهد بدون انتقال مالکیت، به یک مقدار «نگاه» کنید.",
        code: "let s1 = String::from(\"سلام\");\nlet s2 = &s1;   // borrowing - فقط قرض گرفتن، نه مالکیت\n\nprintln!(\"{}\", s1);  // هنوز قابل استفاده است\nprintln!(\"{}\", s2);",
        codeNote: "اگر به‌جای &s1 می‌نوشتیم let s2 = s1;، مالکیت منتقل می‌شد و s1 دیگر قابل استفاده نبود."
      },
      {
        slug: "vectors-strings",
        title: "وکتور (Vector) و رشته (String)",
        explanation: "Vector ساختاری شبیه آرایه است اما اندازه‌اش قابل تغییر است — معادل List در زبان‌های دیگر. String هم نوع رشته‌ی قابل‌تغییر و مالک داده‌ی خودش است، برخلاف &str که فقط یک ارجاع به متن است.",
        code: "let mut fruits: Vec<String> = Vec::new();\nfruits.push(String::from(\"سیب\"));\nfruits.push(String::from(\"موز\"));\n\nprintln!(\"{}\", fruits[0]);\nprintln!(\"{}\", fruits.len());",
        codeNote: "push برای اضافه کردن عنصر جدید به انتهای Vector استفاده می‌شود."
      },
      {
        slug: "functions",
        title: "نوشتن فانکشن با fn و مقدار بازگشتی",
        explanation: "فانکشن در Rust با fn تعریف می‌شود. نوع پارامترها و مقدار بازگشتی باید مشخص شوند. اگر آخرین خط بدنه‌ی فانکشن یک عبارت بدون سمی‌کالن باشد، Rust آن را به‌صورت خودکار به‌عنوان مقدار بازگشتی در نظر می‌گیرد.",
        code: "fn add(a: i32, b: i32) -> i32 {\n    a + b   // بدون سمی‌کالن یعنی این مقدار برگردانده می‌شود\n}\n\nlet result = add(5, 3);\nprintln!(\"{}\", result);  // 8",
        codeNote: "این اولین فانکشن شماست. تا اینجا، نسخه‌ی رایگان دوره‌ی Rust پوشش داده شده است."
      },
      {
        slug: "enums-match",
        title: "Enum و Pattern Matching ساده با match",
        explanation: "Enum به شما اجازه می‌دهد یک نوع داده تعریف کنید که فقط چند مقدار مشخص می‌تواند داشته باشد. match هم ابزار قدرتمندی برای بررسی این مقادیر است — شبیه switch در زبان‌های دیگر، اما با اجبار به بررسی همه‌ی حالت‌های ممکن.",
        code: "enum Direction {\n    North,\n    South,\n    East,\n    West,\n}\n\nfn describe(dir: Direction) -> &'static str {\n    match dir {\n        Direction::North => \"شمال\",\n        Direction::South => \"جنوب\",\n        Direction::East => \"شرق\",\n        Direction::West => \"غرب\",\n    }\n}\n\nprintln!(\"{}\", describe(Direction::North));",
        codeNote: "کامپایلر Rust خطا می‌دهد اگر یکی از حالت‌های enum را در match فراموش کنید — این باعث جلوگیری از باگ‌های پنهان می‌شود."
      }
    ]
  }
];

const TELEGRAM_URL = "https://ble.ir/sefr1coding";

function renderHeader(activePage, base) {
  const tabs = [
    { key: "home", label: "home", file: "index.html" },
    { key: "courses", label: "courses", file: "courses.html" },
    { key: "about", label: "about", file: "about.html" },
    { key: "contact", label: "contact", file: "contact.html" }
  ];

  const tabsHtml = tabs.map(t => `
    <a class="tab ${activePage === t.key ? "active" : ""}" href="${base}${t.file}">
      ${t.label}<span class="ext">.jsx</span>
    </a>
  `).join("");

  return `
    <header class="editorbar">
      <div class="wrap editorbar-inner">
        <div class="traffic">
          <span class="dot red"></span><span class="dot yellow"></span><span class="dot green"></span>
        </div>
        <a class="brand" href="${base}index.html"><span class="b0">0</span>(1) <span style="color:var(--text-dim); font-weight:400;">کدینگ</span></a>
        <nav class="tabs" id="tabsNav">${tabsHtml}</nav>
        <a class="tg-pill" href="${TELEGRAM_URL}" target="_blank" rel="noopener">
          عضویت در کانال بله ↗
        </a>
        <button class="mobile-menu-btn" id="menuBtn" aria-label="باز کردن منو">≡</button>
      </div>
    </header>
  `;
}

function renderFooter(base) {
  return `
    <footer>
      <div class="wrap footer-inner">
        <div class="footer-brand">© ${new Date().getFullYear()} آموزشگاه برنامه‌نویسی 0(1) — همه‌ی کدها از صفر شروع می‌شن.</div>
        <div class="footer-links">
          <a href="${base}index.html">خانه</a>
          <a href="${base}courses.html">دوره‌ها</a>
          <a href="${base}about.html">درباره ما</a>
          <a href="${base}contact.html">تماس</a>
          <a href="${TELEGRAM_URL}" target="_blank" rel="noopener">بله ↗</a>
        </div>
      </div>
    </footer>
  `;
}

function mountChrome(activePage, base) {
  base = base || "";
  document.getElementById("header-mount").innerHTML = renderHeader(activePage, base);
  document.getElementById("footer-mount").innerHTML = renderFooter(base);
  const menuBtn = document.getElementById("menuBtn");
  const tabsNav = document.getElementById("tabsNav");
  if (menuBtn && tabsNav) {
    menuBtn.addEventListener("click", () => tabsNav.classList.toggle("open"));
  }
}
