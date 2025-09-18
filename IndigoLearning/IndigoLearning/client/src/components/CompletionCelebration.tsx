import { useLocation } from "wouter";
import type { PracticeSession } from "@shared/schema";

interface CompletionCelebrationProps {
  session: PracticeSession | undefined;
  topic: { label: string };
  grade: string;
  onPracticeAgain: () => void;
  onChooseNewTopic: () => void;
}

export default function CompletionCelebration({ 
  session, 
  topic, 
  grade, 
  onPracticeAgain, 
  onChooseNewTopic 
}: CompletionCelebrationProps) {
  const [, setLocation] = useLocation();

  const accuracy = session && session.totalProblems > 0 
    ? Math.round((session.correctAnswers / session.totalProblems) * 100) 
    : 0;

  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
      <div className="text-center">
        <div className="celebration rounded-3xl p-12 text-white">
          <div className="max-w-2xl mx-auto">
            <div className="text-6xl mb-6">🎉</div>
            <h2 className="text-4xl font-bold mb-4">Congratulations!</h2>
            <p className="text-xl mb-8">
              You completed the {topic.label} practice session!
            </p>
            
            <div className="grid grid-cols-3 gap-6 mb-8">
              <div className="bg-white bg-opacity-20 rounded-2xl p-4">
                <div className="text-3xl font-bold" data-testid="text-final-score">
                  {session?.correctAnswers || 0}
                </div>
                <div className="text-sm opacity-90">Problems Solved</div>
              </div>
              <div className="bg-white bg-opacity-20 rounded-2xl p-4">
                <div className="text-3xl font-bold" data-testid="text-accuracy">
                  {accuracy}%
                </div>
                <div className="text-sm opacity-90">Accuracy</div>
              </div>
              <div className="bg-white bg-opacity-20 rounded-2xl p-4">
                <div className="text-3xl font-bold" data-testid="text-max-streak">
                  {session?.maxStreak || 0}
                </div>
                <div className="text-sm opacity-90">Best Streak</div>
              </div>
            </div>
            
            <div className="flex justify-center space-x-4">
              <button 
                className="bg-white text-primary px-8 py-4 rounded-2xl text-xl font-semibold hover:bg-gray-100 transition-colors shadow-lg" 
                onClick={onPracticeAgain}
                data-testid="button-practice-again"
              >
                Practice Again
              </button>
              <button 
                className="bg-primary bg-opacity-20 text-white border-2 border-white px-8 py-4 rounded-2xl text-xl font-semibold hover:bg-opacity-30 transition-colors" 
                onClick={onChooseNewTopic}
                data-testid="button-choose-new-topic"
              >
                Try New Topic
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
