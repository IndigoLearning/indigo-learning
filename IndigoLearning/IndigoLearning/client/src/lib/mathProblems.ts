export interface MathProblem {
  problem: string;
  answer: number;
}

export function generateProblem(topic: string, grade: string): MathProblem {
  const gradeNum = grade === "pre-k" ? 0 : grade === "k" ? 0 : parseInt(grade);
  
  switch (topic) {
    case "addition":
      return generateAddition(gradeNum);
    case "subtraction":
      return generateSubtraction(gradeNum);
    case "multiplication":
      return generateMultiplication(gradeNum);
    case "division":
      return generateDivision(gradeNum);
    case "fractions":
      return generateFractions(gradeNum);
    case "decimals":
      return generateDecimals(gradeNum);
    case "geometry":
      return generateGeometry(gradeNum);
    case "algebra":
      return generateAlgebra(gradeNum);
    default:
      return generateAddition(gradeNum);
  }
}

function generateAddition(grade: number): MathProblem {
  let a: number, b: number;
  
  if (grade <= 1) {
    a = Math.floor(Math.random() * 10) + 1;
    b = Math.floor(Math.random() * 10) + 1;
  } else if (grade <= 3) {
    a = Math.floor(Math.random() * 50) + 1;
    b = Math.floor(Math.random() * 50) + 1;
  } else {
    a = Math.floor(Math.random() * 100) + 1;
    b = Math.floor(Math.random() * 100) + 1;
  }
  
  return {
    problem: `${a} + ${b} = ?`,
    answer: a + b
  };
}

function generateSubtraction(grade: number): MathProblem {
  let a: number, b: number;
  
  if (grade <= 1) {
    a = Math.floor(Math.random() * 10) + 1;
    b = Math.floor(Math.random() * a) + 1;
  } else if (grade <= 3) {
    a = Math.floor(Math.random() * 50) + 10;
    b = Math.floor(Math.random() * a);
  } else {
    a = Math.floor(Math.random() * 100) + 10;
    b = Math.floor(Math.random() * a);
  }
  
  return {
    problem: `${a} - ${b} = ?`,
    answer: a - b
  };
}

function generateMultiplication(grade: number): MathProblem {
  let a: number, b: number;
  
  if (grade <= 3) {
    a = Math.floor(Math.random() * 5) + 1;
    b = Math.floor(Math.random() * 5) + 1;
  } else if (grade <= 6) {
    a = Math.floor(Math.random() * 10) + 1;
    b = Math.floor(Math.random() * 10) + 1;
  } else {
    a = Math.floor(Math.random() * 12) + 1;
    b = Math.floor(Math.random() * 12) + 1;
  }
  
  return {
    problem: `${a} × ${b} = ?`,
    answer: a * b
  };
}

function generateDivision(grade: number): MathProblem {
  let divisor: number, quotient: number, dividend: number;
  
  if (grade <= 3) {
    divisor = Math.floor(Math.random() * 5) + 2;
    quotient = Math.floor(Math.random() * 5) + 1;
  } else if (grade <= 6) {
    divisor = Math.floor(Math.random() * 10) + 2;
    quotient = Math.floor(Math.random() * 10) + 1;
  } else {
    divisor = Math.floor(Math.random() * 12) + 2;
    quotient = Math.floor(Math.random() * 12) + 1;
  }
  
  dividend = divisor * quotient;
  
  return {
    problem: `${dividend} ÷ ${divisor} = ?`,
    answer: quotient
  };
}

function generateFractions(grade: number): MathProblem {
  if (grade <= 4) {
    // Simple fraction identification
    const numerator = Math.floor(Math.random() * 5) + 1;
    const denominator = Math.floor(Math.random() * 5) + numerator + 1;
    return {
      problem: `What is ${numerator}/${denominator} as a decimal?`,
      answer: Math.round((numerator / denominator) * 100) / 100
    };
  } else {
    // Fraction addition with same denominators
    const denominator = Math.floor(Math.random() * 8) + 2;
    const num1 = Math.floor(Math.random() * denominator);
    const num2 = Math.floor(Math.random() * (denominator - num1));
    const result = num1 + num2;
    
    return {
      problem: `${num1}/${denominator} + ${num2}/${denominator} = ?/${denominator}`,
      answer: result
    };
  }
}

function generateDecimals(grade: number): MathProblem {
  if (grade <= 5) {
    const a = Math.round((Math.random() * 10) * 10) / 10;
    const b = Math.round((Math.random() * 10) * 10) / 10;
    return {
      problem: `${a} + ${b} = ?`,
      answer: Math.round((a + b) * 10) / 10
    };
  } else {
    const a = Math.round((Math.random() * 100) * 100) / 100;
    const b = Math.round((Math.random() * 100) * 100) / 100;
    return {
      problem: `${a} × ${b} = ?`,
      answer: Math.round((a * b) * 100) / 100
    };
  }
}

function generateGeometry(grade: number): MathProblem {
  const shapes = ["square", "rectangle", "triangle", "circle"];
  const shape = shapes[Math.floor(Math.random() * shapes.length)];
  
  if (grade <= 6) {
    // Perimeter problems
    if (shape === "square") {
      const side = Math.floor(Math.random() * 10) + 1;
      return {
        problem: `Perimeter of square with side ${side} = ?`,
        answer: side * 4
      };
    } else {
      const length = Math.floor(Math.random() * 10) + 1;
      const width = Math.floor(Math.random() * 10) + 1;
      return {
        problem: `Perimeter of rectangle ${length}×${width} = ?`,
        answer: 2 * (length + width)
      };
    }
  } else {
    // Area problems
    if (shape === "square") {
      const side = Math.floor(Math.random() * 10) + 1;
      return {
        problem: `Area of square with side ${side} = ?`,
        answer: side * side
      };
    } else {
      const length = Math.floor(Math.random() * 10) + 1;
      const width = Math.floor(Math.random() * 10) + 1;
      return {
        problem: `Area of rectangle ${length}×${width} = ?`,
        answer: length * width
      };
    }
  }
}

function generateAlgebra(grade: number): MathProblem {
  if (grade <= 8) {
    // Simple linear equations
    const a = Math.floor(Math.random() * 10) + 1;
    const b = Math.floor(Math.random() * 20) + 1;
    const x = Math.floor(Math.random() * 10) + 1;
    const result = a * x + b;
    
    return {
      problem: `${a}x + ${b} = ${result}, x = ?`,
      answer: x
    };
  } else {
    // Quadratic or more complex
    const a = Math.floor(Math.random() * 5) + 1;
    const b = Math.floor(Math.random() * 10) + 1;
    const x = Math.floor(Math.random() * 5) + 1;
    const result = a * x * x + b;
    
    return {
      problem: `${a}x² + ${b} = ${result}, x = ?`,
      answer: x
    };
  }
}
