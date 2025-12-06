import React, { useState, useEffect, useRef } from 'react';
import { 
  Dumbbell, 
  Timer, 
  Calendar, 
  Plus, 
  Play, 
  ChevronRight, 
  X, 
  Save, 
  History, 
  Trophy,
  Flame,
  LayoutDashboard,
  Settings,
  ArrowLeft,
  CheckCircle2,
  Clock
} from 'lucide-react';

// --- Mock Data ---
const DEFAULT_EXERCISES = [
  { id: 'ex1', name: 'Push Up', category: 'Chest', type: 'reps' },
  { id: 'ex2', name: 'Squat', category: 'Legs', type: 'reps' },
  { id: 'ex3', name: 'Pull Up', category: 'Back', type: 'reps' },
  { id: 'ex4', name: 'Plank', category: 'Core', type: 'duration' },
  { id: 'ex5', name: 'Lunges', category: 'Legs', type: 'reps' },
  { id: 'ex6', name: 'Shoulder Press', category: 'Shoulders', type: 'reps' },
  { id: 'ex7', name: 'Deadlift', category: 'Back', type: 'reps' },
  { id: 'ex8', name: 'Bench Press', category: 'Chest', type: 'reps' },
  { id: 'ex9', name: 'Running', category: 'Cardio', type: 'duration' },
  { id: 'ex10', name: 'Burpees', category: 'Cardio', type: 'reps' },
];

const DEFAULT_WORKOUTS = [
  {
    id: 'w1',
    name: 'Full Body Blast',
    exercises: [
      { exerciseId: 'ex1', sets: 3, target: 12 },
      { exerciseId: 'ex2', sets: 3, target: 15 },
      { exerciseId: 'ex4', sets: 3, target: 60 },
    ]
  },
  {
    id: 'w2',
    name: 'Upper Body Power',
    exercises: [
      { exerciseId: 'ex1', sets: 4, target: 10 },
      { exerciseId: 'ex3', sets: 4, target: 8 },
      { exerciseId: 'ex6', sets: 3, target: 12 },
    ]
  }
];

// --- Components ---

const Card = ({ children, className = "" }) => (
  <div className={`bg-slate-800 rounded-xl p-4 shadow-lg border border-slate-700 ${className}`}>
    {children}
  </div>
);

