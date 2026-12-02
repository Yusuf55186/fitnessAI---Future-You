import { StatCard } from "../../features/components/dashboard/StatCard";
import { WorkoutCard } from "../../features/components/workouts/Workout";
import { translations } from "../../il8n/translations";
import type { language } from "../../types/language";
import { useState } from "react";
import { useEffect } from "react";
import { getWorkoutSessions} from "../../api/services";
// import { type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { getPersonalRecords } from "../../api/services";
import { type PersonalRecord } from "../../types/workout/workout";
import { type WorkoutSession } from "../../types/workout/workout";
import { Card } from "../../components/ui/Card/Card";
type Props = {
    username:string;
    language:language;
}

export const Dashboard = ({username,language}:Props) => {
    
    const [workoutSessions, setWorkoutSessions] = useState<WorkoutSession[]>([]);
const [pr, setPr] = useState<PersonalRecord[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const navigate = useNavigate();
    const benchPr = pr.find((record) => {
            return record.workout_exercise.exercise_id === 2;
    });
    const startWeek = new Date();
    const day = startWeek.getDay() ;
    const daysSinceMonday = day === 0 ? 6 : day -1;
    startWeek.setDate(startWeek.getDate() - daysSinceMonday);
    startWeek.setHours(0,0,0,0);
    const endWeek = new Date(startWeek);
    endWeek.setDate(endWeek.getDate() + 7);
    const weeklySessions = workoutSessions.filter((session,) => {
         if (session.date === null) return false;
         const sessionDate = new Date(session.date);
         return sessionDate >= startWeek && sessionDate < endWeek ;
    });
    
    const finishedSessions = workoutSessions.filter((session) => {
        return (session.finished_at !== null)
    });
    const finishedWorkoutCount = finishedSessions.length;
    const getCharacterStage = () => {
    if (finishedWorkoutCount >= 10){
        return "Veteran"
    }
    else if (finishedWorkoutCount >= 3){
        return "Regular"
    }
    else {
        return "Rookie"
    }
}
const characterStage =  getCharacterStage();
    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const data = await getWorkoutSessions();
        setWorkoutSessions(data);
            }
            catch (err: unknown) {
                setError(err instanceof Error ? err.message : "An unexpected error occurred");
            }
            finally {
                setLoading(false);
            }
        }
        const fetchPR = async  () => {
            try {
                const data = await getPersonalRecords();
                setPr(data.data);
            }
             catch (err: unknown) {
                setError(err instanceof Error ? err.message : "An unexpected error occurred");
            }
        }
        fetchData();
        fetchPR();
    },[]);
const stats = [
        {
            label:translations[language].workoutexercise
            ,value:workoutSessions.length
        },
        {
            label:translations[language].week,
            value:weeklySessions.length
        },
        {
            label:"Bench PR",
            value:benchPr?.weight ?? 0
        }
    ]
    console.log('startweek',startWeek)
    console.log('endweek',endWeek)
    console.log('Weekly stats',weeklySessions);
    if (error) return <div>Error: {error}</div>;
    if (loading) return <div>Loading...</div>;

    const StartWorkouthandler = () => {
        navigate("/workout-sessions");
    } 
    const evolution = {
  Rookie: { image: '/characters/rookie.png', next: 'Regular', goal: 3 },
  Regular: { image: '/characters/regular.png', next: 'Veteran', goal: 10 },
  Veteran: { image: '/characters/veteran.png', next: null, goal: 10 },
}[characterStage];

const workoutsRemaining = Math.max(evolution.goal - finishedWorkoutCount, 0);
    return (
        <div>
            <section className="flex flex-col gap-fy-2">
                <p className="text-fy-xs font-fy-semibold tracking-wider text-fy-accent">{translations[language].morninglabel}</p>
                <h1 className="text-fy-xl text-fy-text font-fy-bold">{translations[language].greeting} {username}</h1>
                <p className="text-fy-md text-fy-text-secondary">{
                translations[language].subtitle}</p>
                <p className="text-fy-md text-fy-accent font-fy-bold">
                {translations[language].humor}</p>
                </section>
                <section className="mt-fy-7">
        <h2 className="text-fy-xl font-fy-semibold text-fy-text">
            
            {translations[language].workout}
        </h2>
        <WorkoutCard
        language={language}
            onStart={StartWorkouthandler}
            sessionName={translations[language].workoutday}
            exerciseCount={workoutSessions.length}
            durationTime={45}
            
        />
    </section>
    
    <section className="space-y-4">
  <Card className="flex items-center gap-4">
    <img
      src={evolution.image}
      alt=""
      className="h-24 w-20 shrink-0 object-contain sm:h-32 sm:w-28"
    />

    <div className="min-w-0 flex-1">
      <p className="text-sm text-fy-text-secondary">Character Evolution</p>
      <h2 className="text-2xl font-bold text-fy-accent">{characterStage}</h2>

      {evolution.next ? (
        <>
          <p>{finishedWorkoutCount} van {evolution.goal} workouts afgerond</p>
          <progress
            aria-label={`Voortgang naar ${evolution.next}`}
            value={finishedWorkoutCount}
            max={evolution.goal}
            className="mt-2 w-full accent-fy-accent"
          />
          <p className="text-sm text-fy-text-secondary">
            Nog {workoutsRemaining} {workoutsRemaining === 1 ? 'workout' : 'workouts'} tot{' '}
            <strong>{evolution.next}</strong>
          </p>
        </>
      ) : (
        <p>{finishedWorkoutCount} workouts afgerond · Hoogste stage bereikt</p>
      )}
    </div>
  </Card>

  <div className="dashboard-stats">
    {stats.map((stat) => (
      <StatCard key={stat.label} label={stat.label} value={stat.value} />
    ))}
  </div>
</section>  
 </div>
        
    )
}
