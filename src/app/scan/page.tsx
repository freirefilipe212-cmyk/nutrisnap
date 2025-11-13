'use client';

import { useState, useRef, useEffect } from 'react';
import { Camera, X, Upload, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import Navbar from '@/components/custom/navbar';
import Link from 'next/link';

interface NutritionalInfo {
  food: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
}

export default function ScanPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<NutritionalInfo | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    // Verificar se usuário está logado
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    setIsLoggedIn(loggedIn);
  }, []);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
        audio: false,
      });
      
      setStream(mediaStream);
      
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (error) {
      console.error('Erro ao acessar câmera:', error);
      alert('Não foi possível acessar a câmera. Verifique as permissões.');
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0);
        const imageData = canvas.toDataURL('image/jpeg');
        setCapturedImage(imageData);
        stopCamera();
        analyzeImage(imageData);
      }
    }
  };

  const analyzeImage = async (imageData: string) => {
    setAnalyzing(true);
    
    // Simulação de análise (em produção, aqui seria uma chamada à API de IA)
    setTimeout(() => {
      const mockResult: NutritionalInfo = {
        food: 'Prato Misto (Arroz, Feijão, Frango)',
        calories: 520,
        protein: 35,
        carbs: 65,
        fat: 12,
        fiber: 8,
      };
      
      setResult(mockResult);
      setAnalyzing(false);
      
      // Salvar no histórico
      const history = JSON.parse(localStorage.getItem('mealHistory') || '[]');
      history.unshift({
        ...mockResult,
        image: imageData,
        date: new Date().toISOString(),
      });
      localStorage.setItem('mealHistory', JSON.stringify(history.slice(0, 20)));
    }, 3000);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const imageData = event.target?.result as string;
        setCapturedImage(imageData);
        analyzeImage(imageData);
      };
      reader.readAsDataURL(file);
    }
  };

  const reset = () => {
    setCapturedImage(null);
    setResult(null);
    setAnalyzing(false);
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-white flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <AlertCircle className="w-16 h-16 text-orange-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Acesso Restrito</h2>
          <p className="text-gray-600 mb-6">
            Você precisa estar logado para escanear suas refeições.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/login"
              className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
            >
              Fazer Login
            </Link>
            <Link
              href="/cadastro"
              className="bg-white text-gray-900 px-6 py-3 rounded-xl font-semibold border-2 border-gray-200 hover:border-emerald-500 transition-all"
            >
              Criar Conta
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-white pb-20 md:pb-8 md:pt-20">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Escanear Refeição
          </h1>
          <p className="text-gray-600">
            Tire uma foto ou envie uma imagem da sua comida
          </p>
        </div>

        {!capturedImage && !stream && (
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Câmera */}
              <button
                onClick={startCamera}
                className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-gray-300 rounded-2xl hover:border-emerald-500 hover:bg-emerald-50 transition-all group"
              >
                <Camera className="w-16 h-16 text-gray-400 group-hover:text-emerald-600 mb-4 transition-colors" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Usar Câmera</h3>
                <p className="text-sm text-gray-600 text-center">
                  Tire uma foto agora
                </p>
              </button>

              {/* Upload */}
              <label className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-gray-300 rounded-2xl hover:border-emerald-500 hover:bg-emerald-50 transition-all cursor-pointer group">
                <Upload className="w-16 h-16 text-gray-400 group-hover:text-emerald-600 mb-4 transition-colors" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Enviar Foto</h3>
                <p className="text-sm text-gray-600 text-center">
                  Escolha da galeria
                </p>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>
        )}

        {/* Visualização da Câmera */}
        {stream && !capturedImage && (
          <div className="bg-white rounded-2xl shadow-xl p-4 md:p-8">
            <div className="relative aspect-video bg-black rounded-xl overflow-hidden mb-6">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="flex gap-4 justify-center">
              <button
                onClick={capturePhoto}
                className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-lg transition-all flex items-center gap-2"
              >
                <Camera className="w-5 h-5" />
                Capturar Foto
              </button>
              <button
                onClick={stopCamera}
                className="bg-gray-200 text-gray-900 px-8 py-3 rounded-xl font-semibold hover:bg-gray-300 transition-all flex items-center gap-2"
              >
                <X className="w-5 h-5" />
                Cancelar
              </button>
            </div>
          </div>
        )}

        {/* Imagem Capturada e Análise */}
        {capturedImage && (
          <div className="bg-white rounded-2xl shadow-xl p-4 md:p-8">
            <div className="relative aspect-video bg-gray-100 rounded-xl overflow-hidden mb-6">
              <img
                src={capturedImage}
                alt="Refeição capturada"
                className="w-full h-full object-cover"
              />
            </div>

            {analyzing && (
              <div className="text-center py-8">
                <Loader2 className="w-12 h-12 text-emerald-600 animate-spin mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Analisando sua refeição...
                </h3>
                <p className="text-gray-600">
                  Nossa IA está identificando os alimentos e calculando os nutrientes
                </p>
              </div>
            )}

            {result && !analyzing && (
              <div className="space-y-6">
                <div className="text-center">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Análise Completa!
                  </h3>
                  <p className="text-lg text-gray-700 font-medium">{result.food}</p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-xl text-center">
                    <p className="text-sm text-gray-600 mb-1">Calorias</p>
                    <p className="text-2xl font-bold text-orange-600">{result.calories}</p>
                    <p className="text-xs text-gray-500">kcal</p>
                  </div>

                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-xl text-center">
                    <p className="text-sm text-gray-600 mb-1">Proteínas</p>
                    <p className="text-2xl font-bold text-blue-600">{result.protein}g</p>
                    <p className="text-xs text-gray-500">gramas</p>
                  </div>

                  <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 p-4 rounded-xl text-center">
                    <p className="text-sm text-gray-600 mb-1">Carboidratos</p>
                    <p className="text-2xl font-bold text-yellow-600">{result.carbs}g</p>
                    <p className="text-xs text-gray-500">gramas</p>
                  </div>

                  <div className="bg-gradient-to-br from-red-50 to-red-100 p-4 rounded-xl text-center">
                    <p className="text-sm text-gray-600 mb-1">Gorduras</p>
                    <p className="text-2xl font-bold text-red-600">{result.fat}g</p>
                    <p className="text-xs text-gray-500">gramas</p>
                  </div>

                  <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-xl text-center">
                    <p className="text-sm text-gray-600 mb-1">Fibras</p>
                    <p className="text-2xl font-bold text-green-600">{result.fiber}g</p>
                    <p className="text-xs text-gray-500">gramas</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={reset}
                    className="flex-1 bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
                  >
                    Escanear Outra
                  </button>
                  <Link
                    href="/history"
                    className="flex-1 bg-gray-200 text-gray-900 px-6 py-3 rounded-xl font-semibold hover:bg-gray-300 transition-all text-center"
                  >
                    Ver Histórico
                  </Link>
                </div>
              </div>
            )}
          </div>
        )}

        <canvas ref={canvasRef} className="hidden" />
      </div>
    </div>
  );
}
