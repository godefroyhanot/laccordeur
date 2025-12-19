import React, { useState } from 'react';
import { CheckCircle, AlertCircle, Loader2, BookOpen } from 'lucide-react';
import './App.css';

function App() {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  const MAX_CHARS = 2000;
  const charCount = text.length;
  const isOverLimit = charCount > MAX_CHARS;
  const isButtonDisabled = !text.trim() || isOverLimit || loading;

  const handleTextChange = (e) => {
    const newText = e.target.value;
    if (newText.length <= MAX_CHARS) {
      setText(newText);
      setError('');
    }
  };

  const handleCorrect = async () => {
    if (isButtonDisabled) return;

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await fetch('/api/correct', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text })
      });

      if (!response.ok) {
        throw new Error('Erreur lors de la correction');
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      console.error('Erreur:', err);
      setError('Service momentanément indisponible. Veuillez réessayer plus tard.');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setText('');
    setResult(null);
    setError('');
  };

  return (
    <div className="min-h-screen bg-white py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* En-tête */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2" style={{ color: '#149203' }}>
            L'accordeur
          </h1>
          <p className="text-gray-600 text-lg">
            Corrigez votre texte et comprenez vos erreurs grâce à l'IA
          </p>
        </div>

        {/* Zone de saisie */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Votre texte à corriger
          </label>
          
          <textarea
            value={text}
            onChange={handleTextChange}
            placeholder="Collez ou écrivez votre texte ici..."
            className="w-full h-48 p-4 border-2 border-gray-300 rounded-lg focus:border-green-600 focus:outline-none resize-none text-gray-800"
            disabled={loading}
          />
          
          <div className="flex items-center justify-between mt-2">
            <span className={`text-sm font-medium ${
              isOverLimit ? 'text-red-600' : 
              charCount > MAX_CHARS * 0.9 ? 'text-orange-500' : 
              'text-gray-500'
            }`}>
              {charCount} / {MAX_CHARS} caractères
            </span>
            
            <div className="flex gap-2">
              {result && (
                <button
                  onClick={resetForm}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium rounded-lg hover:bg-gray-100 transition"
                >
                  Nouveau texte
                </button>
              )}
              
              <button
                onClick={handleCorrect}
                disabled={isButtonDisabled}
                className={`px-6 py-2 rounded-lg font-semibold flex items-center gap-2 transition ${
                  isButtonDisabled
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-green-600 text-white hover:bg-green-700 shadow-md hover:shadow-lg'
                }`}
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Correction en cours...
                  </>
                ) : (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    Corriger et Expliquer
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Message d'erreur */}
        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 rounded-r-lg">
            <div className="flex items-center">
              <AlertCircle className="w-6 h-6 text-red-500 mr-3" />
              <p className="text-red-800 font-medium">{error}</p>
            </div>
          </div>
        )}

        {/* Résultats */}
        {result && (
          <div className="space-y-6">
            {/* Texte corrigé */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <CheckCircle className="w-6 h-6 text-green-500" />
                Texte corrigé
              </h2>
              <div className="bg-green-50 border-2 border-green-200 rounded-lg p-4">
                <p className="text-gray-800 whitespace-pre-wrap leading-relaxed">
                  {result.corrected_text}
                </p>
              </div>
            </div>

            {/* Explications */}
            {result.explanations && result.explanations.length > 0 ? (
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  Explications pédagogiques
                </h2>
                
                <div className="space-y-4">
                  {result.explanations.map((item, index) => (
                    <div
                      key={index}
                      className="bg-gradient-to-r from-green-50 to-green-50 border-l-4 border-green-600 rounded-r-lg p-5 hover:shadow-md transition"
                    >
                      <div className="mb-3">
                        <span className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
                          Erreur détectée
                        </span>
                        <p className="text-red-600 font-medium mt-1 line-through">
                          {item.error}
                        </p>
                      </div>
                      
                      <div className="mb-3">
                        <span className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
                          Correction
                        </span>
                        <p className="text-green-600 font-medium mt-1">
                          {item.correction}
                        </p>
                      </div>
                      
                      <div>
                        <span className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
                          Règle expliquée
                        </span>
                        <p className="text-gray-700 mt-1 leading-relaxed">
                          {item.rule}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-center justify-center py-8">
                  <div className="text-center">
                    <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-3" />
                    <h3 className="text-xl font-bold text-gray-800 mb-2">
                      Excellent travail !
                    </h3>
                    <p className="text-gray-600">
                      Aucune erreur détectée dans votre texte.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Instructions initiales */}
        {!result && !loading && !error && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">
              Comment ça marche ?
            </h3>
            <ol className="space-y-2 text-gray-600">
              <li className="flex items-start">
                <span className="font-bold text-green-600 mr-2">1.</span>
                <span>Collez ou écrivez votre texte dans la zone ci-dessus (maximum 2000 caractères)</span>
              </li>
              <li className="flex items-start">
                <span className="font-bold text-green-600 mr-2">2.</span>
                <span>Cliquez sur "Corriger et Expliquer"</span>
              </li>
              <li className="flex items-start">
                <span className="font-bold text-green-600 mr-2">3.</span>
                <span>Découvrez votre texte corrigé et les explications pédagogiques pour chaque erreur</span>
              </li>
            </ol>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;