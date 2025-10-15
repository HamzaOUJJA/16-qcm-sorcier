import React, { useState, useMemo } from 'react';
import { Sparkles, Brain, BookOpen, Leaf, Zap, Loader } from 'lucide-react';

// --- Données du QCM ---
const QUESTIONS = [
  {
    question: "Face à un problème magique inconnu, quelle est votre première réaction ?",
    answers: [
      { text: "Démonter l'objet/le sort pour comprendre sa structure et ses mécanismes.", type: 'A' },
      { text: "Méditer pour en percevoir l'origine dans mon esprit ou dans un rêve.", type: 'B' },
      { text: "Chercher dans les vieux grimoires la formule exacte ou le nom véritable du problème.", type: 'C' },
      { text: "Observer l'environnement immédiat pour voir si la nature a réagi à cette perturbation.", type: 'D' },
    ],
  },
  {
    question: "Quel type de lieu vous inspire le plus la magie ?",
    answers: [
      { text: "Un atelier secret, plein d'outils précis et de pièces détachées.", type: 'A' },
      { text: "Un lieu abandonné, où les murs eux-mêmes semblent murmurer d'anciennes mémoires.", type: 'B' },
      { text: "Les archives silencieuses et poussiéreuses d'une ancienne bibliothèque.", type: 'C' },
      { text: "Une forêt primaire, intacte et réclamée par la vie sauvage.", type: 'D' },
    ],
  },
  {
    question: "Quel est votre outil magique de prédilection ?",
    answers: [
      { text: "Un ensemble de pinces et de lentilles pour manipuler les énergies fines.", type: 'A' },
      { text: "Un miroir obscurci ou un pendule pour sonder l'invisible.", type: 'B' },
      { text: "Un vieux parchemin d'écriture, l'encre étant le vecteur de la puissance.", type: 'C' },
      { text: "Rien d'autre que la paume de ma main et l'écorce d'un arbre sacré.", type: 'D' },
    ],
  },
  {
    question: "Quel est votre plus grand danger/faiblesse potentiel(le) ?",
    answers: [
      { text: "Le manque de ressources rares ou un défaut de calcul dans l'assemblage.", type: 'A' },
      { text: "Se perdre entre le rêve et la réalité, ou être manipulé par une illusion.", type: 'B' },
      { text: "Prononcer le mauvais mot, brisant l'incantation ou invoquant la mauvaise chose.", type: 'C' },
      { text: "L'aliénation de la nature (l'environnement) ou la colère des bêtes.", type: 'D' },
    ],
  },
  {
    question: "Quel est l'objectif ultime de votre quête magique ?",
    answers: [
      { text: "Créer la machine parfaite, capable de transcender la magie elle-même.", type: 'A' },
      { text: "Comprendre et maîtriser la nature de l'existence et du subconscient collectif.", type: 'B' },
      { text: "Découvrir le Verbe de Création, la première et la plus puissante des incantations.", type: 'C' },
      { text: "Atteindre l'unité parfaite avec le monde, devenant un élément de son équilibre.", type: 'D' },
    ],
  },
  {
    question: "Quel est le trait que vous appréciez le plus chez un allié ?",
    answers: [
      { text: "La **Logique** et la planification sans faille.", type: 'A' },
      { text: "L'**Intuition** et la subtilité dans l'approche.", type: 'B' },
      { text: "L'**Érudition** et la mémorisation des anciens textes.", type: 'C' },
      { text: "L'**Endurance** et l'adaptabilité sur le terrain.", type: 'D' },
    ],
  },
  {
    question: "Quel sort choisiriez-vous pour protéger un lieu ?",
    answers: [
      { text: "Un mur d'énergie temporaire, calculé pour bloquer une fréquence précise.", type: 'A' },
      { text: "Un sort d'oubli ou de manipulation mentale pour éloigner les intrus.", type: 'B' },
      { text: "Un sort de liaison (sceller un nom ou un lieu) utilisant des mots de pouvoir.", type: 'C' },
      { text: "Un sort d'invocation pour une créature gardienne ou des lianes enchantées.", type: 'D' },
    ],
  },
  {
    question: "Comment décririez-vous votre style vestimentaire ?",
    answers: [
      { text: "Pratique, avec de nombreuses poches renforcées pour les composants.", type: 'A' },
      { text: "Fluide, aux couleurs changeantes, légèrement éthéré.", type: 'B' },
      { text: "Traditionnel et formel, pour inspirer le respect et l'autorité.", type: 'C' },
      { text: "Robuste, fait de matériaux naturels (cuir, laine) et discret.", type: 'D' },
    ],
  },
  {
    question: "Si vous deviez cacher un secret, où le mettriez-vous ?",
    answers: [
      { text: "Dans un mécanisme verrouillé par une séquence complexe et unique.", type: 'A' },
      { text: "Dans les profondeurs d'un rêve que seule la victime visite.", type: 'B' },
      { text: "Crypté dans un poème ou un texte ancien utilisant des lettres clés.", type: 'C' },
      { text: "Sous une pierre dans un endroit oublié de la carte, loin de la civilisation.", type: 'D' },
    ],
  },
  {
    question: "Votre opinion sur la magie spontanée ?",
    answers: [
      { text: "Dangereuse et inefficace sans un catalyseur précis pour la canaliser.", type: 'A' },
      { text: "Elle vient de l'inconscient, elle est très puissante si elle est canalisée mentalement.", type: 'B' },
      { text: "C'est l'essence du langage, mais il faut la nommer pour la contrôler.", type: 'C' },
      { text: "Elle est la respiration du monde, toujours présente et non maîtrisable.", type: 'D' },
    ],
  },
  {
    question: "Face à un duel, quelle est votre tactique ?",
    answers: [
      { text: "Déployer une série de contre-mesures et d'artefacts préparés à l'avance.", type: 'A' },
      { text: "Rendre l'ennemi confus, le faire douter de ce qu'il voit et entend.", type: 'B' },
      { text: "L'interrompre par une incantation complexe et fulgurante.", type: 'C' },
      { text: "Me fondre dans le paysage et utiliser les éléments alentour contre lui.", type: 'D' },
    ],
  },
  {
    question: "Quel métal magique vous attire ?",
    answers: [
      { text: "Le Mithril pour sa robustesse et sa légèreté permettant des mécanismes complexes.", type: 'A' },
      { text: "L'Argent pour sa connexion avec la Lune et l'irréel.", type: 'B' },
      { text: "Le Cuivre pour sa résonance sonore et énergétique, idéale pour les incantations.", type: 'C' },
      { text: "Le Bronze pour son côté terrestre et archaïque, symbole de l'ancien monde.", type: 'D' },
    ],
  },
  {
    question: "Quel serait votre animal totem ?",
    answers: [
      { text: "Un hibou, observateur et discret.", type: 'A' },
      { text: "Un papillon de nuit, silencieux et mystérieux.", type: 'B' },
      { text: "Un corbeau, messager et gardien du savoir.", type: 'C' },
      { text: "Un loup, loyal et lié à la meute/nature.", type: 'D' },
    ],
  },
  {
    question: "Qu'est-ce qui vous exaspère le plus ?",
    answers: [
      { text: "L'inefficacité et les méthodes bâclées.", type: 'A' },
      { text: "Le cynisme et l'absence d'imagination.", type: 'B' },
      { text: "L'ignorance volontaire et le manque de respect pour l'histoire.", type: 'C' },
      { text: "La destruction gratuite de l'environnement.", type: 'D' },
    ],
  },
  {
    question: "Le concept de 'pouvoir' pour vous est...",
    answers: [
      { text: "La capacité à contrôler et à modifier la matière avec précision.", type: 'A' },
      { text: "La capacité à contrôler l'esprit et la perception d'autrui.", type: 'B' },
      { text: "La capacité à nommer et à définir l'existence par le Verbe.", type: 'C' },
      { text: "La capacité à survivre et à s'adapter à tout environnement naturel.", type: 'D' },
    ],
  },
  {
    question: "Quel type de trésor cherchez-vous ?",
    answers: [
      { text: "Le plan d'un ancien mécanisme céleste, perdu depuis des millénaires.", type: 'A' },
      { text: "Une carte qui mène aux portes des dimensions alternatives.", type: 'B' },
      { text: "Le dictionnaire d'une langue magique perdue, source de puissance.", type: 'C' },
      { text: "L'œuf d'une créature magique presque éteinte.", type: 'D' },
    ],
  },
  {
    question: "Votre approche de l'échec est...",
    answers: [
      { text: "Je l'analyse comme un bug, je l'isole et le corrige.", type: 'A' },
      { text: "Je l'utilise comme un nouveau terrain d'exploration mentale, sans jugement.", type: 'B' },
      { text: "J'en tire une leçon d'histoire et de syntaxe magique à mémoriser.", type: 'C' },
      { text: "Je l'accepte comme un cycle naturel et je me régénère simplement.", type: 'D' },
    ],
  },
  {
    question: "Votre source d'énergie préférée est...",
    answers: [
      { text: "Le résonateur de cristaux ou les courants telluriques (énergie stable).", type: 'A' },
      { text: "L'énergie psychique ou les émotions intenses (rêves, peurs).", type: 'B' },
      { text: "Les chants rituels, les répétitions de mots et les formules complexes.", type: 'C' },
      { text: "Les tempêtes, les cycles lunaires, l'énergie brute de la terre.", type: 'D' },
    ],
  },
  {
    question: "Qu'est-ce qui vous fait vraiment peur ?",
    answers: [
      { text: "L'entropie (le chaos ultime) et la déconstruction de tout ordre.", type: 'A' },
      { text: "La perte de son identité ou la folie.", type: 'B' },
      { text: "L'oubli de la connaissance et la perte de la mémoire historique.", type: 'C' },
      { text: "Le silence complet, l'absence de vie et de mouvement.", type: 'D' },
    ],
  },
  {
    question: "Votre devise non officielle ?",
    answers: [
      { text: "« Toute magie est une forme de science avancée. »", type: 'A' },
      { text: "« La vérité est une illusion que nous choisissons de croire. »", type: 'B' },
      { text: "« Au commencement était le Verbe, et le Verbe était pouvoir. »", type: 'C' },
      { text: "« Je suis le loup qui court, je suis la rivière qui coule. »", type: 'D' },
    ],
  },
];

