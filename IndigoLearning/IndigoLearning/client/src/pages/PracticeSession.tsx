import { useState, useEffect } from "react";
import { useLocation, useParams } from "wouter";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CompletionCelebration from "@/components/CompletionCelebration";
import { getTopicsForGrade } from "@/lib/gradeConfig";
import { generateProblem } from "@/lib/mathProblems";
import { apiRequest } from "@/lib/queryClient";
import { ArrowLeft, Clock } from "lucide-react";
import type { PracticeSession, MathProblem } from "@shared/schema";

export default function PracticeSession() {
  const [, setLocation] = useLocation();
  const params = useParams();
  const queryClient = useQueryClient();
  const grade = params.grade;
  const topic = params.topic;
  const subject = params.subject; // Will be undefined for legacy /practice/:grade/:topic route

  const [currentAnswer, setCurrentAnswer] = useState("");
  const [currentProblemIndex, setCurrentProblemIndex] = useState(0);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [problems, setProblems] = useState<Array<{ problem: string; answer: number; id?: string }>>([]);
  const [feedback, setFeedback] = useState<{ type: "correct" | "incorrect" | null; message: string }>({ type: null, message: "" });
  const [showCompletion, setShowCompletion] = useState(false);
  const [startTime, setStartTime] = useState<number>(Date.now());

  if (!grade || !topic) {
    if (subject) {
      setLocation(`/subjects/${subject}/grades`);
    } else {
      setLocation("/grades");
    }
    return null;
  }
  
  const isLegacyRoute = !subject; // True when accessed via /practice/:grade/:topic (math only)

  const topics = getTopicsForGrade(grade);
  const currentTopic = topics.find(t => t.id === topic);
  
  if (!currentTopic) {
    if (isLegacyRoute) {
      setLocation(`/topics/${grade}`);
    } else {
      setLocation(`/subjects/${subject}/topics/${grade}`);
    }
    return null;
  }

  // Create session mutation
  const createSessionMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("POST", "/api/practice-sessions", {
        grade,
        topic,
        totalProblems: 0,
        correctAnswers: 0,
        currentStreak: 0,
        maxStreak: 0,
        isCompleted: 0,
      });
      return response.json();
    },
    onSuccess: (session: PracticeSession) => {
      setSessionId(session.id);
      // Generate initial problems
      const newProblems = Array.from({ length: 20 }, () => generateProblem(topic, grade));
      setProblems(newProblems);
    },
  });

  // Get session data
  const { data: session } = useQuery({
    queryKey: ["/api/practice-sessions", sessionId],
    enabled: !!sessionId,
  });

  // Update session mutation
  const updateSessionMutation = useMutation({
    mutationFn: async (updates: Partial<PracticeSession>) => {
      const response = await apiRequest("PATCH", `/api/practice-sessions/${sessionId}`, updates);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/practice-sessions", sessionId] });
    },
  });

  // Submit answer mutation
  const submitAnswerMutation = useMutation({
    mutationFn: async ({ userAnswer, isCorrect, timeSpent }: { userAnswer: string; isCorrect: boolean; timeSpent: number }) => {
      const currentProblem = problems[currentProblemIndex];
      const response = await apiRequest("POST", "/api/math-problems", {
        sessionId: sessionId!,
        problem: currentProblem.problem,
        answer: currentProblem.answer.toString(),
        userAnswer,
        isCorrect: isCorrect ? 1 : 0,
        timeSpent,
      });
      return response.json();
    },
  });

  // Initialize session on component mount
  useEffect(() => {
    if (!sessionId) {
      createSessionMutation.mutate();
    }
  }, []);

  const currentProblem = problems[currentProblemIndex];

  const handleSubmitAnswer = async () => {
    if (!currentProblem || !sessionId) return;

    const userAnswerNum = parseFloat(currentAnswer);
    const isCorrect = Math.abs(userAnswerNum - currentProblem.answer) < 0.001;
    const timeSpent = Date.now() - startTime;

    // Submit the answer
    submitAnswerMutation.mutate({
      userAnswer: currentAnswer,
      isCorrect,
      timeSpent,
    });

    // Update session statistics
    const newTotalProblems = (session?.totalProblems || 0) + 1;
    const newCorrectAnswers = (session?.correctAnswers || 0) + (isCorrect ? 1 : 0);
    const newCurrentStreak = isCorrect ? (session?.currentStreak || 0) + 1 : 0;
    const newMaxStreak = Math.max(session?.maxStreak || 0, newCurrentStreak);

    updateSessionMutation.mutate({
      totalProblems: newTotalProblems,
      correctAnswers: newCorrectAnswers,
      currentStreak: newCurrentStreak,
      maxStreak: newMaxStreak,
    });

    // Show feedback
    setFeedback({
      type: isCorrect ? "correct" : "incorrect",
      message: isCorrect ? "Great job! That's correct! 🎉" : "Not quite right. Try again! 💪"
    });

    // Move to next problem or show completion
    setTimeout(() => {
      if (currentProblemIndex >= problems.length - 1) {
        // Session complete
        updateSessionMutation.mutate({ isCompleted: 1 });
        setShowCompletion(true);
      } else {
        setCurrentProblemIndex(currentProblemIndex + 1);
        setCurrentAnswer("");
        setFeedback({ type: null, message: "" });
        setStartTime(Date.now());
      }
    }, 1500);
  };

  const handleSkipProblem = () => {
    if (currentProblemIndex >= problems.length - 1) {
      updateSessionMutation.mutate({ isCompleted: 1 });
      setShowCompletion(true);
    } else {
      setCurrentProblemIndex(currentProblemIndex + 1);
      setCurrentAnswer("");
      setFeedback({ type: null, message: "" });
      setStartTime(Date.now());
    }
  };

  const handleBackToTopics = () => {
    if (isLegacyRoute) {
      setLocation(`/topics/${grade}`);
    } else {
      setLocation(`/subjects/${subject}/topics/${grade}`);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && currentAnswer.trim()) {
      handleSubmitAnswer();
    }
  };

  if (showCompletion) {
    return (
      <CompletionCelebration
        session={session}
        topic={currentTopic}
        grade={grade}
        onPracticeAgain={() => {
          setShowCompletion(false);
          setCurrentProblemIndex(0);
          setCurrentAnswer("");
          setFeedback({ type: null, message: "" });
          setStartTime(Date.now());
          createSessionMutation.mutate();
        }}
        onChooseNewTopic={() => {
          if (isLegacyRoute) {
            setLocation(`/topics/${grade}`);
          } else {
            setLocation(`/subjects/${subject}/topics/${grade}`);
          }
        }}
      />
    );
  }

  if (createSessionMutation.isPending || !currentProblem) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <div className="text-xl text-muted-foreground">Loading practice session...</div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const progress = ((currentProblemIndex + 1) / problems.length) * 100;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <section>
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-2">
                {currentTopic.label} Practice
              </h2>
              <p className="text-lg text-muted-foreground">Let's practice some problems!</p>
            </div>
            <button 
              className="bg-muted text-muted-foreground px-4 py-2 rounded-lg hover:bg-border transition-colors flex items-center gap-2" 
              onClick={handleBackToTopics}
              data-testid="button-back-to-topics"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Topics
            </button>
          </div>
          
          {/* Progress Bar */}
          <div className="bg-muted rounded-full h-4 mb-8">
            <div 
              className="bg-gradient-to-r from-accent to-primary h-4 rounded-full transition-all duration-300" 
              style={{ width: `${progress}%` }}
              data-testid="progress-bar"
            />
          </div>
          
          {/* Score Display */}
          <div className="flex justify-center space-x-8 mb-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-accent" data-testid="text-correct-answers">
                {session?.correctAnswers || 0}
              </div>
              <div className="text-sm text-muted-foreground">Correct</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-secondary" data-testid="text-total-problems">
                {currentProblemIndex + 1}
              </div>
              <div className="text-sm text-muted-foreground">Current</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary" data-testid="text-streak">
                {session?.currentStreak || 0}
              </div>
              <div className="text-sm text-muted-foreground">Streak</div>
            </div>
          </div>
          
          {/* Problem Card */}
          <div className="max-w-2xl mx-auto">
            <div className="bg-card border border-border rounded-3xl p-8 shadow-2xl text-center">
              <div className="mb-8">
                <h3 className="text-5xl font-bold text-card-foreground mb-4" data-testid="text-current-problem">
                  {currentProblem.problem}
                </h3>
                <p className="text-lg text-muted-foreground">
                  Problem {currentProblemIndex + 1} of {problems.length}
                </p>
              </div>
              
              {/* Answer Input */}
              <div className="mb-8">
                <input 
                  type="number" 
                  step="0.01"
                  className="w-32 h-16 text-3xl font-bold text-center border-2 border-border rounded-2xl focus:border-primary focus:outline-none focus:ring-4 focus:ring-ring transition-all" 
                  placeholder="?" 
                  value={currentAnswer}
                  onChange={(e) => setCurrentAnswer(e.target.value)}
                  onKeyPress={handleKeyPress}
                  data-testid="input-answer"
                />
              </div>
              
              {/* Action Buttons */}
              <div className="flex justify-center space-x-4">
                <button 
                  className="bg-primary text-primary-foreground px-8 py-4 rounded-2xl text-xl font-semibold hover:bg-primary/90 transition-colors shadow-lg disabled:opacity-50" 
                  onClick={handleSubmitAnswer}
                  disabled={!currentAnswer.trim() || submitAnswerMutation.isPending}
                  data-testid="button-check-answer"
                >
                  Check Answer
                </button>
                <button 
                  className="bg-muted text-muted-foreground px-6 py-4 rounded-2xl text-lg hover:bg-border transition-colors" 
                  onClick={handleSkipProblem}
                  data-testid="button-skip-problem"
                >
                  Skip
                </button>
              </div>
            </div>
            
            {/* Feedback Section */}
            {feedback.type && (
              <div className="mt-6 text-center">
                <div className={`bounce-in ${feedback.type === "correct" ? "text-accent" : "text-destructive"}`}>
                  <div className={`${feedback.type === "correct" ? "bg-accent text-accent-foreground" : "bg-destructive text-destructive-foreground"} px-6 py-3 rounded-2xl inline-flex items-center text-lg font-semibold`}>
                    {feedback.message}
                  </div>
                </div>
                <div className="mt-4 text-muted-foreground">
                  <p className="text-lg">You're doing amazing! Keep it up! ⭐</p>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
