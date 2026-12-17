import { useState, useEffect } from "react";
import { Button } from "../components/ui/Button/Button"
import { createWorkoutSession, finishWorkout, getExercises, getWorkoutSession, getWorkoutTemplates } from "../api/services";
import { Card } from "../components/ui/Card/Card";
import { ExerciseCard } from "../Exercise/ExerciseCard";
import { useNavigate, useParams } from "react-router-dom";
import type { WorkoutSession, WorkoutTemplate } from "../types/workout/workout";
import { translations } from "../il8n/translations";
import type { language } from "../types/language";
import { WorkoutTimer } from "../components/WorkoutTimer/WorkoutTimer";
import { FinishWorkoutModal } from "../components/ui/FinishWorkoutModal/FinishWorkoutModal";
import { TrainingMode } from "./TraningMode";

type Props = {
    language:language
}
type Exercise = { id: number; name: string };
export const WorkoutSessionPage = ({language}:Props) => {
    const [isAddExerciseOpen,setisAddExercise] = useState<boolean>(false); 
    const [Exercise,setExercise] = useState<Exercise[]>([]);
    const [session,setSession] = useState<WorkoutSession | null>(null);
    const [selectedExercises,setselectedExercises] = useState<Exercise[]>([]);
    const [loading,setloading] = useState<boolean>(true);
    const [error,setError] = useState<string | null> (null);
    const [sessionId,setSessionId] = useState<number | null> (null);
    const [templates, setTemplates] = useState<WorkoutTemplate[]>([]);
    const [selectedTemplateId, setSelectedTemplateId] = useState<number | null>(null);
    const [templatesLoading, setTemplatesLoading] = useState(true);
    const [startingSession, setStartingSession] = useState(false);
    const [isFinishModalOpen,setIsFinishModalOpen] = useState<boolean>(false);
    
    const alreadySelected = (id: number) => selectedExercises.some((selectedExercise) => selectedExercise.id === id);
    const { id } = useParams();
    const navigate = useNavigate();
    useEffect(() => {
        const fetchData = async () => {
            try {
                setloading(true);
            const data = await getExercises();
            setExercise(data);
            }
            catch (err:unknown) {
                
                setError(err instanceof Error ? err.message : "Failed getting Exerciese")
            }
            finally {
                setloading(false)
            }
           
        }
        if (isAddExerciseOpen) {
            fetchData();
        }
    }, [isAddExerciseOpen]);
    const trainingModeMetadata = [
    {
        name: "Push",
        image: "/characters/training/push.png",
        description: "Borst | Schouders | Triceps",
        isWide: false
    },
    {
        name:"Pull",
        image: "/characters/training/pull.png",
        description: "Back | Biceps",
        isWide: false
    },
{
    name:"Legs",
        image: "/characters/training/legs.png",
        description: "Quadriceps | Hamstrings | Calves",
        isWide: false
},
{
    name:"Upper",
        image: "/characters/training/upper.png",
        description: "Chest | Back | Triceps | Biceps | Shoulders",
        isWide: false
},
{
    name:"Lower",
        image: "/characters/training/lower.png",
        description: "Quadriceps | Hamstrings | Calves | Abs",
        isWide: false
},
{
    name:"Batman Split",
        image: "/characters/training/batman-split.png",
        description: "Gotham will be safe again!",
        isWide: false
},
{
    name:"Full Body",
        image: "/characters/training/full-body.png",
        description: "Chest | Back | Triceps | Biceps | Shoulders | Quadriceps | Hamstrings | Claves | Abs | Core",
        isWide: false
}

    // Overige trainingsmodi
];
useEffect(() => {
    if (!id) {
        const fetchTemplates = async () => {
            try {
                setTemplatesLoading(true);
                setError(null);
                setTemplates(await getWorkoutTemplates());
            } catch (err: unknown) {
                setError(err instanceof Error ? err.message : "Failed to load workout templates");
            } finally {
                setTemplatesLoading(false);
            }
        };
        void fetchTemplates();
        return;
    }
    const fetchActiveSession = async () => {
        try {
            setloading(true);
            setError(null);
        const data = await getWorkoutSession(id);
        setSession(data);
        setSessionId(data.id);
        }
        catch (err:unknown) {
            setError(err instanceof Error ? err.message : "Failed to fetch active session");
        }
        finally {
            setloading(false);
        }

    }
    fetchActiveSession();
},[id])

    const handleStartSession = async () => {
        if (selectedTemplateId === null) return;
        try {
            setStartingSession(true);
            setError(null);
            const createdSession = await createWorkoutSession(selectedTemplateId);
            navigate(`/workout-sessions/${createdSession.id}`);
        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : "Failed to start workout session");
        } finally {
            setStartingSession(false);
        }
    };
    const handleEndSession = async () => {
        try {
            const finishSession = await finishWorkout(sessionId);
            setIsFinishModalOpen(false);
            setSession(finishSession);
        } catch (e: unknown) {
            setError(e instanceof Error ? e.message : "Couldnt Finish Workout");
        }
    };
    if (!id) {
        return (
            <>
            <section className="workout-page workout-template-page">
                <section>
                    <h1 className="text-fy-xl text-fy-accent font-fy-bold">{translations[language].workoutday}</h1>
                    <p className="text-fy-text-secondary">{translations[language].template}</p>
                </section>
                {templatesLoading ? <p>Loading workout templates…</p> : templates.length === 0 ? (
                    <Card><p>No workout templates available yet.</p></Card>
                ) : (
                    <div className="flex flex-col gap-fy-3" role="radiogroup" aria-label="Workout templates">
                        {templates.map((template) => {
                            const metadata = trainingModeMetadata.find((mode) =>(
                                mode.name === template.name
                            ))
                            return(
                            <TrainingMode
                            key={template.id}
                            title={template.name}
                            isSelected={selectedTemplateId === template.id}
                            onSelect={() => setSelectedTemplateId(template.id)}
                            isWide={metadata?.isWide}
                            image={metadata?.image}
                            description={metadata?.description}

                            > 
                            </TrainingMode>
                        
                        )
                        })}
                    </div>
                )}
                {selectedTemplateId !== null && (
                    <Button variant="primary" onClick={handleStartSession} disabled={startingSession}>
                        {startingSession ? "Starting…" : "Start workout"}
                    </Button>
                )}
                {error && <p className="text-fy-danger" role="alert">{error}</p>}
            </section>
            </>
        );
    }

    return (
        <>
        {session?.created_at && <WorkoutTimer isFinished={(session.finished_at)} created_at={session.created_at}  />}
        <div className="workout-page">
            <section className="flex flex-col justify-center gap-fy-4">
                <p className="text-fy-text-secondary font-fy-semibold">Workout in progress</p>
            </section>
            <section>
                {isAddExerciseOpen ? (
                    <>
                    <Card>
                        <div className="workout-exercise-row">
                        <p className="text-fy-text uppercase text-fy-md font-fy-semibold">Exercise Selector</p>
                        <Button variant="ghost" onClick={() => setisAddExercise(false)}>
                            Cancel
                        </Button>
                        </div>
                        {loading ? (
                            <p>Loading Exercises</p>
                        ) : (
                            <>
                                <div className="max-h-[500px] overflow-y-auto ">
                                   {Exercise.map((exer) => (
                                    <div className="workout-exercise-row px-fy-4 py-fy-2 border-b border-fy-border" key={exer.id}>
                                        <p>{exer.name}</p>
                                        <Button
                                            onClick={() => {  
                                                if (alreadySelected(exer.id)){
                                                    return;
                                                }
                                                 setselectedExercises([...selectedExercises, exer])}
                                            }
                                            
                                            
                                            variant="primary"
                                        >
                                            Add
                                        </Button>
                                    </div>
                                    
                                ))}
                                </div>
                            </>
                                    
                        )}
                        
                        
                      </Card> 
    
                      </> 
                  
                    
                    
                ) : (
                    <p className="text-fy-sm text-fy-text font-fy-bold">No custom Exercises yet</p>
                )}

                {selectedExercises.map((selectedexer) => (
                    <ExerciseCard existingSets={[]} sessionId={sessionId}  key={selectedexer.id} name={selectedexer.name} id={selectedexer.id}
                    
                    />
                ))}
                

                <p>Selected: {selectedExercises.length}</p>
                <Button onClick={() => setisAddExercise(true)} variant="primary">
                    + Add exercise
                </Button>
                <p className="text-fy-danger">{error}</p>
            
            
            </section>
            {session?.workout_exercises.map((workoutExercise) => {
                return (
                    <ExerciseCard key={workoutExercise.id} id={workoutExercise.exercise_id} sessionId={sessionId} existingSets={workoutExercise.workout_sets} name={workoutExercise.exercise.name}></ExerciseCard>
                )
            })}    
            
        </div>
        <Button variant="action"onClick={() => setIsFinishModalOpen(true)}>Stop Workout</Button>
        {isFinishModalOpen && (
    <FinishWorkoutModal
        onCancel={() => setIsFinishModalOpen(false)}
        onConfirm={handleEndSession}
    />
)}
        </> 
   )
   }
