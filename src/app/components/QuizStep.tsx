"use client"

import { useState } from "react"
import { ChevronRight, User, Target, Dumbbell, Calendar } from "lucide-react"
import { UserData } from "../page"

type QuizStepProps = {
  onComplete: (data: UserData) => void
}

export function QuizStep({ onComplete }: QuizStepProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState<Partial<UserData>>({
    equipment: []
  })

  const steps = [
    {
      title: "Informações Básicas",
      icon: User,
      fields: (
        <>
          <div>
            <label className="block text-sm font-medium mb-2">Nome</label>
            <input
              type="text"
              value={formData.name || ""}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-white/30 transition-colors"
              placeholder="Seu nome"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Idade</label>
              <input
                type="number"
                value={formData.age || ""}
                onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-white/30 transition-colors"
                placeholder="25"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Sexo</label>
              <select
                value={formData.gender || ""}
                onChange={(e) => setFormData({ ...formData, gender: e.target.value as "male" | "female" })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-white/30 transition-colors"
              >
                <option value="">Selecione</option>
                <option value="male">Masculino</option>
                <option value="female">Feminino</option>
              </select>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Peso (kg)</label>
              <input
                type="number"
                value={formData.weight || ""}
                onChange={(e) => setFormData({ ...formData, weight: parseFloat(e.target.value) })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-white/30 transition-colors"
                placeholder="70"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Altura (cm)</label>
              <input
                type="number"
                value={formData.height || ""}
                onChange={(e) => setFormData({ ...formData, height: parseFloat(e.target.value) })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-white/30 transition-colors"
                placeholder="175"
              />
            </div>
          </div>
        </>
      )
    },
    {
      title: "Seu Objetivo",
      icon: Target,
      fields: (
        <div className="space-y-3">
          {[
            { value: "lose_weight", label: "Perder Peso", desc: "Queimar gordura e definir o corpo" },
            { value: "gain_muscle", label: "Ganhar Massa", desc: "Aumentar músculos e força" },
            { value: "stay_fit", label: "Manter Forma", desc: "Manter saúde e condicionamento" }
          ].map((goal) => (
            <button
              key={goal.value}
              onClick={() => setFormData({ ...formData, goal: goal.value as any })}
              className={`w-full p-4 rounded-lg border-2 transition-all text-left ${
                formData.goal === goal.value
                  ? "border-white bg-white/10"
                  : "border-white/10 hover:border-white/30"
              }`}
            >
              <div className="font-medium">{goal.label}</div>
              <div className="text-sm text-white/60 mt-1">{goal.desc}</div>
            </button>
          ))}
        </div>
      )
    },
    {
      title: "Nível de Experiência",
      icon: Dumbbell,
      fields: (
        <div className="space-y-3">
          {[
            { value: "beginner", label: "Iniciante", desc: "Pouca ou nenhuma experiência" },
            { value: "intermediate", label: "Intermediário", desc: "Treino regular há alguns meses" },
            { value: "advanced", label: "Avançado", desc: "Treino consistente há mais de 1 ano" }
          ].map((level) => (
            <button
              key={level.value}
              onClick={() => setFormData({ ...formData, level: level.value as any })}
              className={`w-full p-4 rounded-lg border-2 transition-all text-left ${
                formData.level === level.value
                  ? "border-white bg-white/10"
                  : "border-white/10 hover:border-white/30"
              }`}
            >
              <div className="font-medium">{level.label}</div>
              <div className="text-sm text-white/60 mt-1">{level.desc}</div>
            </button>
          ))}
        </div>
      )
    },
    {
      title: "Frequência e Equipamentos",
      icon: Calendar,
      fields: (
        <>
          <div>
            <label className="block text-sm font-medium mb-2">Quantos dias por semana você pode treinar?</label>
            <select
              value={formData.daysPerWeek || ""}
              onChange={(e) => setFormData({ ...formData, daysPerWeek: parseInt(e.target.value) })}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-white/30 transition-colors"
            >
              <option value="">Selecione</option>
              {[3, 4, 5, 6, 7].map((days) => (
                <option key={days} value={days}>{days} dias</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-3">Equipamentos disponíveis</label>
            <div className="space-y-2">
              {[
                { value: "bodyweight", label: "Peso Corporal" },
                { value: "dumbbells", label: "Halteres" },
                { value: "resistance_bands", label: "Faixas Elásticas" },
                { value: "pull_up_bar", label: "Barra Fixa" },
                { value: "yoga_mat", label: "Tapete de Yoga" }
              ].map((equipment) => (
                <label
                  key={equipment.value}
                  className="flex items-center gap-3 p-3 rounded-lg border border-white/10 hover:border-white/30 cursor-pointer transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={formData.equipment?.includes(equipment.value)}
                    onChange={(e) => {
                      const current = formData.equipment || []
                      setFormData({
                        ...formData,
                        equipment: e.target.checked
                          ? [...current, equipment.value]
                          : current.filter((eq) => eq !== equipment.value)
                      })
                    }}
                    className="w-5 h-5 rounded border-white/20 bg-white/5"
                  />
                  <span>{equipment.label}</span>
                </label>
              ))}
            </div>
          </div>
        </>
      )
    }
  ]

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      onComplete(formData as UserData)
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const isStepValid = () => {
    switch (currentStep) {
      case 0:
        return formData.name && formData.age && formData.gender && formData.weight && formData.height
      case 1:
        return formData.goal
      case 2:
        return formData.level
      case 3:
        return formData.daysPerWeek && formData.equipment && formData.equipment.length > 0
      default:
        return false
    }
  }

  const currentStepData = steps[currentStep]
  const Icon = currentStepData.icon

  return (
    <div className="min-h-[calc(100vh-73px)] flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between mb-2">
            {steps.map((_, index) => (
              <div
                key={index}
                className={`h-1 flex-1 mx-1 rounded-full transition-colors ${
                  index <= currentStep ? "bg-white" : "bg-white/10"
                }`}
              />
            ))}
          </div>
          <div className="text-center text-sm text-white/60">
            Passo {currentStep + 1} de {steps.length}
          </div>
        </div>

        {/* Step Content */}
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
              <Icon className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold">{currentStepData.title}</h2>
          </div>

          <div className="space-y-4 mb-8">
            {currentStepData.fields}
          </div>

          {/* Navigation */}
          <div className="flex gap-3">
            {currentStep > 0 && (
              <button
                onClick={handleBack}
                className="px-6 py-3 rounded-lg border border-white/20 hover:bg-white/5 transition-colors"
              >
                Voltar
              </button>
            )}
            <button
              onClick={handleNext}
              disabled={!isStepValid()}
              className="flex-1 px-6 py-3 rounded-lg bg-white text-black font-medium hover:bg-white/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {currentStep === steps.length - 1 ? "Começar" : "Próximo"}
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