const SORCERER_TYPES = {
  A: {
    name: "L'Artificier Runique",
    description:
      "Votre magie est celle de la **précision** et de l'**ingénierie**. Vous voyez la magie non comme un mystère, mais comme une science dont les règles peuvent être apprises, décomposées et réassemblées. Vous construisez des artefacts, des golems, et des protections complexes, inscrivant des runes avec une rigueur mathématique. Le temps est votre allié, car chaque pièce doit être parfaite.",
    color: 'bg-indigo-600',
    icon: Sparkles,
  },
  B: {
    name: "Le Tisseur Onirique",
    description:
      "Votre royaume est celui du **subconscient** et des **illusions**. Votre pouvoir s'exerce sur l'esprit, les rêves et les émotions. Vous êtes capable de manipuler la perception des autres, de sonder les mémoires oubliées et de naviguer entre les réalités. Votre force réside dans votre intuition et votre capacité à faire douter le monde réel.",
    color: 'bg-purple-600',
    icon: Brain,
  },
  C: {
    name: "L'Écho-Linguiste",
    description:
      "Votre magie est le **Verbe**. Vous croyez que tout pouvoir véritable réside dans le **Nom** et l'**Incantation**. Vous passez votre vie à rechercher les langages perdus et les formules originales, car prononcer le mot juste avec l'intention adéquate est la clé de la création et de la destruction. Votre savoir est votre armure et votre arme.",
    color: 'bg-yellow-600',
    icon: BookOpen,
  },
  D: {
    name: "Le Gardien Féral",
    description:
      "Votre puissance est celle de la **Nature**. Vous êtes en harmonie avec les cycles élémentaires, la faune et la flore. Votre magie n'est pas apprise, mais puisée dans le monde sauvage qui vous entoure. Vous invoquez les bêtes, commandez aux lianes, et puisez votre endurance dans la terre. Vous êtes le protecteur de l'équilibre naturel, loin des villes et des institutions.",
    color: 'bg-green-600',
    icon: Leaf,
  },
};

