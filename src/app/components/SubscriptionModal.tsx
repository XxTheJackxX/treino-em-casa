"use client"

import { X, Check, Crown, Zap } from "lucide-react"

type SubscriptionModalProps = {
  onClose: () => void
  onSubscribe: (type: "monthly" | "yearly") => void
}

export function SubscriptionModal({ onClose, onSubscribe }: SubscriptionModalProps) {
  const plans = [
    {
      type: "monthly" as const,
      name: "Mensal",
      price: "R$ 29,90",
      period: "/mês",
      features: [
        "Acesso ilimitado a todos os treinos",
        "Planos de dieta personalizados",
        "Acompanhamento de progresso",
        "Novos treinos toda semana",
        "Suporte prioritário"
      ],
      color: "from-blue-500 to-blue-600",
      borderColor: "border-blue-500/30",
      bgColor: "from-blue-500/20 to-blue-600/20"
    },
    {
      type: "yearly" as const,
      name: "Anual",
      price: "R$ 199,90",
      period: "/ano",
      savings: "Economize 44%",
      features: [
        "Tudo do plano mensal",
        "2 meses grátis",
        "Acesso vitalício a conteúdos exclusivos",
        "Consultas com nutricionista",
        "Treinos personalizados por IA",
        "Badge de membro premium"
      ],
      color: "from-purple-500 to-pink-500",
      borderColor: "border-purple-500/30",
      bgColor: "from-purple-500/20 to-pink-500/20",
      popular: true
    }
  ]

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-black border border-white/10 rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-black border-b border-white/10 p-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-1">Escolha Seu Plano</h2>
            <p className="text-white/60 text-sm">Desbloqueie todo o potencial do FitHome</p>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Plans */}
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {plans.map((plan) => (
              <div
                key={plan.type}
                className={`relative bg-gradient-to-br ${plan.bgColor} border ${plan.borderColor} rounded-xl p-6 hover:scale-105 transition-transform`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full text-xs font-medium flex items-center gap-1">
                    <Crown className="w-3 h-3" />
                    Mais Popular
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className="text-white/60">{plan.period}</span>
                  </div>
                  {plan.savings && (
                    <div className="mt-2 inline-flex items-center gap-1 px-2 py-1 bg-green-500/20 border border-green-500/30 rounded-full text-xs text-green-400">
                      <Zap className="w-3 h-3" />
                      {plan.savings}
                    </div>
                  )}
                </div>

                <div className="space-y-3 mb-6">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3" />
                      </div>
                      <span className="text-sm text-white/80">{feature}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => onSubscribe(plan.type)}
                  className={`w-full px-6 py-4 bg-gradient-to-r ${plan.color} rounded-lg font-medium hover:opacity-90 transition-opacity`}
                >
                  Assinar {plan.name}
                </button>
              </div>
            ))}
          </div>

          {/* Benefits */}
          <div className="mt-8 bg-white/5 border border-white/10 rounded-xl p-6">
            <h3 className="text-xl font-bold mb-4 text-center">Por que assinar o FitHome Premium?</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500/20 to-blue-600/20 flex items-center justify-center mx-auto mb-3">
                  <Zap className="w-6 h-6 text-blue-400" />
                </div>
                <h4 className="font-medium mb-2">Treinos Ilimitados</h4>
                <p className="text-sm text-white/60">Acesse todos os treinos sem restrições</p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500/20 to-purple-600/20 flex items-center justify-center mx-auto mb-3">
                  <Crown className="w-6 h-6 text-purple-400" />
                </div>
                <h4 className="font-medium mb-2">Conteúdo Exclusivo</h4>
                <p className="text-sm text-white/60">Novos treinos e recursos toda semana</p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-500/20 to-green-600/20 flex items-center justify-center mx-auto mb-3">
                  <Check className="w-6 h-6 text-green-400" />
                </div>
                <h4 className="font-medium mb-2">Resultados Garantidos</h4>
                <p className="text-sm text-white/60">Acompanhamento completo do seu progresso</p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-6 text-center text-sm text-white/60">
            <p>Cancele a qualquer momento. Sem taxas ocultas.</p>
            <p className="mt-1">Pagamento seguro e criptografado.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
