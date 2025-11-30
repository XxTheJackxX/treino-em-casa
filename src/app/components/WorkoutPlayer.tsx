"use client"

import { useState, useEffect } from "react"
import { ArrowLeft, Play, Pause, SkipForward, CheckCircle2 } from "lucide-react"

type WorkoutPlayerProps = {
  workout: any
  onComplete: () => void
  onBack: () => void
}

export function WorkoutPlayer({ workout, onComplete, onBack }: WorkoutPlayerProps) {
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [timeRemaining, setTimeRemaining] = useState(45) // 45 seconds per exercise
  const [isResting, setIsResting] = useState(false)
  const [restTime, setRestTime] = useState(30) // 30 seconds rest

  const currentExercise = workout.exercises[currentExerciseIndex]
  const progress = ((currentExerciseIndex + 1) / workout.exercises.length) * 100

  useEffect(() => {
    let interval: NodeJS.Timeout

    if (isPlaying) {
      interval = setInterval(() => {
        if (isResting) {
          setRestTime((prev) => {
            if (prev <= 1) {
              setIsResting(false)
              setTimeRemaining(45)
              return 30
            }
            return prev - 1
          })
        } else {
          setTimeRemaining((prev) => {
            if (prev <= 1) {
              if (currentExerciseIndex < workout.exercises.length - 1) {
                setIsResting(true)
                return 45
              } else {
                setIsPlaying(false)
                return 0
              }
            }
            return prev - 1
          })
        }
      }, 1000)
    }

    return () => clearInterval(interval)
  }, [isPlaying, isResting, currentExerciseIndex, workout.exercises.length])

  const handleNext = () => {
    if (currentExerciseIndex < workout.exercises.length - 1) {
      setCurrentExerciseIndex(currentExerciseIndex + 1)
      setTimeRemaining(45)
      setRestTime(30)
      setIsResting(false)
      setIsPlaying(false)
    } else {
      onComplete()
    }
  }

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  const getMusclePosition = (muscle: string) => {
    const positions: Record<string, { top: string; left: string }> = {
      chest: { top: "25%", left: "50%" },
      shoulders: { top: "20%", left: "50%" },
      biceps: { top: "30%", left: "35%" },
      triceps: { top: "30%", left: "65%" },
      abs: { top: "40%", left: "50%" },
      core: { top: "40%", left: "50%" },
      legs: { top: "60%", left: "50%" },
      glutes: { top: "50%", left: "50%" },
      calves: { top: "75%", left: "50%" },
      full_body: { top: "50%", left: "50%" }
    }
    return positions[muscle] || { top: "50%", left: "50%" }
  }

  return (
    <div className="min-h-[calc(100vh-73px)] bg-black">
      {/* Header */}
      <div className="border-b border-white/10 bg-black/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-white/60 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Voltar
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-white/5 h-2">
        <div
          className="bg-gradient-to-r from-green-500 to-emerald-500 h-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Video/Animation Section */}
          <div>
            <div className="bg-black border-2 border-white/20 rounded-2xl aspect-video mb-4 relative overflow-hidden">
              {/* Simulated body with highlighted muscles */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-48 h-96">
                  {/* Body outline */}
                  <svg viewBox="0 0 200 400" className="w-full h-full">
                    {/* Head */}
                    <circle cx="100" cy="40" r="30" fill="white" opacity="0.3" />
                    
                    {/* Torso */}
                    <rect x="70" y="70" width="60" height="100" rx="10" fill="white" opacity="0.3" />
                    
                    {/* Arms */}
                    <rect x="30" y="80" width="35" height="80" rx="10" fill="white" opacity="0.3" />
                    <rect x="135" y="80" width="35" height="80" rx="10" fill="white" opacity="0.3" />
                    
                    {/* Legs */}
                    <rect x="75" y="175" width="20" height="120" rx="10" fill="white" opacity="0.3" />
                    <rect x="105" y="175" width="20" height="120" rx="10" fill="white" opacity="0.3" />
                  </svg>

                  {/* Highlighted muscles */}
                  {currentExercise.muscles.map((muscle: string, idx: number) => {
                    const pos = getMusclePosition(muscle)
                    return (
                      <div
                        key={idx}
                        className="absolute w-16 h-16 rounded-full bg-red-500 animate-pulse"
                        style={{
                          top: pos.top,
                          left: pos.left,
                          transform: "translate(-50%, -50%)",
                          opacity: 0.6,
                          filter: "blur(20px)"
                        }}
                      />
                    )
                  })}
                </div>
              </div>

              {/* Exercise name overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6">
                <h3 className="text-2xl font-bold">{currentExercise.name}</h3>
                <p className="text-white/60">{currentExercise.reps}</p>
              </div>
            </div>

            {/* Timer */}
            <div className="bg-white/5 border border-white/10 rounded-xl p-6 text-center">
              {isResting ? (
                <>
                  <div className="text-white/60 text-sm mb-2">Descanso</div>
                  <div className="text-6xl font-bold mb-2">{restTime}s</div>
                  <div className="text-white/60 text-sm">Prepare-se para o próximo exercício</div>
                </>
              ) : (
                <>
                  <div className="text-white/60 text-sm mb-2">Tempo de Exercício</div>
                  <div className="text-6xl font-bold mb-2">{timeRemaining}s</div>
                  <div className="text-white/60 text-sm">Continue se movendo!</div>
                </>
              )}
            </div>
          </div>

          {/* Exercise Details */}
          <div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-6 mb-4">
              <h2 className="text-2xl font-bold mb-4">{workout.name}</h2>
              
              <div className="flex items-center gap-4 mb-6 text-sm text-white/60">
                <span>Exercício {currentExerciseIndex + 1} de {workout.exercises.length}</span>
                <span>•</span>
                <span>{workout.duration}</span>
              </div>

              {/* Muscles worked */}
              <div className="mb-6">
                <h3 className="font-medium mb-2">Músculos Trabalhados</h3>
                <div className="flex flex-wrap gap-2">
                  {currentExercise.muscles.map((muscle: string, idx: number) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-red-500/20 border border-red-500/30 rounded-full text-sm capitalize"
                    >
                      {muscle === "chest" ? "Peito" : 
                       muscle === "shoulders" ? "Ombros" :
                       muscle === "biceps" ? "Bíceps" :
                       muscle === "triceps" ? "Tríceps" :
                       muscle === "abs" ? "Abdômen" :
                       muscle === "core" ? "Core" :
                       muscle === "legs" ? "Pernas" :
                       muscle === "glutes" ? "Glúteos" :
                       muscle === "calves" ? "Panturrilhas" :
                       "Corpo Todo"}
                    </span>
                  ))}
                </div>
              </div>

              {/* Instructions */}
              <div className="mb-6">
                <h3 className="font-medium mb-2">Instruções</h3>
                <ul className="space-y-2 text-sm text-white/60">
                  <li>• Mantenha a forma correta durante todo o exercício</li>
                  <li>• Respire de forma controlada</li>
                  <li>• Não force além do seu limite</li>
                  <li>• Faça pausas se necessário</li>
                </ul>
              </div>

              {/* Controls */}
              <div className="flex gap-3">
                <button
                  onClick={handlePlayPause}
                  className="flex-1 px-6 py-4 bg-white text-black rounded-lg font-medium hover:bg-white/90 transition-colors flex items-center justify-center gap-2"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-5 h-5" />
                      Pausar
                    </>
                  ) : (
                    <>
                      <Play className="w-5 h-5" />
                      {timeRemaining === 45 ? "Iniciar" : "Continuar"}
                    </>
                  )}
                </button>
                
                <button
                  onClick={handleNext}
                  className="px-6 py-4 bg-white/10 border border-white/20 rounded-lg hover:bg-white/20 transition-colors flex items-center justify-center gap-2"
                >
                  {currentExerciseIndex === workout.exercises.length - 1 ? (
                    <>
                      <CheckCircle2 className="w-5 h-5" />
                      Finalizar
                    </>
                  ) : (
                    <>
                      <SkipForward className="w-5 h-5" />
                      Próximo
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Exercise List */}
            <div className="bg-white/5 border border-white/10 rounded-xl p-6">
              <h3 className="font-medium mb-4">Lista de Exercícios</h3>
              <div className="space-y-2">
                {workout.exercises.map((exercise: any, idx: number) => (
                  <div
                    key={idx}
                    className={`p-3 rounded-lg transition-colors ${
                      idx === currentExerciseIndex
                        ? "bg-white/10 border border-white/20"
                        : idx < currentExerciseIndex
                        ? "bg-green-500/10 border border-green-500/20"
                        : "bg-white/5 border border-white/5"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{exercise.name}</span>
                      <span className="text-sm text-white/60">{exercise.reps}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
