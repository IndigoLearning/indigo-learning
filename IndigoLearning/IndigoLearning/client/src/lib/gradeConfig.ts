import { Plus, Minus, X, Divide, PieChart, Shapes, Calculator, FunctionSquare } from "lucide-react";

export interface Topic {
  id: string;
  label: string;
  description: string;
  example: string;
  icon: typeof Plus;
  gradient: string;
}

const allTopics: Topic[] = [
  {
    id: "addition",
    label: "Addition",
    description: "Learn to add numbers together",
    example: "2 + 3 = ?",
    icon: Plus,
    gradient: "from-green-400 to-teal-500"
  },
  {
    id: "subtraction",
    label: "Subtraction",
    description: "Take numbers away",
    example: "8 - 3 = ?",
    icon: Minus,
    gradient: "from-red-400 to-pink-500"
  },
  {
    id: "multiplication",
    label: "Multiplication",
    description: "Multiply numbers together",
    example: "4 × 6 = ?",
    icon: X,
    gradient: "from-blue-400 to-purple-500"
  },
  {
    id: "division",
    label: "Division",
    description: "Split numbers into groups",
    example: "12 ÷ 3 = ?",
    icon: Divide,
    gradient: "from-orange-400 to-red-500"
  },
  {
    id: "fractions",
    label: "Fractions",
    description: "Work with parts of numbers",
    example: "1/2 + 1/4 = ?",
    icon: PieChart,
    gradient: "from-purple-400 to-pink-500"
  },
  {
    id: "decimals",
    label: "Decimals",
    description: "Work with decimal numbers",
    example: "2.5 + 1.3 = ?",
    icon: Calculator,
    gradient: "from-teal-400 to-green-500"
  },
  {
    id: "geometry",
    label: "Geometry",
    description: "Learn about shapes and space",
    example: "Area of square = ?",
    icon: Shapes,
    gradient: "from-indigo-400 to-blue-500"
  },
  {
    id: "algebra",
    label: "Algebra",
    description: "Solve for unknown variables",
    example: "x + 5 = 12",
    icon: FunctionSquare,
    gradient: "from-cyan-400 to-teal-500"
  }
];

export function getTopicsForGrade(grade: string): Topic[] {
  const gradeNum = grade === "pre-k" ? 0 : grade === "k" ? 0 : parseInt(grade);
  
  if (gradeNum <= 1) {
    return allTopics.filter(topic => 
      ["addition", "subtraction"].includes(topic.id)
    );
  } else if (gradeNum <= 3) {
    return allTopics.filter(topic => 
      ["addition", "subtraction", "multiplication", "division"].includes(topic.id)
    );
  } else if (gradeNum <= 6) {
    return allTopics.filter(topic => 
      ["addition", "subtraction", "multiplication", "division", "fractions", "decimals", "geometry"].includes(topic.id)
    );
  } else {
    return allTopics; // All topics for grades 7+
  }
}
