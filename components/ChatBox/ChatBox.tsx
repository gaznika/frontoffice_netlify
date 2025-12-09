'use client'

import { useState, useEffect, useRef } from 'react'
import { Send, X, MessageCircle, ChevronRight, Info, Package, Zap, Leaf, Phone, CreditCard, Settings } from 'lucide-react'
import { cn } from '@/lib/utils'
import { motion, AnimatePresence } from 'framer-motion'

interface Message {
  id: string
  content: string
  isUser: boolean
  timestamp: Date
}

interface PredefinedQuestion {
  id: string
  question: string
  answer: string
  icon: React.ReactNode
}

export const ChatBox = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: 'Bienvenue chez GazNika ! Cliquez sur une question pour obtenir la réponse.',
      isUser: false,
      timestamp: new Date()
    }
  ])
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Fonction pour générer un ID unique
  const generateId = () => Math.random().toString(36).substring(2, 9)

  // Liste des questions prédéfinies sur GazNika
  const predefinedQuestions: PredefinedQuestion[] = [
    {
      id: 'q1',
      question: 'Qu\'est-ce que GazNika ?',
      answer: 'GazNika est une entreprise malgache spécialisée dans les solutions énergétiques durables. Notre mission est d\'accélérer la transition vers un avenir plus écologique en proposant des alternatives innovantes aux énergies traditionnelles.',
      icon: <Info className="text-green-600" size={18} />
    },
    {
      id: 'q2',
      question: 'Quels produits proposez-vous ?',
      answer: "Chez GazNika, nous proposons plusieurs solutions écologiques innovantes :\n\n1. Biodigesteurs : Nos biodigesteurs transforment les déchets organiques en biogaz utilisable pour la cuisine.\n\n2. Bouteilles de gaz écologiques : Alternatives durables aux bouteilles traditionnelles.\n\n3.Solutions sur mesure : Adaptées aux besoins spécifiques des particuliers et des entreprises.",
      icon: <Package className="text-blue-600" size={18} />
    },
    {
      id: 'q3',
      question: 'Comment fonctionnent vos biodigesteurs ?',
      answer: "Le fonctionnement d'un biodigesteur est fascinant : il utilise des micro-organismes pour décomposer les déchets organiques en l'absence d'oxygène. Ce processus, appelé digestion anaérobie, produit du biogaz (principalement du méthane) et un résidu liquide riche en nutriments qui peut être utilisé comme engrais naturel.",
      icon: <Zap className="text-yellow-600" size={18} />
    },
    {
      id: 'q4',
      question: 'Quels sont les avantages de vos solutions écologiques ?',
      answer: "Les avantages de nos solutions écologiques sont nombreux :\n\n🌱 Réduction de l'empreinte carbone\n💰 Économies à long terme sur les coûts énergétiques\n♻️ Valorisation des déchets organiques\n🔄 Participation à l'économie circulaire\n🌍 Contribution à un avenir plus durable",
      icon: <Leaf className="text-green-600" size={18} />
    },
    {
      id: 'q5',
      question: 'Comment vous contacter ?',
      answer: "Vous pouvez nous contacter de plusieurs façons :\n\n📞 Par téléphone : +261 34 XX XX XX\n✉️ Par email : contact@gaznika.com\n📝 Via notre formulaire de contact sur le site\n🏢 À notre bureau : Antananarivo, Madagascar\n\nNotre équipe est disponible du lundi au vendredi, de 8h à 17h.",
      icon: <Phone className="text-blue-600" size={18} />
    },
    {
      id: 'q6',
      question: 'Quels sont vos tarifs ?',
      answer: "Nos tarifs sont adaptés à différents budgets et besoins. Le prix de nos biodigesteurs varie selon la taille et les spécifications. Les modèles pour particuliers commencent à partir de X Ar, tandis que les solutions pour entreprises sont personnalisées. Nous proposons également des options de financement. Pour un devis précis, veuillez nous contacter directement.",
      icon: <CreditCard className="text-purple-600" size={18} />
    },
    {
      id: 'q7',
      question: 'Comment se déroule l\'installation de vos solutions ?',
      answer: "L'installation de nos solutions est simple et efficace. Notre équipe technique se charge de tout le processus, de l'évaluation initiale à la mise en service. Nous assurons également la formation pour l'utilisation et la maintenance. Le délai d'installation varie selon la complexité du projet, mais nous nous efforçons toujours de minimiser les perturbations.",
      icon: <Settings className="text-gray-600" size={18} />
    }
  ]

  // Fonction pour afficher une question prédéfinie et sa réponse
  const handleQuestionClick = async (question: PredefinedQuestion) => {
    // Ajouter la question sélectionnée comme message de l'utilisateur
    const userMessage = {
      id: generateId(),
      content: question.question,
      isUser: true,
      timestamp: new Date()
    }
    
    setMessages(prev => [...prev, userMessage])
    
    // Simuler un délai de réponse pour un effet plus naturel
    setIsTyping(true)
    await new Promise(resolve => setTimeout(resolve, Math.random() * 600 + 300)) // Délai réduit pour une expérience plus rapide
    
    // Ajouter la réponse prédéfinie
    const aiMessage = {
      id: generateId(),
      content: question.answer,
      isUser: false,
      timestamp: new Date()
    }
    
    setMessages(prev => [...prev, aiMessage])
    setIsTyping(false)
  }

  // Fonction pour envoyer un message
  const sendMessage = async () => {
    if (inputValue.trim() === '') return
    
    // Ajouter le message de l'utilisateur
    const userMessage = {
      id: generateId(),
      content: inputValue,
      isUser: true,
      timestamp: new Date()
    }
    
    setMessages(prev => [...prev, userMessage])
    setInputValue('')
    
    // Obtenir et ajouter la réponse de l'IA
    const aiResponse = await getAIResponse(inputValue)
    const aiMessage = {
      id: generateId(),
      content: aiResponse,
      isUser: false,
      timestamp: new Date()
    }
    
    setMessages(prev => [...prev, aiMessage])
  }

  // Faire défiler automatiquement vers le bas lorsque de nouveaux messages arrivent
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  return (
    <>
      {/* Bouton flottant pour ouvrir la chatbox avec animation */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 p-4 bg-gradient-to-r from-green-500 to-blue-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all z-50"
            aria-label="Ouvrir le chat"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <MessageCircle size={24} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chatbox avec animation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            className="fixed bottom-6 right-6 w-80 sm:w-96 h-[500px] bg-white rounded-lg shadow-xl flex flex-col z-50 border border-gray-200 overflow-hidden"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            {/* En-tête avec gradient */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gradient-to-r from-green-500 to-blue-600 text-white rounded-t-lg">
              <h3 className="font-semibold flex items-center">
                <MessageCircle size={20} className="mr-2" />
                Questions sur GazNika
              </h3>
              <motion.button
                onClick={() => setIsOpen(false)}
                className="text-white hover:text-gray-200 transition-colors"
                aria-label="Fermer le chat"
                whileHover={{ rotate: 90 }}
                transition={{ duration: 0.2 }}
              >
                <X size={20} />
              </motion.button>
            </div>

            {/* Zone de messages avec animations */}
            <div className="flex-1 p-4 overflow-y-auto bg-gradient-to-b from-gray-50 to-white">
              <AnimatePresence>
                {messages.map(message => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.3 }}
                    className={cn(
                      "mb-4 max-w-[80%] p-3 rounded-lg shadow-sm",
                      message.isUser
                        ? "ml-auto bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-br-none"
                        : "mr-auto bg-gradient-to-r from-gray-100 to-gray-200 text-gray-800 rounded-bl-none"
                    )}
                  >
                    <p className="whitespace-pre-line">{message.content}</p>
                    <span className="text-xs opacity-70 block mt-1">
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </motion.div>
                ))}
              </AnimatePresence>
              
              {isTyping && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mr-auto bg-gradient-to-r from-gray-100 to-gray-200 text-gray-800 p-3 rounded-lg rounded-bl-none max-w-[80%] mb-4 shadow-sm"
                >
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Liste des questions prédéfinies avec animations et icônes */}
            <div className="p-4 border-t border-gray-200 bg-gradient-to-b from-white to-gray-50 max-h-[200px] overflow-y-auto">
             
              <ul className="space-y-2">
                {predefinedQuestions.map(question => (
                  <motion.li key={question.id} whileHover={{ x: 3 }} transition={{ duration: 0.2 }}>
                    <motion.button
                      onClick={() => handleQuestionClick(question)}
                      className="flex items-center w-full text-left p-2 rounded-md hover:bg-gradient-to-r hover:from-gray-100 hover:to-gray-200 transition-all text-sm group"
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="mr-2 flex-shrink-0">
                        {question.icon}
                      </div>
                      <span className="group-hover:text-blue-700 transition-colors">{question.question}</span>
                    </motion.button>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default ChatBox