// --- Composant principal de l'application ---
const App = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState({ A: 0, B: 0, C: 0, D: 0 });
  const [isQuizFinished, setIsQuizFinished] = useState(false);
  const [selectedAnswerType, setSelectedAnswerType] = useState(null);
  const totalQuestions = QUESTIONS.length;

  const handleAnswer = (type) => {
    setSelectedAnswerType(type);

    // Ajouter un petit délai pour l'effet visuel avant de passer à la question suivante
    setTimeout(() => {
      setScore((prevScore) => ({
        ...prevScore,
        [type]: prevScore[type] + 1,
      }));

      const nextQuestionIndex = currentQuestionIndex + 1;

      if (nextQuestionIndex < totalQuestions) {
        setCurrentQuestionIndex(nextQuestionIndex);
        setSelectedAnswerType(null);
      } else {
        setIsQuizFinished(true);
      }
    }, 400); // 400ms pour l'animation
  };

  const determineResult = useMemo(() => {
    // Si le quiz n'est pas terminé, ne rien calculer
    if (!isQuizFinished) return null;

    let maxScore = -1;
    let resultType = null;
    let tiedTypes = []; // Pour gérer les égalités

    // Trouver le score maximum
    for (const type in score) {
      if (score[type] > maxScore) {
        maxScore = score[type];
      }
    }

    // Trouver tous les types qui ont le score maximum
    for (const type in score) {
      if (score[type] === maxScore) {
        tiedTypes.push(type);
      }
    }

    // Gérer le résultat final
    if (tiedTypes.length === 1) {
      // Un seul gagnant
      resultType = tiedTypes[0];
    } else {
      // Égalité : on choisit un type au hasard parmi les ex aequo
      const randomIndex = Math.floor(Math.random() * tiedTypes.length);
      resultType = tiedTypes[randomIndex];
    }

    return {
      ...SORCERER_TYPES[resultType],
      finalScore: maxScore,
      totalTies: tiedTypes.length > 1 ? tiedTypes : null,
      allScores: score,
    };
  }, [isQuizFinished, score]);

  const resetQuiz = () => {
    setCurrentQuestionIndex(0);
    setScore({ A: 0, B: 0, C: 0, D: 0 });
    setIsQuizFinished(false);
    setSelectedAnswerType(null);
  };

  if (!isQuizFinished) {
    return (
      <QuizScreen
        question={QUESTIONS[currentQuestionIndex]}
        currentQuestionIndex={currentQuestionIndex}
        totalQuestions={totalQuestions}
        handleAnswer={handleAnswer}
        selectedAnswerType={selectedAnswerType}
      />
    );
  } else {
    return <ResultScreen result={determineResult} resetQuiz={resetQuiz} />;
  }
};

