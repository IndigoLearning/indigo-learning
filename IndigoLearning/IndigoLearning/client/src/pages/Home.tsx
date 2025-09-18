import { useLocation } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BookOpen, Globe, Calculator } from "lucide-react";

const subjects = [
  {
    id: "elar",
    label: "ELAR",
    fullName: "English Language Arts & Reading",
    icon: BookOpen,
    gradient: "from-blue-400 to-green-500",
    description: "Reading, writing, grammar, and literature"
  },
  {
    id: "social-studies",
    label: "Social Studies",
    fullName: "Social Studies",
    icon: Globe,
    gradient: "from-orange-400 to-red-500",
    description: "History, geography, civics, and culture"
  },
  {
    id: "math",
    label: "Math",
    fullName: "Mathematics",
    icon: Calculator,
    gradient: "from-purple-400 to-pink-500",
    description: "Numbers, operations, and problem solving"
  }
];

export default function Home() {
  const [, setLocation] = useLocation();

  const handleSubjectSelect = (subjectId: string) => {
    if (subjectId === "math") {
      // For math, redirect to existing grade selection
      setLocation("/grades");
    } else {
      // For other subjects, go to new subject-based grade selection
      setLocation(`/subjects/${subjectId}/grades`);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <section className="mb-12">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-bold text-foreground mb-4">Choose Your Subject</h2>
            <p className="text-2xl text-muted-foreground">What would you like to learn today?</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {subjects.map((subject) => (
              <button
                key={subject.id}
                className={`subject-button bg-gradient-to-br ${subject.gradient} text-white p-8 rounded-3xl shadow-2xl hover:shadow-3xl text-center group transition-all duration-300 hover:scale-105`}
                onClick={() => handleSubjectSelect(subject.id)}
                data-testid={`button-subject-${subject.id}`}
              >
                <div className="mb-6">
                  <subject.icon className="w-16 h-16 mx-auto group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="mb-4">
                  <h3 className="text-3xl font-bold mb-2">{subject.label}</h3>
                  <h4 className="text-lg font-medium opacity-90">{subject.fullName}</h4>
                </div>
                <p className="text-base opacity-80 leading-relaxed">{subject.description}</p>
                <div className="mt-6 bg-white bg-opacity-20 rounded-full px-6 py-3">
                  <span className="text-sm font-semibold">Start Learning →</span>
                </div>
              </button>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <p className="text-lg text-muted-foreground">
              Choose your subject to begin exploring grade-appropriate content and activities!
            </p>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}