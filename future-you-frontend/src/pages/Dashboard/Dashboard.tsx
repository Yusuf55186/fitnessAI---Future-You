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
type Props = {
    username:string;
    language:language;
}

export const Dashboard = ({language}:Props) => {
    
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
    
    if (error) return <div>Error: {error}</div>;
    if (loading) return <div>Loading...</div>;

    const StartWorkouthandler = () => {
        navigate("/workout-sessions");
    } 
    const evolution = {
  Rookie: { image: '/characters/rookie.png', next: 'Regular', goal: 10 },
  Regular: { image: '/characters/Geïsoleerde atletische stripfiguur in sportkleding.png', next: 'Veteran', goal: 20 },
  Veteran: { image: '/characters/veteran.png', next: null, goal: 40 },
}[characterStage];



   return (
    <div className="dashboard-v2">

        <section className="dashboard-hero">

            <div className="dashboard-character">
                <img
                    src={evolution.image}
                    alt=""
                />
                
                
            </div>

            <div className="dashboard-messagebox">

                <div className="dashboard-dialogue">
                    
                   <div className="dashboard-dialogue-speaker">
    <img
        src="/characters/future-you-portrait.png"
        alt=""
    />

    <h2>Future You</h2>
</div>

<p className="dashboard-dialogue-bubble">
    {translations[language].humor}
</p>

                    <span>{translations[language].workout}</span>
                    <span>45 min</span>

                    <button
                        type="button"
                        onClick={StartWorkouthandler}
                    >
                        Start training
                    </button>
                </div>

                <div className="dashboard-evolution">
                    <h2>{characterStage}</h2>

                    {evolution.next ? (
                        <>
                            <p>
                                {finishedWorkoutCount}/{evolution.goal}
                                {" "}workouts
                            </p>

                            <progress
                            className="evolution-progress"
                                aria-label={`Voortgang naar ${evolution.next}`}
                                value={finishedWorkoutCount}
                                max={evolution.goal}
                            />
                            <div className="evolution-progress"
                            
                            >
                                {Array.from({length:evolution.goal}).map((_,index) =>(
    
        
            <span 
            key={index}
            className="evolution-progress-step"
            data-completed={index < finishedWorkoutCount}
            style={{
    "--step-index": index
} as React.CSSProperties}
          />
                                ))}
                                
       
    

    
</div>

                            <p>
                                Volgende rank: {evolution.next}
                            </p>
                        </>
                    ) : (
                        <p>
                            {finishedWorkoutCount} workouts afgerond
                            · Hoogste stage bereikt
                        </p>
                    )}
                </div>

            </div>

        </section>

        <section className="dashboard-performance">
            {stats.map(stat => (
                <div
                    className="dashboard-stat"
                    key={stat.label}
                >
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                </div>
            ))}
        </section>

    </div>
);
}