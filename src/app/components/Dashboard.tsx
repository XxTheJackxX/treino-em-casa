"use client"

import { Play, Utensils, TrendingUp, Zap, Crown } from "lucide-react"
import { UserData, Subscription } from "../page"

type DashboardProps = {
  userData: UserData
  subscription: Subscription
  onStartWorkout: (workout: any) => void
  onViewDiet: () => void
  onUpgrade: () => void
}

export function Dashboard({ userData, subscription, onStartWorkout, onViewDiet, onUpgrade }: DashboardProps) {
  const workouts = [
    {
      id: 1,
      name: "Treino Full Body",
      duration: "30 min",
      difficulty: userData.level,
      calories: 250,
      exercises: [
        { name: "Flexões", reps: "3x12", muscles: ["chest", "triceps", "shoulders"] },
        { name: "Agachamento", reps: "3x15", muscles: ["legs", "glutes"] },
        { name: "Prancha", reps: "3x30s", muscles: ["abs", "core"] },
        { name: "Burpees", reps: "3x10", muscles: ["full_body"] }
      ]
    },
    {
      id: 2,
      name: "Treino de Pernas",
      duration: "25 min",
      difficulty: userData.level,
      calories: 300,
      exercises: [
        { name: "Agachamento Sumô", reps: "4x12", muscles: ["legs", "glutes"] },
        { name: "Avanço", reps: "3x10", muscles: ["legs", "glutes"] },
        { name: "Elevação de Panturrilha", reps: "3x15", muscles: ["calves"] },
        { name: "Ponte de Glúteo", reps: "3x12", muscles: ["glutes"] }
      ]
    },
    {
      id: 3,
      name: "Treino de Peito e Braços",
      duration: "35 min",
      difficulty: userData.level,
      calories: 280,
      exercises: [
        { name: "Flexão Diamante", reps: "3x10", muscles: ["chest", "triceps"] },
        { name: "Flexão Inclinada", reps: "3x12", muscles: ["chest", "shoulders"] },
        { name: "Tríceps no Banco", reps: "3x12", muscles: ["triceps"] },
        { name: "Rosca Martelo", reps: "3x12", muscles: ["biceps"] }
      ]
    }
  ]

  const bmi = (userData.weight / ((userData.height / 100) ** 2)).toFixed(1)

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      {/* Welcome Section */}
      <div className="mb-8">
        <h2 className="text-3xl sm:text-4xl font-bold mb-2">Bem-vindo, {userData.name}!</h2>
        <p className="text-white/60">Pronto para treinar hoje?</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 border border-blue-500/30 rounded-xl p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-white/60 text-sm">IMC</span>
            <TrendingUp className="w-5 h-5 text-blue-400" />
          </div>
          <div className="text-3xl font-bold">{bmi}</div>
          <div className="text-xs text-white/60 mt-1">
            {parseFloat(bmi) < 18.5 ? "Abaixo do peso" : parseFloat(bmi) < 25 ? "Peso normal" : parseFloat(bmi) < 30 ? "Sobrepeso" : "Obesidade"}
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-500/20 to-purple-600/20 border border-purple-500/30 rounded-xl p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-white/60 text-sm">Objetivo</span>
            <Zap className="w-5 h-5 text-purple-400" />
          </div>
          <div className="text-xl font-bold">
            {userData.goal === "lose_weight" ? "Perder Peso" : userData.goal === "gain_muscle" ? "Ganhar Massa" : "Manter Forma"}
          </div>
          <div className="text-xs text-white/60 mt-1">
            {userData.daysPerWeek} dias por semana
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-500/20 to-green-600/20 border border-green-500/30 rounded-xl p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-white/60 text-sm">Nível</span>
            <Crown className="w-5 h-5 text-green-400" />
          </div>
          <div className="text-xl font-bold capitalize">{userData.level === "beginner" ? "Iniciante" : userData.level === "intermediate" ? "Intermediário" : "Avançado"}</div>
          <div className="text-xs text-white/60 mt-1">
            {userData.equipment.length} equipamentos
          </div>
        </div>
      </div>

      {/* Trial Banner */}
      {subscription.type === "trial" && (
        <div className="bg-gradient-to-r from-orange-500/20 to-red-500/20 border border-orange-500/30 rounded-xl p-6 mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold mb-1">Período de Teste</h3>
              <p className="text-white/60 text-sm">
                Você tem {subscription.workoutsRemaining} treinos restantes. Assine para acesso ilimitado!
              </p>
            </div>
            <button
              onClick={onUpgrade}
              className="px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg font-medium hover:from-orange-600 hover:to-red-600 transition-all whitespace-nowrap"
            >
              Ver Planos
            </button>
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        <button
          onClick={onViewDiet}
          className="bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all text-left group"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-500/20 to-emerald-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Utensils className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <h3 className="font-bold mb-1">Plano de Dieta</h3>
              <p className="text-sm text-white/60">Veja suas recomendações alimentares</p>
            </div>
          </div>
        </button>

        <button
          onClick={onUpgrade}
          className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-xl p-6 hover:from-purple-500/30 hover:to-pink-500/30 transition-all text-left group"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Crown className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <h3 className="font-bold mb-1">Upgrade Premium</h3>
              <p className="text-sm text-white/60">Acesso ilimitado a todos os treinos</p>
            </div>
          </div>
        </button>
      </div>

      {/* Workouts */}
      <div>
        <h3 className="text-2xl font-bold mb-4">Seus Treinos</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {workouts.map((workout) => (
            <div
              key={workout.id}
              className="bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all group"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className="font-bold text-lg mb-1">{workout.name}</h4>
                  <div className="flex items-center gap-3 text-sm text-white/60">
                    <span>{workout.duration}</span>
                    <span>•</span>
                    <span>{workout.calories} cal</span>
                  </div>
                </div>
                <div className="px-2 py-1 bg-white/10 rounded text-xs capitalize">
                  {workout.difficulty === "beginner" ? "Iniciante" : workout.difficulty === "intermediate" ? "Intermediário" : "Avançado"}
                </div>
              </div>

              <div className="space-y-2 mb-4">
                {workout.exercises.slice(0, 3).map((exercise, idx) => (
                  <div key={idx} className="text-sm text-white/60">
                    • {exercise.name} - {exercise.reps}
                  </div>
                ))}
                {workout.exercises.length > 3 && (
                  <div className="text-sm text-white/40">
                    +{workout.exercises.length - 3} exercícios
                  </div>
                )}
              </div>

              <button
                onClick={() => onStartWorkout(workout)}
                className="w-full px-4 py-3 bg-white text-black rounded-lg font-medium hover:bg-white/90 transition-colors flex items-center justify-center gap-2 group-hover:scale-105 transition-transform"
              >
                <Play className="w-5 h-5" />
                Iniciar Treino
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
