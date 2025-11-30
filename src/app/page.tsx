"use client"

import { useState, useEffect } from "react"
import { QuizStep } from "./components/QuizStep"
import { Dashboard } from "./components/Dashboard"
import { WorkoutPlayer } from "./components/WorkoutPlayer"
import { DietPlan } from "./components/DietPlan"
import { SubscriptionModal } from "./components/SubscriptionModal"
import { Dumbbell } from "lucide-react"

export type UserData = {
  name: string
  age: number
  weight: number
  height: number
  gender: "male" | "female"
  goal: "lose_weight" | "gain_muscle" | "stay_fit"
  level: "beginner" | "intermediate" | "advanced"
  daysPerWeek: number
  equipment: string[]
}

export type Subscription = {
  type: "trial" | "monthly" | "yearly" | null
  expiresAt: string | null
  workoutsRemaining: number
}

export default function Home() {
  const [step, setStep] = useState<"quiz" | "dashboard" | "workout" | "diet">("quiz")
  const [userData, setUserData] = useState<UserData | null>(null)
  const [subscription, setSubscription] = useState<Subscription>({
    type: null,
    expiresAt: null,
    workoutsRemaining: 0
  })
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false)
  const [selectedWorkout, setSelectedWorkout] = useState<any>(null)

  // Load data from localStorage
  useEffect(() => {
    const savedUserData = localStorage.getItem("fitHomeUserData")
    const savedSubscription = localStorage.getItem("fitHomeSubscription")
    
    if (savedUserData) {
      setUserData(JSON.parse(savedUserData))
      setStep("dashboard")
    }
    
    if (savedSubscription) {
      setSubscription(JSON.parse(savedSubscription))
    }
  }, [])

  const handleQuizComplete = (data: UserData) => {
    setUserData(data)
    localStorage.setItem("fitHomeUserData", JSON.stringify(data))
    
    // Start with trial subscription
    const trialSub: Subscription = {
      type: "trial",
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      workoutsRemaining: 3
    }
    setSubscription(trialSub)
    localStorage.setItem("fitHomeSubscription", JSON.stringify(trialSub))
    
    setStep("dashboard")
  }

  const handleStartWorkout = (workout: any) => {
    if (subscription.type === "trial" && subscription.workoutsRemaining <= 0) {
      setShowSubscriptionModal(true)
      return
    }
    
    setSelectedWorkout(workout)
    setStep("workout")
    
    // Decrease trial workouts
    if (subscription.type === "trial") {
      const updatedSub = {
        ...subscription,
        workoutsRemaining: subscription.workoutsRemaining - 1
      }
      setSubscription(updatedSub)
      localStorage.setItem("fitHomeSubscription", JSON.stringify(updatedSub))
    }
  }

  const handleWorkoutComplete = () => {
    setStep("dashboard")
    setSelectedWorkout(null)
  }

  const handleSubscribe = (type: "monthly" | "yearly") => {
    const newSub: Subscription = {
      type,
      expiresAt: new Date(
        Date.now() + (type === "monthly" ? 30 : 365) * 24 * 60 * 60 * 1000
      ).toISOString(),
      workoutsRemaining: 999
    }
    setSubscription(newSub)
    localStorage.setItem("fitHomeSubscription", JSON.stringify(newSub))
    setShowSubscriptionModal(false)
  }

  const handleViewDiet = () => {
    setStep("diet")
  }

  const handleBackToDashboard = () => {
    setStep("dashboard")
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="border-b border-white/10 bg-black/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Dumbbell className="w-8 h-8" />
            <h1 className="text-2xl font-bold">FitHome</h1>
          </div>
          
          {userData && step !== "quiz" && (
            <div className="flex items-center gap-4">
              <div className="text-sm text-white/60">
                Olá, <span className="text-white font-medium">{userData.name}</span>
              </div>
              {subscription.type === "trial" && (
                <div className="px-3 py-1 bg-orange-500/20 border border-orange-500/30 rounded-full text-xs">
                  Teste: {subscription.workoutsRemaining} treinos restantes
                </div>
              )}
              {subscription.type === "monthly" && (
                <div className="px-3 py-1 bg-blue-500/20 border border-blue-500/30 rounded-full text-xs">
                  Plano Mensal
                </div>
              )}
              {subscription.type === "yearly" && (
                <div className="px-3 py-1 bg-purple-500/20 border border-purple-500/30 rounded-full text-xs">
                  Plano Anual
                </div>
              )}
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main>
        {step === "quiz" && <QuizStep onComplete={handleQuizComplete} />}
        
        {step === "dashboard" && userData && (
          <Dashboard
            userData={userData}
            subscription={subscription}
            onStartWorkout={handleStartWorkout}
            onViewDiet={handleViewDiet}
            onUpgrade={() => setShowSubscriptionModal(true)}
          />
        )}
        
        {step === "workout" && selectedWorkout && (
          <WorkoutPlayer
            workout={selectedWorkout}
            onComplete={handleWorkoutComplete}
            onBack={handleBackToDashboard}
          />
        )}
        
        {step === "diet" && userData && (
          <DietPlan
            userData={userData}
            onBack={handleBackToDashboard}
          />
        )}
      </main>

      {/* Subscription Modal */}
      {showSubscriptionModal && (
        <SubscriptionModal
          onClose={() => setShowSubscriptionModal(false)}
          onSubscribe={handleSubscribe}
        />
      )}
    </div>
  )
}
