"use client"

import { ArrowLeft, Apple, Salad, Coffee, Moon } from "lucide-react"
import { UserData } from "../page"

type DietPlanProps = {
  userData: UserData
  onBack: () => void
}

export function DietPlan({ userData, onBack }: DietPlanProps) {
  const calculateCalories = () => {
    // Basic BMR calculation (Mifflin-St Jeor)
    const bmr = userData.gender === "male"
      ? 10 * userData.weight + 6.25 * userData.height - 5 * userData.age + 5
      : 10 * userData.weight + 6.25 * userData.height - 5 * userData.age - 161

    const activityMultiplier = 1.375 + (userData.daysPerWeek * 0.05)
    let calories = bmr * activityMultiplier

    if (userData.goal === "lose_weight") calories -= 500
    if (userData.goal === "gain_muscle") calories += 300

    return Math.round(calories)
  }

  const dailyCalories = calculateCalories()
  const protein = Math.round((userData.weight * 2.2) * (userData.goal === "gain_muscle" ? 1 : 0.8))
  const carbs = Math.round((dailyCalories * 0.4) / 4)
  const fats = Math.round((dailyCalories * 0.3) / 9)

  const meals = [
    {
      name: "Café da Manhã",
      icon: Coffee,
      time: "7:00 - 8:00",
      calories: Math.round(dailyCalories * 0.25),
      foods: userData.goal === "lose_weight" 
        ? [
            "2 ovos mexidos",
            "1 fatia de pão integral",
            "1 banana",
            "Café preto ou chá verde"
          ]
        : userData.goal === "gain_muscle"
        ? [
            "3 ovos mexidos",
            "2 fatias de pão integral",
            "Aveia com frutas",
            "Whey protein"
          ]
        : [
            "2 ovos cozidos",
            "1 fatia de pão integral",
            "Frutas variadas",
            "Iogurte natural"
          ]
    },
    {
      name: "Almoço",
      icon: Salad,
      time: "12:00 - 13:00",
      calories: Math.round(dailyCalories * 0.35),
      foods: userData.goal === "lose_weight"
        ? [
            "150g de frango grelhado",
            "Salada verde à vontade",
            "2 colheres de arroz integral",
            "Legumes cozidos"
          ]
        : userData.goal === "gain_muscle"
        ? [
            "200g de carne vermelha magra",
            "4 colheres de arroz integral",
            "Feijão",
            "Batata doce",
            "Salada"
          ]
        : [
            "150g de peixe grelhado",
            "3 colheres de arroz integral",
            "Feijão",
            "Salada variada"
          ]
    },
    {
      name: "Lanche da Tarde",
      icon: Apple,
      time: "16:00 - 17:00",
      calories: Math.round(dailyCalories * 0.15),
      foods: userData.goal === "lose_weight"
        ? [
            "1 maçã",
            "10 amêndoas",
            "Chá verde"
          ]
        : userData.goal === "gain_muscle"
        ? [
            "Sanduíche de pasta de amendoim",
            "Banana",
            "Whey protein"
          ]
        : [
            "Iogurte natural",
            "Frutas",
            "Castanhas"
          ]
    },
    {
      name: "Jantar",
      icon: Moon,
      time: "19:00 - 20:00",
      calories: Math.round(dailyCalories * 0.25),
      foods: userData.goal === "lose_weight"
        ? [
            "150g de peixe grelhado",
            "Legumes no vapor",
            "Salada verde",
            "Chá de camomila"
          ]
        : userData.goal === "gain_muscle"
        ? [
            "200g de frango grelhado",
            "Batata doce",
            "Brócolis",
            "Salada"
          ]
        : [
            "150g de frango grelhado",
            "Legumes variados",
            "Salada",
            "1 fruta"
          ]
    }
  ]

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

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold mb-2">Seu Plano de Dieta</h2>
          <p className="text-white/60">Personalizado para {userData.goal === "lose_weight" ? "perda de peso" : userData.goal === "gain_muscle" ? "ganho de massa" : "manutenção"}</p>
        </div>

        {/* Macros Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-8">
          <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 border border-blue-500/30 rounded-xl p-6">
            <div className="text-white/60 text-sm mb-1">Calorias Diárias</div>
            <div className="text-3xl font-bold">{dailyCalories}</div>
            <div className="text-xs text-white/60 mt-1">kcal</div>
          </div>

          <div className="bg-gradient-to-br from-red-500/20 to-red-600/20 border border-red-500/30 rounded-xl p-6">
            <div className="text-white/60 text-sm mb-1">Proteínas</div>
            <div className="text-3xl font-bold">{protein}g</div>
            <div className="text-xs text-white/60 mt-1">{Math.round((protein * 4 / dailyCalories) * 100)}% do total</div>
          </div>

          <div className="bg-gradient-to-br from-green-500/20 to-green-600/20 border border-green-500/30 rounded-xl p-6">
            <div className="text-white/60 text-sm mb-1">Carboidratos</div>
            <div className="text-3xl font-bold">{carbs}g</div>
            <div className="text-xs text-white/60 mt-1">40% do total</div>
          </div>

          <div className="bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 border border-yellow-500/30 rounded-xl p-6">
            <div className="text-white/60 text-sm mb-1">Gorduras</div>
            <div className="text-3xl font-bold">{fats}g</div>
            <div className="text-xs text-white/60 mt-1">30% do total</div>
          </div>
        </div>

        {/* Meals */}
        <div className="space-y-4">
          {meals.map((meal, idx) => {
            const Icon = meal.icon
            return (
              <div
                key={idx}
                className="bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-6 h-6" />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3">
                      <div>
                        <h3 className="text-xl font-bold mb-1">{meal.name}</h3>
                        <p className="text-sm text-white/60">{meal.time}</p>
                      </div>
                      <div className="mt-2 sm:mt-0 px-3 py-1 bg-white/10 rounded-full text-sm w-fit">
                        {meal.calories} kcal
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {meal.foods.map((food, foodIdx) => (
                        <div
                          key={foodIdx}
                          className="flex items-center gap-2 text-white/80"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-white/40" />
                          <span className="text-sm">{food}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Tips */}
        <div className="mt-8 bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-xl p-6">
          <h3 className="text-xl font-bold mb-4">Dicas Importantes</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-purple-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs">1</span>
              </div>
              <div>
                <h4 className="font-medium mb-1">Hidratação</h4>
                <p className="text-sm text-white/60">Beba pelo menos 2-3 litros de água por dia</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-purple-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs">2</span>
              </div>
              <div>
                <h4 className="font-medium mb-1">Consistência</h4>
                <p className="text-sm text-white/60">Mantenha horários regulares para as refeições</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-purple-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs">3</span>
              </div>
              <div>
                <h4 className="font-medium mb-1">Variedade</h4>
                <p className="text-sm text-white/60">Varie os alimentos para obter todos os nutrientes</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-purple-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs">4</span>
              </div>
              <div>
                <h4 className="font-medium mb-1">Sono</h4>
                <p className="text-sm text-white/60">Durma 7-9 horas por noite para melhor recuperação</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
