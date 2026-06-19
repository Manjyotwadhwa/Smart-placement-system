// Rule-based study planner — no external AI dependency
exports.getStudyPlan = async (req, res) => {
  try {
    const { weakAreas, pendingTopics, hoursAvailable } = req.body;
    const hours = Number(hoursAvailable) || 2;

    const sessions = [];
    let currentHour = 9;

    const addSession = (topic, category, tasks, resources, priority, duration = 1) => {
      const start = `${currentHour}:00 ${currentHour < 12 ? "AM" : "PM"}`;
      currentHour += duration;
      const end = `${currentHour}:00 ${currentHour < 12 ? "AM" : "PM"}`;
      sessions.push({ time: `${start} - ${end}`, topic, category, tasks, resources, priority, duration });
    };

    // Weak areas first
    if (weakAreas?.length > 0) {
      const weak = weakAreas[0];
      const taskMap = {
        DSA: ["Revise arrays, strings and basic recursion", "Solve 5 Easy-level questions", "Review time complexity"],
        Aptitude: ["Practice 10 percentage and ratio problems", "Solve 5 number series questions", "Review speed-distance-time formulas"],
        "Core CS": ["Revise OS: process management and deadlock", "Revise DBMS: normalization and SQL joins", "Revise CN: OSI model layers"],
        Verbal: ["Practice 2 reading comprehension passages", "Learn 10 new vocabulary words", "Solve grammar correction exercises"],
        Coding: ["Practice string manipulation problems", "Revise OOP concepts with examples", "Solve 3 basic coding problems"],
      };
      addSession(
        `${weak} Fundamentals Review`,
        weak,
        taskMap[weak] || ["Review core concepts", "Solve practice problems", "Make revision notes"],
        `Focus on ${weak} weak areas identified in your assessments`,
        "High"
      );
    }

    // Pending DSA topics
    if (pendingTopics?.length > 0 && sessions.length < hours) {
      addSession(
        `${pendingTopics[0]} Revision`,
        "DSA",
        [`Study ${pendingTopics[0]} concepts thoroughly`, "Solve 3 concept-check questions", "Note down key points"],
        `Complete ${pendingTopics[0]} in Technical Revision Tracker`,
        "High"
      );
    }

    // Core CS if time permits
    if (sessions.length < hours) {
      addSession(
        "Core Subject Revision",
        "Core CS",
        ["Revise one OS concept (scheduling/deadlock/memory)", "Practice 3 DBMS SQL queries", "Review one networking concept"],
        "GATE notes, GeeksForGeeks articles, previous year questions",
        "Medium"
      );
    }

    // Aptitude if time permits
    if (sessions.length < hours) {
      addSession(
        "Aptitude Practice",
        "Aptitude",
        ["Solve 10 quantitative aptitude problems", "Practice logical reasoning questions", "Work on verbal ability"],
        "IndiaBix, PrepInsta, company-specific aptitude papers",
        "Medium"
      );
    }

    // Limit to available hours
    const finalSessions = sessions.slice(0, hours);

    const greetings = [
      "Consistency today compounds into confidence on placement day.",
      "Every hour of focused practice reduces your interview anxiety.",
      "Stay focused — the offer letter is closer than you think.",
      "Discipline now, freedom later. Let's get to work.",
    ];

    const tips = {
      DSA: "For DSA questions in interviews, always clarify constraints before coding and discuss your approach first.",
      Aptitude: "In aptitude tests, attempt easy questions first and manage time strictly — 1.5 mins per question.",
      "Core CS": "Interviewers love candidates who can explain OS/DBMS concepts with real-world examples.",
      default: "Before your interview, revise the company's tech stack and recent product launches.",
    };

    res.status(200).json({
      plan: {
        greeting: greetings[Math.floor(Math.random() * greetings.length)],
        totalHours: finalSessions.length,
        sessions: finalSessions,
        tip: weakAreas?.length > 0 ? (tips[weakAreas[0]] || tips.default) : tips.default,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Company interview question bank — static, no AI
exports.getMockInterview = async (req, res) => {
  try {
    const { company, role } = req.body;

    const questionBank = {
      Amazon: [
        { type: "DSA", question: "Find the longest substring without repeating characters.", tip: "Use sliding window with a hash set. O(n) time." },
        { type: "DSA", question: "Given a binary tree, find the maximum path sum.", tip: "Use DFS with a global max variable. Think about contribution of each node." },
        { type: "OOP", question: "Design a parking lot system.", tip: "Think about classes: ParkingLot, Floor, Slot, Vehicle. Discuss OOP principles used." },
        { type: "OS", question: "Explain the difference between process and thread with a real-world example.", tip: "Process = independent program. Thread = lightweight unit within process. Use browser tab analogy." },
        { type: "DBMS", question: "Write a SQL query to find the second highest salary.", tip: "Use subquery with MAX() or ROW_NUMBER() window function." },
        { type: "HR", question: "Tell me about a time you handled a conflict in a team project.", tip: "Use STAR format: Situation, Task, Action, Result." },
        { type: "System Design", question: "Design a URL shortener like bit.ly.", tip: "Discuss hashing, database schema, redirection, analytics, and scale considerations." },
        { type: "Project", question: "Walk me through your most complex project and technical decisions made.", tip: "Focus on problem → solution → tech choices → challenges → outcome." },
      ],
      Microsoft: [
        { type: "DSA", question: "Implement a LRU (Least Recently Used) cache.", tip: "Use HashMap + Doubly Linked List for O(1) get and put operations." },
        { type: "DSA", question: "Find all pairs in an array that sum to a target value.", tip: "Use a hash set for O(n) solution. Handle duplicates carefully." },
        { type: "OOP", question: "Explain SOLID principles with examples from your project.", tip: "Cover each: Single Responsibility, Open/Closed, Liskov, Interface Segregation, Dependency Inversion." },
        { type: "OS", question: "What is a deadlock? What are the four necessary conditions?", tip: "Mutual exclusion, hold and wait, no preemption, circular wait. Give a real example." },
        { type: "DBMS", question: "What is database indexing and when should you avoid it?", tip: "Index speeds up reads but slows writes. Avoid on frequently updated columns or small tables." },
        { type: "HR", question: "Where do you see yourself in 5 years?", tip: "Align with technical growth: senior engineer → tech lead. Show ambition with realism." },
        { type: "System Design", question: "Design a notification system that handles millions of users.", tip: "Discuss message queues (Kafka/RabbitMQ), push/pull models, fan-out strategies." },
        { type: "Project", question: "Describe a situation where you had to learn a new technology quickly.", tip: "Show learning agility: what you learned, how fast, and what you built." },
      ],
      Google: [
        { type: "DSA", question: "Given a list of intervals, merge all overlapping intervals.", tip: "Sort by start time, then iterate and merge. O(n log n) time." },
        { type: "DSA", question: "Find the median of two sorted arrays in O(log(m+n)) time.", tip: "Binary search on the smaller array. This is a hard problem — explain approach clearly." },
        { type: "OOP", question: "How would you design a chess game using OOP?", tip: "Classes: Board, Piece (abstract), King, Queen etc., Player, Game. Discuss inheritance and polymorphism." },
        { type: "OS", question: "Explain virtual memory and how page replacement algorithms work.", tip: "Cover page table, page fault, LRU/LFU/FIFO replacement algorithms with tradeoffs." },
        { type: "DBMS", question: "Explain ACID properties and when you'd choose NoSQL over SQL.", tip: "ACID for transactions. NoSQL for scale, flexibility, unstructured data." },
        { type: "HR", question: "Describe a challenging bug you fixed and what you learned.", tip: "Show debugging process: reproduce → isolate → fix → test → prevent recurrence." },
        { type: "System Design", question: "Design Google's search autocomplete feature.", tip: "Trie data structure, caching top-k results, distributed system considerations." },
        { type: "Project", question: "If you could rebuild your project from scratch, what would you do differently?", tip: "Show maturity: mention scalability, testing, better architecture decisions." },
      ],
      TCS: [
        { type: "DSA", question: "Reverse a linked list without using extra space.", tip: "Three pointer approach: prev, curr, next. O(n) time, O(1) space." },
        { type: "DSA", question: "Find duplicate elements in an array.", tip: "Use hash set for O(n) or XOR trick for O(1) space with integer arrays." },
        { type: "OOP", question: "What is the difference between abstract class and interface?", tip: "Abstract: partial implementation, single inheritance. Interface: contract, multiple implementation." },
        { type: "OS", question: "What is the difference between multiprogramming and multitasking?", tip: "Multiprogramming: multiple programs in memory. Multitasking: CPU time sharing between processes." },
        { type: "DBMS", question: "What are the different types of joins in SQL? Explain with examples.", tip: "INNER, LEFT, RIGHT, FULL OUTER, CROSS. Draw a Venn diagram mentally." },
        { type: "HR", question: "Why do you want to join TCS?", tip: "Research TCS: mention scale, global presence, digital transformation initiatives. Be genuine." },
        { type: "Aptitude", question: "If a train travels 60 km in 1 hour, how long to cover 210 km?", tip: "Time = Distance/Speed = 210/60 = 3.5 hours. Basic speed formula." },
        { type: "Project", question: "Explain your final year project in simple terms.", tip: "Problem → Solution → Tech used → Your specific contribution → Result/Impact." },
      ],
      Infosys: [
        { type: "DSA", question: "Check if a given string is a palindrome.", tip: "Two pointer approach from both ends. Handle case sensitivity and spaces." },
        { type: "DSA", question: "Find the second largest element in an array without sorting.", tip: "Single pass with two variables: largest and second_largest." },
        { type: "OOP", question: "Explain inheritance and polymorphism with a real example.", tip: "Use Animal → Dog/Cat example. Runtime polymorphism via method overriding." },
        { type: "OS", question: "What is thrashing in operating systems?", tip: "Excessive paging where CPU spends more time swapping than executing. Caused by insufficient RAM." },
        { type: "DBMS", question: "What is normalization? Explain 1NF, 2NF, and 3NF.", tip: "1NF: atomic values. 2NF: no partial dependency. 3NF: no transitive dependency." },
        { type: "HR", question: "How do you handle pressure and tight deadlines?", tip: "Give specific example: prioritization, breaking tasks, communication, delivery." },
        { type: "Aptitude", question: "A is 30% more efficient than B. If B can complete work in 23 days, when can A complete it?", tip: "If B = 23 days, A = 23/1.3 = 17.7 ≈ 17.69 days." },
        { type: "Project", question: "What technologies did you use and why?", tip: "Justify each tech choice: why Node over Django, why MongoDB over MySQL, etc." },
      ],
      Wipro: [
        { type: "DSA", question: "Print all permutations of a string.", tip: "Use backtracking. Fix one character, recurse on remaining. O(n! * n) time." },
        { type: "DSA", question: "Find the missing number in an array of 1 to n.", tip: "Expected sum = n*(n+1)/2. Subtract actual sum. Or use XOR approach." },
        { type: "OOP", question: "What is encapsulation? How is it implemented in Java/Python?", tip: "Bundling data + methods, restricting direct access via private fields and getters/setters." },
        { type: "OS", question: "Explain CPU scheduling algorithms: FCFS, SJF, Round Robin.", tip: "FCFS: simple but convoy effect. SJF: optimal average wait. RR: fairness with time quantum." },
        { type: "DBMS", question: "What is a stored procedure? When would you use it?", tip: "Precompiled SQL code stored in DB. Use for repeated operations, security, performance." },
        { type: "HR", question: "What are your strengths and how have they helped in academics?", tip: "Pick 2-3 genuine strengths with specific academic or project examples." },
        { type: "Aptitude", question: "Compound interest on Rs 5000 at 10% per annum for 2 years?", tip: "CI = P(1+r/100)^t - P = 5000(1.1)^2 - 5000 = 1050." },
        { type: "Project", question: "Did you face any security challenges in your project?", tip: "Mention: JWT auth, input validation, SQL injection prevention, HTTPS, environment variables." },
      ],
      Cognizant: [
        { type: "DSA", question: "Implement a queue using two stacks.", tip: "Push to stack1. For dequeue, transfer to stack2 if empty, then pop. Amortized O(1)." },
        { type: "DSA", question: "Find the first non-repeating character in a string.", tip: "Use LinkedHashMap to maintain insertion order while counting frequencies." },
        { type: "OOP", question: "What is method overloading vs method overriding?", tip: "Overloading: same name, different params (compile time). Overriding: subclass redefines parent method (runtime)." },
        { type: "OS", question: "What is a semaphore? How does it differ from a mutex?", tip: "Mutex: binary, ownership. Semaphore: counting, signaling. Mutex for mutual exclusion, semaphore for synchronization." },
        { type: "DBMS", question: "What is a trigger in databases? Give a use case.", tip: "Auto-executed on DML events. Use case: audit logging, cascading updates, enforcing business rules." },
        { type: "HR", question: "Describe a time you showed leadership in a group project.", tip: "Use STAR. Focus on initiative taken, how you motivated others, and the outcome." },
        { type: "Aptitude", question: "In how many ways can 4 people be seated in a row?", tip: "4! = 4 x 3 x 2 x 1 = 24 ways. Basic permutation." },
        { type: "Project", question: "How did you ensure your project was scalable?", tip: "Mention: modular code, database indexing, pagination, stateless APIs, environment configs." },
      ],
    };

    const companyQuestions = questionBank[company] || questionBank.TCS;

    res.status(200).json({
      interview: {
        company: company || "TCS",
        role: role || "Software Engineer",
        questions: companyQuestions,
        rounds: getRounds(company),
        tips: getCompanyTips(company),
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

function getRounds(company) {
  const rounds = {
    Amazon: ["Online Assessment (DSA)", "Technical Round 1 (DSA + LLD)", "Technical Round 2 (System Design)", "Bar Raiser Round", "HR Round"],
    Microsoft: ["Coding Assessment", "Technical Interview 1 (DSA)", "Technical Interview 2 (CS Fundamentals)", "Hiring Manager Round"],
    Google: ["Online Assessment (2 DSA problems)", "Phone Screen", "Technical Onsite x3 (DSA + System Design)", "Team Match"],
    TCS: ["National Qualifier Test (NQT)", "Technical Interview", "HR Interview"],
    Infosys: ["Online Test (Aptitude + Verbal + Coding)", "Technical Interview", "HR Interview"],
    Wipro: ["Online Assessment", "Technical Interview", "HR Interview"],
    Cognizant: ["AMCAT Test", "Technical Interview", "Manager Interview", "HR Interview"],
  };
  return rounds[company] || ["Online Assessment", "Technical Interview", "HR Interview"];
}

function getCompanyTips(company) {
  const tips = {
    Amazon: ["Study Amazon Leadership Principles — every answer should reflect them.", "Focus heavily on DSA: arrays, trees, graphs, DP.", "Practice LLD: design patterns and OOP."],
    Microsoft: ["Strong emphasis on problem-solving approach — think aloud.", "Review OS, DBMS, and networking concepts.", "Behavioral questions follow STAR format."],
    Google: ["Hardest DSA questions — practice LeetCode Hard.", "System design is evaluated even for freshers.", "Clarity of thought matters more than perfect code."],
    TCS: ["NQT covers aptitude, verbal, and basic coding.", "Focus on fundamentals: OOP, DBMS, OS.", "Be confident in your project explanation."],
    Infosys: ["Good aptitude score gets you shortlisted.", "Technical questions are fundamental level.", "Prepare to explain your project in detail."],
    Wipro: ["Focus on aptitude: percentages, time-work, series.", "Basic programming questions from C/Java/Python.", "HR is important — prepare situational answers."],
    Cognizant: ["AMCAT score is crucial for shortlisting.", "Focus on verbal ability and logical reasoning.", "Technical questions on OOP and DBMS basics."],
  };
  return tips[company] || ["Focus on fundamentals.", "Practice aptitude daily.", "Be confident in interviews."];
}