// --- Composant d'écran de la question ---
const QuizScreen = ({ question, currentQuestionIndex, totalQuestions, handleAnswer, selectedAnswerType }) => {
  const progress = ((currentQuestionIndex + 1) / totalQuestions) * 100;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center p-4 font-sans">
      {/* Container Mobile Simulé */}
      <div className="w-full max-w-md bg-white shadow-2xl rounded-3xl overflow-hidden my-4 flex flex-col flex-grow">
        
        {/* Header et Progression */}
        <div className="p-6 bg-indigo-700 text-white shadow-lg">
          <h1 className="text-xl font-extrabold flex items-center mb-1">
            <Zap className="mr-2 h-5 w-5 text-yellow-300" />
            Nature Sorcière
          </h1>
          <p className="text-sm opacity-90 mb-3">
            Question {currentQuestionIndex + 1} / {totalQuestions}
          </p>
          
          {/* Barre de progression */}
          <div className="h-2 w-full bg-indigo-500 rounded-full">
            <div
              className="h-2 bg-yellow-400 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
              role="progressbar"
              aria-valuenow={currentQuestionIndex + 1}
              aria-valuemin="1"
              aria-valuemax={totalQuestions}
            ></div>
          </div>
        </div>

        {/* Corps de la Question */}
        <div className="p-6 flex-grow flex flex-col justify-start">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 leading-relaxed">
            {question.question}
          </h2>

          {/* Boutons de Réponses */}
          <div className="space-y-4">
            {question.answers.map((answer, index) => {
              const buttonText = answer.text.replace(/\*\*(.*?)\*\*/g, (match, p1) => p1); // Supprime les **
              const buttonStyle = `
                w-full text-left p-4 rounded-xl shadow-lg transition-all duration-200 
                font-medium border-2 
                ${selectedAnswerType === answer.type 
                  ? 'bg-yellow-400 border-yellow-600 text-indigo-900 scale-105' 
                  : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-100'
                }
                ${selectedAnswerType && selectedAnswerType !== answer.type ? 'opacity-60' : ''}
              `;

              return (
                <button
                  key={index}
                  className={buttonStyle}
                  onClick={() => handleAnswer(answer.type)}
                  disabled={!!selectedAnswerType} // Désactiver les boutons après une sélection
                  aria-label={`Réponse ${String.fromCharCode(65 + index)}: ${buttonText}`}
                >
                  <span className="font-extrabold mr-3 text-indigo-700">
                    {String.fromCharCode(65 + index)}.
                  </span>
                  {buttonText}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Composant d'écran de Résultat ---
const ResultScreen = ({ result, resetQuiz }) => {
  const IconComponent = result.icon;

  const getBackgroundColor = (name) => {
    switch (name) {
      case "L'Artificier Runique": return 'bg-indigo-600';
      case "Le Tisseur Onirique": return 'bg-purple-600';
      case "L'Écho-Linguiste": return 'bg-yellow-600';
      case "Le Gardien Féral": return 'bg-green-600';
      default: return 'bg-gray-500';
    }
  };

  const getTextColor = (name) => {
    switch (name) {
      case "L'Écho-Linguiste": return 'text-gray-900'; // Jaune est sombre, donc texte sombre
      default: return 'text-white';
    }
  };
  
  const getSubtleColor = (name) => {
    switch (name) {
      case "L'Artificier Runique": return 'text-indigo-200';
      case "Le Tisseur Onirique": return 'text-purple-200';
      case "L'Écho-Linguiste": return 'text-yellow-200';
      case "Le Gardien Féral": return 'text-green-200';
      default: return 'text-gray-200';
    }
  };
  
  const getButtonClass = (name) => {
    switch (name) {
      case "L'Artificier Runique": return 'bg-indigo-500 hover:bg-indigo-700';
      case "Le Tisseur Onirique": return 'bg-purple-500 hover:bg-purple-700';
      case "L'Écho-Linguiste": return 'bg-yellow-500 hover:bg-yellow-700 text-gray-900';
      case "Le Gardien Féral": return 'bg-green-500 hover:bg-green-700';
      default: return 'bg-gray-500 hover:bg-gray-700';
    }
  };


  return (
    <div className="min-h-screen bg-gray-50 flex justify-center items-center p-4 font-sans">
      {/* Conteneur de résultat mobile */}
      <div className="w-full max-w-md bg-white shadow-2xl rounded-3xl overflow-hidden">
        
        {/* Bannière de Résultat */}
        <div className={`p-8 ${getBackgroundColor(result.name)} text-center rounded-t-3xl`}>
          <IconComponent className={`h-16 w-16 mx-auto mb-4 ${getTextColor(result.name)}`} />
          <h2 className={`text-2xl font-semibold mb-2 ${getTextColor(result.name)}`}>
            Votre Véritable Nature :
          </h2>
          <h1 className={`text-4xl font-extrabold ${getTextColor(result.name)} drop-shadow-lg`}>
            {result.name}
          </h1>
          <p className={`mt-2 text-sm ${getSubtleColor(result.name)}`}>
            Vous avez obtenu {result.finalScore} points sur 20.
          </p>
        </div>

        {/* Détail et Description */}
        <div className="p-6 text-gray-700 space-y-4">
          <p className="text-lg leading-relaxed">
            {result.description}
          </p>
          
          {/* Section Score */}
          <div className="mt-6 pt-4 border-t border-gray-100">
             <h3 className="text-lg font-bold text-gray-800 mb-3">Synthèse des Affinités :</h3>
             <ul className="grid grid-cols-2 gap-2 text-sm">
                {Object.entries(result.allScores).map(([key, scoreValue]) => {
                   const typeData = SORCERER_TYPES[key];
                   const isMax = scoreValue === result.finalScore;
                   return (
                      <li 
                         key={key} 
                         className={`p-3 rounded-lg flex items-center ${isMax ? 'bg-yellow-100 font-bold text-yellow-800 shadow-inner' : 'bg-gray-100 text-gray-600'}`}
                      >
                         <typeData.icon className="h-4 w-4 mr-2" />
                         {typeData.name.split("'").pop().trim()}: {scoreValue} pts
                      </li>
                   );
                })}
             </ul>
             {result.totalTies && (
                 <p className="mt-4 text-sm text-red-600 font-medium flex items-center">
                    <Zap className="h-4 w-4 mr-1"/>
                    Égalité ! Une de vos affinités dominantes a été sélectionnée aléatoirement.
                 </p>
             )}
          </div>
        </div>

        {/* Pied de page et Bouton */}
        <div className="p-6 pt-0">
          <button
            onClick={resetQuiz}
            className={`w-full py-4 rounded-xl text-white font-bold text-lg shadow-lg transform transition-all duration-200 
                        ${getButtonClass(result.name)} focus:outline-none focus:ring-4 focus:ring-opacity-50`}
            aria-label="Recommencer le QCM pour trouver un autre type de sorcier"
          >
            Recommencer le Rituel
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
