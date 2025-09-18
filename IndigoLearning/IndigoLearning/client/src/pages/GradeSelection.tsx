import { useLocation, useParams } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BookOpen, Globe, Calculator, ArrowLeft } from "lucide-react";

const grades = [
  { id: "pre-k", label: "Pre-K", emoji: "🎨", ages: "Ages 3-4", gradient: "from-pink-400 to-purple-500" },
  { id: "k", label: "K", emoji: "🌟", ages: "Ages 5-6", gradient: "from-red-400 to-pink-500" },
  { id: "1", label: "1st", emoji: "1️⃣", ages: "Ages 6-7", gradient: "from-orange-400 to-red-500" },
  { id: "2", label: "2nd", emoji: "2️⃣", ages: "Ages 7-8", gradient: "from-yellow-400 to-orange-500" },
  { id: "3", label: "3rd", emoji: "3️⃣", ages: "Ages 8-9", gradient: "from-green-400 to-blue-500" },
  { id: "4", label: "4th", emoji: "4️⃣", ages: "Ages 9-10", gradient: "from-blue-400 to-purple-500" },
  { id: "5", label: "5th", emoji: "5️⃣", ages: "Ages 10-11", gradient: "from-purple-400 to-pink-500" },
  { id: "6", label: "6th", emoji: "6️⃣", ages: "Ages 11-12", gradient: "from-indigo-400 to-blue-500" },
  { id: "7", label: "7th", emoji: "7️⃣", ages: "Ages 12-13", gradient: "from-teal-400 to-green-500" },
  { id: "8", label: "8th", emoji: "8️⃣", ages: "Ages 13-14", gradient: "from-cyan-400 to-teal-500" },
  { id: "9", label: "9th", emoji: "9️⃣", ages: "Ages 14-15", gradient: "from-emerald-400 to-cyan-500" },
  { id: "10", label: "10th", emoji: "🔟", ages: "Ages 15-16", gradient: "from-lime-400 to-emerald-500" },
  { id: "11", label: "11th", emoji: "1️⃣1️⃣", ages: "Ages 16-17", gradient: "from-amber-400 to-lime-500" },
  { id: "12", label: "12th", emoji: "1️⃣2️⃣", ages: "Ages 17-18", gradient: "from-rose-400 to-amber-500" },
];

const subjectInfo = {
  "elar": {
    name: "ELAR",
    fullName: "English Language Arts & Reading",
    icon: BookOpen,
    color: "text-blue-600",
    description: "Choose your grade to start learning reading, writing, and language skills!"
  },
  "social-studies": {
    name: "Social Studies",
    fullName: "Social Studies",
    icon: Globe,
    color: "text-orange-600",
    description: "Choose your grade to explore history, geography, and culture!"
  },
  "math": {
    name: "Math",
    fullName: "Mathematics",
    icon: Calculator,
    color: "text-purple-600",
    description: "Choose your grade to start practicing math facts!"
  }
};

export default function GradeSelection() {
  const [, setLocation] = useLocation();
  const params = useParams();
  const subject = params.subject; // Will be undefined for legacy /grades route
  
  const currentSubject = subject ? subjectInfo[subject as keyof typeof subjectInfo] : subjectInfo.math;
  const isLegacyRoute = !subject; // True when accessed via /grades (math only)

  const handleGradeSelect = (gradeId: string) => {
    if (subject && subject !== "math") {
      // For non-math subjects, show coming soon message for now
      alert(`${currentSubject?.name} content coming soon! Please try the Math subject for now.`);
      return;
    }
    
    if (isLegacyRoute) {
      // Legacy math route
      setLocation(`/topics/${gradeId}`);
    } else {
      // New subject-based route
      setLocation(`/subjects/${subject}/topics/${gradeId}`);
    }
  };
  
  const handleBackToSubjects = () => {
    setLocation("/");
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <section className="mb-12">
          <div className="text-center mb-8">
            {!isLegacyRoute && (
              <div className="mb-6">
                <button 
                  className="bg-muted text-muted-foreground px-4 py-2 rounded-lg hover:bg-border transition-colors flex items-center gap-2 mx-auto mb-4" 
                  onClick={handleBackToSubjects}
                  data-testid="button-back-to-subjects"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to Subjects
                </button>
                <div className="flex items-center justify-center gap-3 mb-4">
                  {currentSubject && <currentSubject.icon className={`w-8 h-8 ${currentSubject.color}`} />}
                  <h1 className="text-3xl font-bold text-foreground">{currentSubject?.fullName}</h1>
                </div>
              </div>
            )}
            <h2 className="text-4xl font-bold text-foreground mb-3">Choose Your Grade Level</h2>
            <p className="text-xl text-muted-foreground">{currentSubject?.description}</p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {grades.map((grade) => (
              <button
                key={grade.id}
                className={`grade-button bg-gradient-to-br ${grade.gradient} text-white p-6 rounded-2xl shadow-lg hover:shadow-xl text-center group transition-all duration-200`}
                onClick={() => handleGradeSelect(grade.id)}
                data-testid={`button-grade-${grade.id}`}
              >
                <div className="text-3xl mb-2">{grade.emoji}</div>
                <div className="font-bold text-lg">{grade.label}</div>
                <div className="text-sm opacity-90">{grade.ages}</div>
              </button>
            ))}
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