const Button = ({ children, onClick, variant = "primary", className = "", disabled = false }) => {
  const baseStyle = "px-4 py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 active:scale-95 touch-manipulation";
  const variants = {
    primary: "bg-blue-600 hover:bg-blue-500 text-white shadow-blue-900/20 shadow-lg",
    secondary: "bg-slate-700 hover:bg-slate-600 text-slate-100",
    danger: "bg-red-500 hover:bg-red-400 text-white",
    outline: "border-2 border-slate-600 text-slate-300 hover:border-slate-500",
    ghost: "bg-transparent hover:bg-slate-800 text-slate-400 hover:text-white"
  };
  
  return (
    <button 
      onClick={onClick} 
      disabled={disabled}
      className={`${baseStyle} ${variants[variant]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
    >
      {children}
    </button>
  );
};

const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

// --- Main App Component ---

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [activeWorkout, setActiveWorkout] = useState(null); // The workout currently being performed
  const [customWorkouts, setCustomWorkouts] = useState(DEFAULT_WORKOUTS);
  const [history, setHistory] = useState([]);
  const [isCreating, setIsCreating] = useState(false); // Creating a new routine template

  // Navigation Handler
  const renderContent = () => {
    if (activeWorkout) {
      return <ActiveSession 
        workout={activeWorkout} 
        onFinish={(log) => {
          setHistory([log, ...history]);
          setActiveWorkout(null);
        }}
        onCancel={() => setActiveWorkout(null)}
      />;
    }

    if (isCreating) {
      return <WorkoutBuilder 
        onSave={(newWorkout) => {
          setCustomWorkouts([...customWorkouts, newWorkout]);
          setIsCreating(false);
        }}
        onCancel={() => setIsCreating(false)}
      />;
    }

    switch (activeTab) {
      case 'dashboard':
        return <Dashboard 
          workouts={customWorkouts} 
          onStartWorkout={setActiveWorkout}
          history={history}
        />;
      case 'workouts':
        return <WorkoutsList 
          workouts={customWorkouts} 
          onStartWorkout={setActiveWorkout}
          onCreate={() => setIsCreating(true)}
        />;
      case 'exercises':
        return <ExerciseLibrary />;
      case 'history':
        return <HistoryLog history={history} />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex flex-col h-screen bg-slate-950 text-slate-100 font-sans selection:bg-blue-500/30">
      {/* Header */}
      {!activeWorkout && (
        <header className="px-6 py-5 bg-slate-900 border-b border-slate-800 flex justify-between items-center sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Dumbbell className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
              FitTrack Pro
            </h1>
          </div>
          <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center">
            <span className="text-xs font-bold text-slate-400">JS</span>
          </div>
        </header>
      )}

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto pb-24 scrollbar-hide">
        <div className="max-w-md mx-auto min-h-full">
          {renderContent()}
        </div>
      </main>

      {/* Bottom Navigation */}
      {!activeWorkout && !isCreating && (
        <nav className="fixed bottom-0 w-full bg-slate-900 border-t border-slate-800 pb-safe">
          <div className="flex justify-around items-center h-16 max-w-md mx-auto">
            <NavIcon icon={LayoutDashboard} label="Home" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} />
            <NavIcon icon={Dumbbell} label="Workouts" active={activeTab === 'workouts'} onClick={() => setActiveTab('workouts')} />
            <NavIcon icon={Trophy} label="Exercises" active={activeTab === 'exercises'} onClick={() => setActiveTab('exercises')} />
            <NavIcon icon={History} label="History" active={activeTab === 'history'} onClick={() => setActiveTab('history')} />
          </div>
        </nav>
      )}
    </div>
  );
}

const NavIcon = ({ icon: Icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center justify-center w-full h-full transition-colors ${active ? 'text-blue-500' : 'text-slate-500 hover:text-slate-300'}`}
  >
    <Icon className={`w-6 h-6 ${active ? 'fill-current opacity-20 stroke-2' : 'stroke-2'}`} />
    <span className="text-[10px] font-medium mt-1">{label}</span>
  </button>
);

// --- Sub-Screens ---

function Dashboard({ workouts, onStartWorkout, history }) {
  return (
    <div className="p-4 space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white shadow-lg shadow-blue-900/20">
        <h2 className="text-2xl font-bold mb-1">Ready to crush it?</h2>
        <p className="text-blue-100 text-sm mb-4">You have 2 workouts scheduled this week.</p>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full backdrop-blur-sm">
            <Flame className="w-4 h-4 text-orange-300" />
            <span className="text-xs font-bold">3 Day Streak</span>
          </div>
          <div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full backdrop-blur-sm">
            <Trophy className="w-4 h-4 text-yellow-300" />
            <span className="text-xs font-bold">Level 5</span>
          </div>
        </div>
      </div>

      {/* Quick Start */}
      <div>
        <h3 className="text-lg font-bold text-slate-200 mb-3">Quick Start</h3>
        <div className="grid grid-cols-2 gap-3">
          {workouts.slice(0, 2).map(workout => (
            <Card key={workout.id} className="hover:border-blue-500/50 transition-colors group cursor-pointer" onClick={() => onStartWorkout(workout)}>
              <div className="bg-blue-500/10 w-10 h-10 rounded-lg flex items-center justify-center mb-3 group-hover:bg-blue-500 transition-colors">
                <Play className="w-5 h-5 text-blue-500 group-hover:text-white" />
              </div>
              <h4 className="font-semibold text-slate-100 truncate">{workout.name}</h4>
              <p className="text-xs text-slate-400 mt-1">{workout.exercises.length} Exercises</p>
            </Card>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <h3 className="text-lg font-bold text-slate-200 mb-3">Recent Activity</h3>
        <div className="space-y-3">
          {history.length === 0 ? (
            <div className="text-center py-8 text-slate-500 bg-slate-900 rounded-xl border border-slate-800 border-dashed">
              <History className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p>No workouts logged yet.</p>
            </div>
          ) : (
            history.slice(0, 3).map((log, idx) => (
              <div key={idx} className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center text-green-500">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-medium text-slate-200">{log.name}</h4>
                    <p className="text-xs text-slate-500">{new Date(log.date).toLocaleDateString()}</p>
                  </div>
                </div>
                <span className="text-sm font-mono text-slate-400">{formatTime(log.duration)}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

function WorkoutsList({ workouts, onStartWorkout, onCreate }) {
  return (
    <div className="p-4 space-y-4">
      <div className="flex justify-between items-end mb-2">
        <h2 className="text-2xl font-bold text-white">My Routines</h2>
        <Button onClick={onCreate} variant="secondary" className="px-3 py-2 text-sm">
          <Plus className="w-4 h-4" /> New
        </Button>
      </div>
      
      {workouts.map(workout => (
        <Card key={workout.id} className="group">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-lg font-bold text-slate-100">{workout.name}</h3>
              <p className="text-sm text-slate-400 mt-1">
                {workout.exercises.map(e => {
                  const exName = DEFAULT_EXERCISES.find(ex => ex.id === e.exerciseId)?.name;
                  return exName;
                }).join(', ')}
              </p>
            </div>
            <div className="bg-slate-700 px-2 py-1 rounded text-xs text-slate-300 font-mono">
              ~45m
            </div>
          </div>
          <Button onClick={() => onStartWorkout(workout)} className="w-full">
            Start Workout
          </Button>
        </Card>
      ))}
    </div>
  );
}

function ExerciseLibrary() {
  const [search, setSearch] = useState("");
  const filtered = DEFAULT_EXERCISES.filter(ex => 
    ex.name.toLowerCase().includes(search.toLowerCase()) || 
    ex.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-2xl font-bold text-white mb-4">Exercise Library</h2>
      <input 
        type="text" 
        placeholder="Search exercises..." 
        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      
      <div className="grid gap-3">
        {filtered.map(ex => (
          <div key={ex.id} className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex items-center justify-between hover:bg-slate-800 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400">
                <Dumbbell className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-medium text-slate-200">{ex.name}</h4>
                <p className="text-xs text-slate-500">{ex.category}</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-600" />
          </div>
        ))}
      </div>
    </div>
  );
}

function ActiveSession({ workout, onFinish, onCancel }) {
  const [elapsed, setElapsed] = useState(0);
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [completedSets, setCompletedSets] = useState({});
  const [restTimer, setRestTimer] = useState(null);
  
  // Timer effect
  useEffect(() => {
    const timer = setInterval(() => setElapsed(e => e + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  // Rest Timer logic
  useEffect(() => {
    let interval;
    if (restTimer > 0) {
      interval = setInterval(() => setRestTimer(t => t - 1), 1000);
    } else if (restTimer === 0) {
      setRestTimer(null);
      // Play sound or vibrate here
    }
    return () => clearInterval(interval);
  }, [restTimer]);

  const currentExercise = workout.exercises[currentExerciseIndex];
  const exerciseData = DEFAULT_EXERCISES.find(e => e.id === currentExercise.exerciseId);
  const isLastExercise = currentExerciseIndex === workout.exercises.length - 1;

  const toggleSet = (setIndex) => {
    const key = `${currentExerciseIndex}-${setIndex}`;
    setCompletedSets(prev => {
      const newState = { ...prev, [key]: !prev[key] };
      // If completing a set, start rest timer
      if (newState[key] && !prev[key]) {
        setRestTimer(45); // 45s default rest
      }
      return newState;
    });
  };

  const handleFinish = () => {
    onFinish({
      name: workout.name,
      date: new Date().toISOString(),
      duration: elapsed,
      exercisesCompleted: Object.keys(completedSets).length
    });
  };

  return (
    <div className="fixed inset-0 bg-slate-950 z-50 flex flex-col">
      {/* Top Bar */}
      <div className="px-6 py-4 bg-slate-900 border-b border-slate-800 flex justify-between items-center">
        <button onClick={onCancel} className="p-2 -ml-2 text-slate-400 hover:text-white">
          <X className="w-6 h-6" />
        </button>
        <div className="font-mono text-xl font-bold text-blue-400 tracking-wider">
          {formatTime(elapsed)}
        </div>
        <button onClick={handleFinish} className="bg-green-600 hover:bg-green-500 px-4 py-1.5 rounded-full text-sm font-bold text-white transition-colors">
          Finish
        </button>
      </div>

      {/* Main Active Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Current Exercise Header */}
        <div className="text-center py-6">
          <h2 className="text-3xl font-bold text-white mb-2">{exerciseData.name}</h2>
          <p className="text-slate-400 uppercase tracking-widest text-xs font-bold">{exerciseData.category}</p>
        </div>

        {/* Sets List */}
        <div className="bg-slate-900 rounded-2xl overflow-hidden border border-slate-800">
          <div className="grid grid-cols-4 gap-4 p-4 border-b border-slate-800 bg-slate-800/50 text-xs font-bold text-slate-400 uppercase tracking-wider text-center">
            <div>Set</div>
            <div>Kg</div>
            <div>Reps</div>
            <div>Done</div>
          </div>
          {Array.from({ length: currentExercise.sets }).map((_, idx) => {
            const isDone = completedSets[`${currentExerciseIndex}-${idx}`];
            return (
              <div key={idx} className={`grid grid-cols-4 gap-4 p-4 border-b border-slate-800 last:border-0 items-center transition-colors ${isDone ? 'bg-green-500/5' : ''}`}>
                <div className="text-center font-bold text-slate-500">{idx + 1}</div>
                <div className="text-center text-lg font-bold text-white">
                    <span className="text-slate-500 text-sm font-normal mr-1">placeholder</span>
                    --
                </div>
                <div className="text-center text-lg font-bold text-white">
                    {currentExercise.target}
                </div>
                <div className="flex justify-center">
                  <button 
                    onClick={() => toggleSet(idx)}
                    className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${isDone ? 'bg-green-500 text-white shadow-lg shadow-green-900/50 scale-105' : 'bg-slate-800 text-slate-500 hover:bg-slate-700'}`}
                  >
                    <CheckCircle2 className="w-6 h-6" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Rest Timer Overlay (Mini) */}
        {restTimer > 0 && (
          <div className="bg-blue-600/10 border border-blue-600/30 rounded-xl p-4 flex items-center justify-between animate-pulse">
            <div className="flex items-center gap-3">
              <Timer className="w-5 h-5 text-blue-400" />
              <span className="text-blue-200 font-medium">Resting...</span>
            </div>
            <span className="font-mono text-xl font-bold text-blue-400">{formatTime(restTimer)}</span>
          </div>
        )}
      </div>

      {/* Navigation Controls */}
      <div className="p-4 bg-slate-900 border-t border-slate-800 flex gap-3">
        <Button 
          variant="secondary" 
          className="flex-1" 
          disabled={currentExerciseIndex === 0}
          onClick={() => setCurrentExerciseIndex(i => i - 1)}
        >
          Prev
        </Button>
        <Button 
          className="flex-[2]" 
          onClick={() => {
             if (isLastExercise) handleFinish();
             else setCurrentExerciseIndex(i => i + 1);
          }}
        >
          {isLastExercise ? 'Finish Workout' : 'Next Exercise'}
        </Button>
      </div>
    </div>
  );
}

function WorkoutBuilder({ onSave, onCancel }) {
  const [name, setName] = useState('');
  const [selectedExercises, setSelectedExercises] = useState([]);

  const addExercise = (ex) => {
    setSelectedExercises([...selectedExercises, { exerciseId: ex.id, sets: 3, target: 10 }]);
  };

  const handleSave = () => {
    if (!name || selectedExercises.length === 0) return;
    onSave({
      id: Date.now().toString(),
      name,
      exercises: selectedExercises
    });
  };

  return (
    <div className="p-4 space-y-6">
      <div className="flex items-center gap-2 mb-6">
        <button onClick={onCancel} className="p-2 -ml-2 hover:bg-slate-800 rounded-lg">
          <ArrowLeft className="w-6 h-6 text-slate-400" />
        </button>
        <h2 className="text-xl font-bold text-white">Create Routine</h2>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Routine Name</label>
          <input 
            value={name}
            onChange={e => setName(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="e.g. Legs & Shoulders"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Exercises ({selectedExercises.length})</label>
          {selectedExercises.map((ex, idx) => {
              const exData = DEFAULT_EXERCISES.find(e => e.id === ex.exerciseId);
              return (
                  <div key={idx} className="bg-slate-900 p-3 rounded-lg mb-2 flex justify-between items-center border border-slate-800">
                      <span className="text-slate-300">{exData.name}</span>
                      <span className="text-xs text-slate-500">{ex.sets} sets x {ex.target}</span>
                  </div>
              )
          })}
          
          <div className="mt-4">
             <p className="text-sm text-slate-500 mb-2">Add an exercise:</p>
             <div className="grid grid-cols-2 gap-2">
                 {DEFAULT_EXERCISES.slice(0, 6).map(ex => (
                     <button 
                        key={ex.id}
                        onClick={() => addExercise(ex)}
                        className="text-left text-xs bg-slate-800 hover:bg-slate-700 p-2 rounded border border-slate-700 text-slate-300 transition-colors"
                     >
                         + {ex.name}
                     </button>
                 ))}
             </div>
          </div>
        </div>
      </div>

      <div className="pt-8">
        <Button onClick={handleSave} className="w-full" disabled={!name || selectedExercises.length === 0}>
          <Save className="w-4 h-4" /> Save Routine
        </Button>
      </div>
    </div>
  );
}

function HistoryLog({ history }) {
  return (
    <div className="p-4 space-y-4">
      <h2 className="text-2xl font-bold text-white mb-6">Workout History</h2>
      {history.length === 0 ? (
        <div className="text-center text-slate-500 mt-10">
            <Clock className="w-12 h-12 mx-auto mb-3 opacity-20" />
            <p>Go complete a workout!</p>
        </div>
      ) : (
        history.map((log, idx) => (
          <div key={idx} className="relative pl-6 pb-6 border-l-2 border-slate-800 last:pb-0">
            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-600 ring-4 ring-slate-950" />
            <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-bold text-slate-200">{log.name}</h4>
                <span className="text-xs font-mono text-slate-500">{new Date(log.date).toLocaleDateString()}</span>
              </div>
              <div className="flex gap-4 text-sm text-slate-400">
                <span>⏱ {formatTime(log.duration)}</span>
                <span>💪 {log.exercisesCompleted} Exercises</span>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
