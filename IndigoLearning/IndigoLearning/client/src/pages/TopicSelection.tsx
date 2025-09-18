import { useLocation } from "wouter";
import { useParams } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getTopicsForGrade } from "@/lib/gradeConfig";
import { ArrowLeft, BookOpen, Globe, Calculator } from "lucide-react";

const subjectInfo = {
  "elar": {
    name: "ELAR",
    fullName: "English Language Arts & Reading",
    icon: BookOpen,
    color: "text-blue-600"
  },
  "social-studies": {
    name: "Social Studies",
    fullName: "Social Studies",
    icon: Globe,
    color: "text-orange-600"
  },
  "math": {
    name: "Math",
    fullName: "Mathematics",
    icon: Calculator,
    color: "text-purple-600"
  }
};

export default function TopicSelection() {
  const [, setLocation] = useLocation();
  const params = useParams();
  const grade = params.grade;
  const subject = params.subject; // Will be undefined for legacy /topics/:grade route

  if (!grade) {
    if (subject) {
      setLocation(`/subjects/${subject}/grades`);
    } else {
      setLocation("/grades");
    }
    return null;
  }

  const currentSubject = subject ? subjectInfo[subject as keyof typeof subjectInfo] : subjectInfo.math;
  const isLegacyRoute = !subject; // True when accessed via /topics/:grade (math only)
  
  // For now, only math has actual topics. Others show coming soon.
  const hasContent = !subject || subject === "math";
  const topics = hasContent ? getTopicsForGrade(grade) : [];
  const gradeLabel = grade === "pre-k" ? "Pre-K" : grade === "k" ? "Kindergarten" : `${grade}${getOrdinalSuffix(grade)} Grade`;

  const handleTopicSelect = (topicId: string) => {
    if (isLegacyRoute) {
      setLocation(`/practice/${grade}/${topicId}`);
    } else {
      setLocation(`/subjects/${subject}/practice/${grade}/${topicId}`);
    }
  };

  const handleBackToGrades = () => {
    if (isLegacyRoute) {
      setLocation("/grades");
    } else {
      setLocation(`/subjects/${subject}/grades`);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <section>
          <div className="flex items-center justify-between mb-8">
            <div>
              {!isLegacyRoute && currentSubject && (
                <div className="flex items-center gap-3 mb-2">
                  <currentSubject.icon className={`w-6 h-6 ${currentSubject.color}`} />
                  <span className="text-xl font-semibold text-muted-foreground">{currentSubject.fullName}</span>
                </div>
              )}
              <h2 className="text-3xl font-bold text-foreground mb-2">
                {gradeLabel} {currentSubject?.name || "Math"} Topics
              </h2>
              <p className="text-lg text-muted-foreground">
                {hasContent ? "Choose a topic to start practicing!" : "Content coming soon! Please try Math for now."}
              </p>
            </div>
            <button 
              className="bg-muted text-muted-foreground px-4 py-2 rounded-lg hover:bg-border transition-colors flex items-center gap-2" 
              onClick={handleBackToGrades}
              data-testid="button-back-to-grades"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Grades
            </button>
          </div>
          
          {hasContent ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {topics.map((topic) => (
                <div
                  key={topic.id}
                  className="math-topic bg-card border border-border rounded-2xl p-6 shadow-lg hover:shadow-xl cursor-pointer group transition-all duration-200"
                  onClick={() => handleTopicSelect(topic.id)}
                  data-testid={`topic-${topic.id}`}
                >
                  <div className="text-center">
                    <div className={`w-16 h-16 bg-gradient-to-br ${topic.gradient} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                      <topic.icon className="text-white text-2xl w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold text-card-foreground mb-2">{topic.label}</h3>
                    <p className="text-muted-foreground text-sm mb-4">{topic.description}</p>
                    <div className="bg-muted rounded-lg p-3">
                      <p className="text-lg font-semibold text-foreground">{topic.example}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="bg-muted rounded-3xl p-12 max-w-md mx-auto">
                <div className="text-6xl mb-6">🚧</div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Coming Soon!</h3>
                <p className="text-lg text-muted-foreground mb-6">
                  {currentSubject?.fullName} content is currently being developed.
                </p>
                <button 
                  className="bg-primary text-primary-foreground px-6 py-3 rounded-xl font-semibold hover:bg-primary/90 transition-colors"
                  onClick={() => setLocation("/subjects/math/grades")}
                  data-testid="button-try-math"
                >
                  Try Math Instead →
                </button>
              </div>
            </div>
          )}
        </section>
      </main>
      
      <Footer />
    </div>
  );
}

function getOrdinalSuffix(num: string): string {
  const n = parseInt(num);
  if (n >= 11 && n <= 13) return "th";
  switch (n % 10) {
    case 1: return "st";
    case 2: return "nd";
    case 3: return "rd";
    default: return "th";
  }
}