"use client";

import React, { useState, useEffect } from 'react';
import { Play, Pause, Check, Plus, Trophy, Flame, Calendar, Clock, Target, Gift, Dumbbell, Brain, TrendingUp, ChevronRight, X, Settings, Bell, Zap, BookOpen, Video, ExternalLink, FolderOpen, Timer, Heart, Moon, Footprints, Activity, Battery, Watch, RefreshCw } from 'lucide-react';

// ============================================
// DATOS INICIALES - PERSONALIZA AQUÍ TUS CURSOS
// ============================================
const initialData = {
  courses: [
    {
      id: 1,
      name: "Curso Completo de IA Generativa",
      category: "ia",
      source: "hotmart",
      platform: "Hotmart",
      totalDuration: 1240,
      completedDuration: 620,
      modules: [
        { id: 1, name: "Introducción a la IA", duration: 45, completed: true },
        { id: 2, name: "Prompting Avanzado", duration: 60, completed: true },
        { id: 3, name: "ChatGPT para negocios", duration: 55, completed: true },
        { id: 4, name: "Midjourney Masterclass", duration: 90, completed: false },
        { id: 5, name: "Automatizaciones con IA", duration: 75, completed: false },
      ]
    },
    {
      id: 2,
      name: "Copywriting que Convierte",
      category: "copywriting",
      source: "external",
      platform: "Plataforma del formador",
      totalDuration: 480,
      completedDuration: 480,
      modules: [
        { id: 1, name: "Fundamentos del Copy", duration: 40, completed: true },
        { id: 2, name: "Headlines que venden", duration: 55, completed: true },
        { id: 3, name: "Email Marketing", duration: 65, completed: true },
      ]
    },
    {
      id: 3,
      name: "Crypto & DeFi Fundamentals",
      category: "crypto",
      source: "drive",
      platform: "Google Drive",
      totalDuration: 720,
      completedDuration: 180,
      modules: [
        { id: 1, name: "Bitcoin desde cero", duration: 60, completed: true },
        { id: 2, name: "Ethereum y Smart Contracts", duration: 75, completed: true },
        { id: 3, name: "DeFi explicado", duration: 90, completed: false },
        { id: 4, name: "NFTs y Web3", duration: 80, completed: false },
      ]
    },
    {
      id: 4,
      name: "HIIT en Casa - 30 días",
      category: "deporte",
      source: "drive",
      platform: "Google Drive",
      totalDuration: 900,
      completedDuration: 450,
      modules: [
        { id: 1, name: "Semana 1 - Activación", duration: 150, completed: true },
        { id: 2, name: "Semana 2 - Intensidad", duration: 180, completed: true },
        { id: 3, name: "Semana 3 - Resistencia", duration: 200, completed: false },
        { id: 4, name: "Semana 4 - Peak", duration: 220, completed: false },
      ]
    },
    {
      id: 5,
      name: "Yoga Flow Matutino",
      category: "deporte",
      source: "youtube",
      platform: "YouTube",
      totalDuration: 600,
      completedDuration: 300,
      modules: [
        { id: 1, name: "Rutina despertar 15min", duration: 15, completed: true },
        { id: 2, name: "Flexibilidad espalda", duration: 20, completed: true },
        { id: 3, name: "Core y equilibrio", duration: 25, completed: false },
      ]
    }
  ],
  // Días del mes que has hecho deporte (cambia según tu progreso)
  sportDays: [1, 3, 5, 6, 8, 10, 12, 14, 15, 17, 19, 21],
  currentStreak: 5,
  longestStreak: 12,
  totalXP: 4850,
  level: 7,
  // Personaliza tus recompensas aquí
  rewards: [
    { id: 1, name: "Café especial", xpCost: 500, claimed: true, icon: "☕" },
    { id: 2, name: "Día de descanso guilt-free", xpCost: 1000, claimed: true, icon: "🛋️" },
    { id: 3, name: "Compra pequeña capricho", xpCost: 2000, claimed: false, icon: "🛍️" },
    { id: 4, name: "Cena especial", xpCost: 3500, claimed: false, icon: "🍽️" },
    { id: 5, name: "Gadget/Libro nuevo", xpCost: 5000, claimed: false, icon: "📦" },
    { id: 6, name: "Experiencia (escape room, spa...)", xpCost: 10000, claimed: false, icon: "🎯" },
  ],
  badges: [
    { id: 1, name: "Primera Sesión", description: "Completaste tu primera lección", earned: true, icon: "🎯" },
    { id: 2, name: "Semana Perfecta", description: "7 días consecutivos", earned: true, icon: "🔥" },
    { id: 3, name: "Curso Completado", description: "Terminaste un curso entero", earned: true, icon: "🎓" },
    { id: 4, name: "Atleta Digital", description: "20 días de deporte en un mes", earned: false, icon: "💪" },
    { id: 5, name: "Centurión", description: "100 horas totales", earned: false, icon: "⚔️" },
    { id: 6, name: "Polímata", description: "Cursos de 5 categorías distintas", earned: false, icon: "🧠" },
  ],
  // Datos de Garmin (ejemplo - personaliza con tus datos)
  garmin: {
    lastSync: new Date().toISOString(),
    connected: true,
    deviceName: "Garmin Fenix 7",
    today: {
      steps: 8432,
      stepsGoal: 10000,
      calories: 1847,
      caloriesGoal: 2200,
      activeMinutes: 45,
      activeMinutesGoal: 60,
    },
    heartRate: {
      resting: 58,
      current: 72,
    },
    sleep: {
      lastNight: {
        totalMinutes: 427,
        score: 78,
      },
    },
    bodyBattery: {
      current: 67,
    },
  }
};

// Categorías de formación
const categories = {
  ia: { name: "Inteligencia Artificial", color: "#8B5CF6", icon: Brain },
  copywriting: { name: "Copywriting", color: "#F59E0B", icon: BookOpen },
  crypto: { name: "Crypto & Web3", color: "#10B981", icon: TrendingUp },
  deporte: { name: "Deporte", color: "#EF4444", icon: Dumbbell },
  otros: { name: "Otros", color: "#6B7280", icon: FolderOpen }
};

const sourceIcons = {
  drive: FolderOpen,
  hotmart: Video,
  external: ExternalLink,
  youtube: Play
};

// ============================================
// COMPONENTE PRINCIPAL
// ============================================
export default function FormacionesTracker() {
  const [data, setData] = useState(initialData);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showRewardsModal, setShowRewardsModal] = useState(false);
  const [timerActive, setTimerActive] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [timerCourse, setTimerCourse] = useState(null);

  // Guardar datos en localStorage
  useEffect(() => {
    const saved = localStorage.getItem('formacionesData');
    if (saved) {
      try {
        setData(JSON.parse(saved));
      } catch (e) {
        console.log('Error loading saved data');
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('formacionesData', JSON.stringify(data));
  }, [data]);

  // Timer
  useEffect(() => {
    let interval;
    if (timerActive) {
      interval = setInterval(() => {
        setTimerSeconds(s => s + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timerActive]);

  // Funciones de utilidad
  const formatTime = (minutes) => {
    const hrs = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hrs > 0 ? `${hrs}h ${mins}m` : `${mins}m`;
  };

  const formatTimerTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getTotalStats = () => {
    const total = data.courses.reduce((acc, c) => acc + c.totalDuration, 0);
    const completed = data.courses.reduce((acc, c) => acc + c.completedDuration, 0);
    return { total, completed, percentage: Math.round((completed / total) * 100) };
  };

  const getSportStats = () => {
    const currentDay = new Date().getDate();
    const daysThisMonth = data.sportDays.filter(d => d <= currentDay).length;
    const totalMinutes = data.courses
      .filter(c => c.category === 'deporte')
      .reduce((acc, c) => acc + c.completedDuration, 0);
    return { 
      days: daysThisMonth, 
      goal: 18, 
      minutes: totalMinutes,
      percentage: Math.round((daysThisMonth / 18) * 100)
    };
  };

  const getXPForLevel = (level) => level * 1000;
  const getCurrentLevelProgress = () => {
    const currentLevelXP = getXPForLevel(data.level);
    const nextLevelXP = getXPForLevel(data.level + 1);
    const progressXP = data.totalXP - currentLevelXP;
    const neededXP = nextLevelXP - currentLevelXP;
    return Math.round((progressXP / neededXP) * 100);
  };

  const toggleModule = (courseId, moduleId) => {
    setData(prev => {
      const newData = {
        ...prev,
        courses: prev.courses.map(course => {
          if (course.id === courseId) {
            const updatedModules = course.modules.map(m => 
              m.id === moduleId ? { ...m, completed: !m.completed } : m
            );
            const completedDuration = updatedModules
              .filter(m => m.completed)
              .reduce((acc, m) => acc + m.duration, 0);
            
            // Añadir XP si se completa
            const module = course.modules.find(m => m.id === moduleId);
            const wasCompleted = module?.completed;
            
            return { ...course, modules: updatedModules, completedDuration };
          }
          return course;
        })
      };
      
      // Calcular XP ganado
      const course = prev.courses.find(c => c.id === courseId);
      const module = course?.modules.find(m => m.id === moduleId);
      if (module && !module.completed) {
        newData.totalXP = prev.totalXP + module.duration; // 1 XP por minuto
      }
      
      return newData;
    });
  };

  const claimReward = (rewardId) => {
    const reward = data.rewards.find(r => r.id === rewardId);
    if (reward && !reward.claimed && data.totalXP >= reward.xpCost) {
      setData(prev => ({
        ...prev,
        totalXP: prev.totalXP - reward.xpCost,
        rewards: prev.rewards.map(r => 
          r.id === rewardId ? { ...r, claimed: true } : r
        )
      }));
    }
  };

  // Componente Calendario
  const CalendarGrid = () => {
    const today = new Date();
    const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
    const firstDay = new Date(today.getFullYear(), today.getMonth(), 1).getDay();
    const days = [];
    const adjustedFirstDay = firstDay === 0 ? 6 : firstDay - 1;
    
    for (let i = 0; i < adjustedFirstDay; i++) {
      days.push(<div key={`empty-${i}`} className="w-8 h-8" />);
    }
    
    for (let day = 1; day <= daysInMonth; day++) {
      const isActive = data.sportDays.includes(day);
      const isToday = day === today.getDate();
      const isPast = day < today.getDate();
      
      days.push(
        <div
          key={day}
          onClick={() => {
            if (isPast || isToday) {
              setData(prev => ({
                ...prev,
                sportDays: isActive 
                  ? prev.sportDays.filter(d => d !== day)
                  : [...prev.sportDays, day].sort((a, b) => a - b)
              }));
            }
          }}
          className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-medium transition-all cursor-pointer
            ${isActive ? 'bg-gradient-to-br from-emerald-400 to-green-500 text-white shadow-lg shadow-emerald-500/30' : 
              isPast ? 'bg-slate-800/50 text-slate-500 hover:bg-slate-700/50' : 'bg-slate-800/30 text-slate-400'}
            ${isToday ? 'ring-2 ring-amber-400 ring-offset-2 ring-offset-slate-900' : ''}
          `}
        >
          {day}
        </div>
      );
    }
    
    return (
      <div className="grid grid-cols-7 gap-1.5">
        {['L', 'M', 'X', 'J', 'V', 'S', 'D'].map(d => (
          <div key={d} className="w-8 h-8 flex items-center justify-center text-xs text-slate-500 font-medium">
            {d}
          </div>
        ))}
        {days}
      </div>
    );
  };

  // Dashboard
  const Dashboard = () => {
    const stats = getTotalStats();
    const sportStats = getSportStats();
    const monthNames = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
    const currentMonth = monthNames[new Date().getMonth()];
    
    return (
      <div className="space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-violet-600/20 to-purple-600/20 backdrop-blur-sm rounded-2xl p-4 border border-violet-500/20">
            <div className="flex items-center gap-2 text-violet-300 mb-2">
              <Clock size={18} />
              <span className="text-sm font-medium">Tiempo Total</span>
            </div>
            <p className="text-2xl font-bold text-white">{formatTime(stats.completed)}</p>
            <p className="text-xs text-violet-300/70">de {formatTime(stats.total)}</p>
          </div>
          
          <div className="bg-gradient-to-br from-amber-600/20 to-orange-600/20 backdrop-blur-sm rounded-2xl p-4 border border-amber-500/20">
            <div className="flex items-center gap-2 text-amber-300 mb-2">
              <Flame size={18} />
              <span className="text-sm font-medium">Racha</span>
            </div>
            <p className="text-2xl font-bold text-white">{data.currentStreak} días</p>
            <p className="text-xs text-amber-300/70">Récord: {data.longestStreak}</p>
          </div>
          
          <div className="bg-gradient-to-br from-emerald-600/20 to-green-600/20 backdrop-blur-sm rounded-2xl p-4 border border-emerald-500/20">
            <div className="flex items-center gap-2 text-emerald-300 mb-2">
              <Dumbbell size={18} />
              <span className="text-sm font-medium">Deporte</span>
            </div>
            <p className="text-2xl font-bold text-white">{sportStats.days}/{sportStats.goal}</p>
            <p className="text-xs text-emerald-300/70">{formatTime(sportStats.minutes)}</p>
          </div>
          
          <div 
            onClick={() => setShowRewardsModal(true)}
            className="bg-gradient-to-br from-cyan-600/20 to-blue-600/20 backdrop-blur-sm rounded-2xl p-4 border border-cyan-500/20 cursor-pointer hover:border-cyan-400/40 transition-all"
          >
            <div className="flex items-center gap-2 text-cyan-300 mb-2">
              <Zap size={18} />
              <span className="text-sm font-medium">XP</span>
            </div>
            <p className="text-2xl font-bold text-white">{data.totalXP.toLocaleString()}</p>
            <p className="text-xs text-cyan-300/70 flex items-center gap-1">
              Canjear <ChevronRight size={12} />
            </p>
          </div>
        </div>

        {/* Nivel */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-5 border border-slate-700/50">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg shadow-amber-500/30">
                <span className="text-xl font-bold text-white">{data.level}</span>
              </div>
              <div>
                <p className="font-semibold text-white">Nivel {data.level}</p>
                <p className="text-sm text-slate-400">Aprendiz Avanzado</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-slate-400">Siguiente</p>
              <p className="font-semibold text-amber-400">{getXPForLevel(data.level + 1) - data.totalXP} XP</p>
            </div>
          </div>
          <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-amber-400 to-orange-500 rounded-full transition-all duration-500"
              style={{ width: `${getCurrentLevelProgress()}%` }}
            />
          </div>
        </div>

        {/* Garmin Quick Stats */}
        {data.garmin.connected && (
          <div className="bg-gradient-to-br from-cyan-600/10 to-blue-600/10 backdrop-blur-sm rounded-2xl p-4 border border-cyan-500/20">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-white flex items-center gap-2">
                <Watch size={18} className="text-cyan-400" />
                Garmin - Hoy
              </h3>
            </div>
            <div className="grid grid-cols-4 gap-2 text-center">
              <div>
                <Footprints size={18} className="text-blue-400 mx-auto mb-1" />
                <p className="text-sm font-bold text-white">{(data.garmin.today.steps / 1000).toFixed(1)}k</p>
                <p className="text-xs text-slate-400">pasos</p>
              </div>
              <div>
                <Heart size={18} className="text-red-400 mx-auto mb-1" />
                <p className="text-sm font-bold text-white">{data.garmin.heartRate.resting}</p>
                <p className="text-xs text-slate-400">FC</p>
              </div>
              <div>
                <Moon size={18} className="text-indigo-400 mx-auto mb-1" />
                <p className="text-sm font-bold text-white">{Math.floor(data.garmin.sleep.lastNight.totalMinutes / 60)}h</p>
                <p className="text-xs text-slate-400">sueño</p>
              </div>
              <div>
                <Battery size={18} className="text-green-400 mx-auto mb-1" />
                <p className="text-sm font-bold text-white">{data.garmin.bodyBattery.current}</p>
                <p className="text-xs text-slate-400">batería</p>
              </div>
            </div>
          </div>
        )}

        {/* Calendario */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-5 border border-slate-700/50">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-white flex items-center gap-2">
              <Calendar size={18} className="text-emerald-400" />
              Deporte - {currentMonth}
            </h3>
            <span className="text-sm px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300">
              {sportStats.percentage}%
            </span>
          </div>
          <CalendarGrid />
          <p className="text-xs text-slate-500 mt-3 text-center">Toca un día para marcar/desmarcar</p>
        </div>

        {/* Badges */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-5 border border-slate-700/50">
          <h3 className="font-semibold text-white flex items-center gap-2 mb-4">
            <Trophy size={18} className="text-amber-400" />
            Logros
          </h3>
          <div className="grid grid-cols-3 gap-3">
            {data.badges.map(badge => (
              <div 
                key={badge.id}
                className={`p-3 rounded-xl text-center transition-all ${
                  badge.earned 
                    ? 'bg-gradient-to-br from-amber-500/20 to-orange-500/20 border border-amber-500/30' 
                    : 'bg-slate-700/30 border border-slate-600/30 opacity-50'
                }`}
              >
                <span className="text-2xl">{badge.icon}</span>
                <p className="text-xs font-medium text-white mt-1 truncate">{badge.name}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Progreso por categoría */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-5 border border-slate-700/50">
          <h3 className="font-semibold text-white mb-4">Progreso por Categoría</h3>
          <div className="space-y-4">
            {Object.entries(categories).map(([key, cat]) => {
              const catCourses = data.courses.filter(c => c.category === key);
              if (catCourses.length === 0) return null;
              const total = catCourses.reduce((acc, c) => acc + c.totalDuration, 0);
              const completed = catCourses.reduce((acc, c) => acc + c.completedDuration, 0);
              const percentage = Math.round((completed / total) * 100);
              const Icon = cat.icon;
              
              return (
                <div key={key} className="flex items-center gap-4">
                  <div 
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${cat.color}20` }}
                  >
                    <Icon size={20} style={{ color: cat.color }} />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium text-white">{cat.name}</span>
                      <span className="text-sm text-slate-400">{formatTime(completed)}</span>
                    </div>
                    <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div 
                        className="h-full rounded-full transition-all duration-500"
                        style={{ width: `${percentage}%`, backgroundColor: cat.color }}
                      />
                    </div>
                  </div>
                  <span className="text-sm font-semibold w-12 text-right" style={{ color: cat.color }}>{percentage}%</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  // Cursos
  const Courses = () => {
    const [filter, setFilter] = useState('all');
    
    const filteredCourses = filter === 'all' 
      ? data.courses 
      : data.courses.filter(c => c.category === filter);

    return (
      <div className="space-y-6">
        {/* Filtros */}
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
              filter === 'all' 
                ? 'bg-white text-slate-900' 
                : 'bg-slate-800/50 text-slate-300 hover:bg-slate-700/50'
            }`}
          >
            Todos
          </button>
          {Object.entries(categories).map(([key, cat]) => {
            const hasItems = data.courses.some(c => c.category === key);
            if (!hasItems) return null;
            return (
              <button
                key={key}
                onClick={() => setFilter(key)}
                className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                  filter === key 
                    ? 'text-white' 
                    : 'bg-slate-800/50 text-slate-300 hover:bg-slate-700/50'
                }`}
                style={filter === key ? { backgroundColor: cat.color } : {}}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Lista de cursos */}
        <div className="space-y-4">
          {filteredCourses.map(course => {
            const percentage = Math.round((course.completedDuration / course.totalDuration) * 100);
            const cat = categories[course.category];
            const SourceIcon = sourceIcons[course.source] || FolderOpen;
            
            return (
              <div 
                key={course.id}
                onClick={() => setSelectedCourse(course)}
                className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-4 border border-slate-700/50 cursor-pointer hover:border-slate-600 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div 
                    className="w-14 h-14 rounded-xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: `${cat.color}20` }}
                  >
                    <cat.icon size={24} style={{ color: cat.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-white truncate">{course.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <SourceIcon size={14} className="text-slate-500" />
                      <span className="text-sm text-slate-400">{course.platform}</span>
                    </div>
                    <div className="mt-2">
                      <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                        <div 
                          className="h-full rounded-full transition-all"
                          style={{ width: `${percentage}%`, backgroundColor: cat.color }}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-lg font-bold" style={{ color: cat.color }}>{percentage}%</span>
                    <p className="text-xs text-slate-400">{formatTime(course.completedDuration)}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Botón añadir */}
        <button
          onClick={() => setShowAddModal(true)}
          className="w-full py-4 rounded-2xl border-2 border-dashed border-slate-600 text-slate-400 hover:border-violet-500 hover:text-violet-400 transition-all flex items-center justify-center gap-2"
        >
          <Plus size={20} />
          Añadir formación
        </button>
      </div>
    );
  };

  // Timer
  const TimerView = () => {
    return (
      <div className="space-y-6">
        <div className="bg-gradient-to-br from-violet-600/30 to-purple-600/30 backdrop-blur-sm rounded-3xl p-8 border border-violet-500/30 text-center">
          <p className="text-slate-300 mb-2">
            {timerCourse ? timerCourse.name : 'Selecciona un curso'}
          </p>
          <p className="text-6xl font-mono font-bold text-white mb-6">
            {formatTimerTime(timerSeconds)}
          </p>
          <div className="flex justify-center gap-4">
            {!timerActive ? (
              <button
                onClick={() => setTimerActive(true)}
                disabled={!timerCourse}
                className="px-8 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 text-white font-semibold flex items-center gap-2 disabled:opacity-50"
              >
                <Play size={20} />
                Iniciar
              </button>
            ) : (
              <button
                onClick={() => setTimerActive(false)}
                className="px-8 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold flex items-center gap-2"
              >
                <Pause size={20} />
                Pausar
              </button>
            )}
            {timerSeconds > 0 && (
              <button
                onClick={() => {
                  setTimerActive(false);
                  if (timerCourse) {
                    const minutesStudied = Math.floor(timerSeconds / 60);
                    setData(prev => ({
                      ...prev,
                      totalXP: prev.totalXP + minutesStudied
                    }));
                  }
                  setTimerSeconds(0);
                }}
                className="px-8 py-3 rounded-xl bg-slate-700 text-white font-semibold flex items-center gap-2"
              >
                <Check size={20} />
                Guardar
              </button>
            )}
          </div>
          {timerActive && (
            <p className="text-emerald-400 mt-4 flex items-center justify-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              +{Math.floor(timerSeconds / 60)} XP
            </p>
          )}
        </div>

        <div>
          <h3 className="font-semibold text-white mb-4">Seleccionar curso</h3>
          <div className="space-y-3">
            {data.courses.filter(c => c.completedDuration < c.totalDuration).map(course => {
              const cat = categories[course.category];
              const isSelected = timerCourse?.id === course.id;
              
              return (
                <button
                  key={course.id}
                  onClick={() => {
                    setTimerCourse(course);
                    setTimerSeconds(0);
                    setTimerActive(false);
                  }}
                  className={`w-full p-4 rounded-xl text-left transition-all flex items-center gap-3 ${
                    isSelected 
                      ? 'bg-violet-600/30 border border-violet-500' 
                      : 'bg-slate-800/50 border border-slate-700/50'
                  }`}
                >
                  <div 
                    className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                    style={{ backgroundColor: `${cat.color}20` }}
                  >
                    <cat.icon size={20} style={{ color: cat.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-white truncate">{course.name}</p>
                    <p className="text-sm text-slate-400">
                      {formatTime(course.totalDuration - course.completedDuration)} restantes
                    </p>
                  </div>
                  {isSelected && <Check size={20} className="text-violet-400" />}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  // Modal detalle curso
  const CourseDetailModal = () => {
    if (!selectedCourse) return null;
    const cat = categories[selectedCourse.category];
    const percentage = Math.round((selectedCourse.completedDuration / selectedCourse.totalDuration) * 100);

    return (
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center">
        <div className="bg-slate-900 rounded-t-3xl sm:rounded-3xl w-full sm:max-w-lg max-h-[85vh] overflow-hidden border-t sm:border border-slate-700">
          <div className="p-6" style={{ background: `linear-gradient(135deg, ${cat.color}30, ${cat.color}10)` }}>
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div 
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${cat.color}30` }}
                >
                  <cat.icon size={24} style={{ color: cat.color }} />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white">{selectedCourse.name}</h2>
                  <p className="text-sm text-slate-400">{selectedCourse.platform}</p>
                </div>
              </div>
              <button 
                onClick={() => setSelectedCourse(null)}
                className="p-2 rounded-lg hover:bg-slate-800/50 text-slate-400"
              >
                <X size={20} />
              </button>
            </div>
            <div className="mt-4">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-300">{percentage}% completado</span>
                <span className="text-slate-400">{formatTime(selectedCourse.completedDuration)} / {formatTime(selectedCourse.totalDuration)}</span>
              </div>
              <div className="h-2 bg-slate-800/50 rounded-full overflow-hidden">
                <div className="h-full rounded-full" style={{ width: `${percentage}%`, backgroundColor: cat.color }} />
              </div>
            </div>
          </div>
          
          <div className="p-6 overflow-y-auto max-h-[50vh]">
            <h3 className="font-semibold text-white mb-4">Módulos</h3>
            <div className="space-y-2">
              {selectedCourse.modules.map((module, idx) => (
                <button
                  key={module.id}
                  onClick={() => toggleModule(selectedCourse.id, module.id)}
                  className={`w-full p-4 rounded-xl text-left transition-all flex items-center gap-3 ${
                    module.completed 
                      ? 'bg-emerald-500/10 border border-emerald-500/30' 
                      : 'bg-slate-800/50 border border-slate-700/50'
                  }`}
                >
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                    module.completed ? 'bg-emerald-500 text-white' : 'bg-slate-700 text-slate-400'
                  }`}>
                    {module.completed ? <Check size={14} /> : <span className="text-xs">{idx + 1}</span>}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`font-medium truncate ${module.completed ? 'text-emerald-300' : 'text-white'}`}>
                      {module.name}
                    </p>
                  </div>
                  <span className="text-sm text-slate-400 shrink-0">{module.duration}min</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Modal recompensas
  const RewardsModal = () => {
    if (!showRewardsModal) return null;

    return (
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center">
        <div className="bg-slate-900 rounded-t-3xl sm:rounded-3xl w-full sm:max-w-lg max-h-[85vh] overflow-hidden border-t sm:border border-slate-700">
          <div className="p-6 border-b border-slate-700">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                  <Gift size={24} className="text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">Recompensas</h2>
                  <p className="text-sm text-amber-400">{data.totalXP.toLocaleString()} XP disponibles</p>
                </div>
              </div>
              <button 
                onClick={() => setShowRewardsModal(false)}
                className="p-2 rounded-lg hover:bg-slate-800/50 text-slate-400"
              >
                <X size={20} />
              </button>
            </div>
          </div>
          
          <div className="p-6 overflow-y-auto max-h-[60vh]">
            <div className="space-y-3">
              {data.rewards.map(reward => {
                const canClaim = data.totalXP >= reward.xpCost && !reward.claimed;
                
                return (
                  <div
                    key={reward.id}
                    className={`p-4 rounded-xl border transition-all ${
                      reward.claimed 
                        ? 'bg-emerald-500/10 border-emerald-500/30' 
                        : canClaim
                          ? 'bg-amber-500/10 border-amber-500/30'
                          : 'bg-slate-800/50 border-slate-700/50 opacity-60'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-3xl">{reward.icon}</span>
                      <div className="flex-1">
                        <p className={`font-semibold ${reward.claimed ? 'text-emerald-300' : 'text-white'}`}>
                          {reward.name}
                        </p>
                        <p className="text-sm text-amber-400">{reward.xpCost.toLocaleString()} XP</p>
                      </div>
                      {reward.claimed ? (
                        <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-sm">
                          ✓ Canjeado
                        </span>
                      ) : (
                        <button
                          onClick={() => claimReward(reward.id)}
                          disabled={!canClaim}
                          className={`px-4 py-2 rounded-xl font-semibold text-sm ${
                            canClaim 
                              ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white' 
                              : 'bg-slate-700 text-slate-400'
                          }`}
                        >
                          Canjear
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Modal añadir curso
  const AddCourseModal = () => {
    const [name, setName] = useState('');
    const [category, setCategory] = useState('');
    const [source, setSource] = useState('');
    const [duration, setDuration] = useState('');

    const handleAdd = () => {
      if (!name || !category || !source || !duration) return;
      
      const newCourse = {
        id: Date.now(),
        name,
        category,
        source,
        platform: source === 'drive' ? 'Google Drive' : 
                  source === 'hotmart' ? 'Hotmart' : 
                  source === 'youtube' ? 'YouTube' : 'Plataforma externa',
        totalDuration: parseInt(duration),
        completedDuration: 0,
        modules: [{ id: 1, name: "Contenido completo", duration: parseInt(duration), completed: false }]
      };
      
      setData(prev => ({
        ...prev,
        courses: [...prev.courses, newCourse]
      }));
      
      setShowAddModal(false);
    };

    if (!showAddModal) return null;

    return (
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center">
        <div className="bg-slate-900 rounded-t-3xl sm:rounded-3xl w-full sm:max-w-lg border-t sm:border border-slate-700">
          <div className="p-6 border-b border-slate-700">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-white">Añadir Formación</h2>
              <button 
                onClick={() => setShowAddModal(false)}
                className="p-2 rounded-lg hover:bg-slate-800/50 text-slate-400"
              >
                <X size={20} />
              </button>
            </div>
          </div>
          
          <div className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Nombre</label>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ej: Masterclass de Python"
                className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-violet-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Categoría</label>
              <div className="grid grid-cols-2 gap-2">
                {Object.entries(categories).map(([key, cat]) => (
                  <button
                    key={key}
                    onClick={() => setCategory(key)}
                    className={`p-3 rounded-xl border text-left flex items-center gap-2 text-sm ${
                      category === key 
                        ? 'border-violet-500 bg-violet-500/20 text-white' 
                        : 'bg-slate-800 border-slate-700 text-slate-300'
                    }`}
                  >
                    <cat.icon size={16} style={{ color: cat.color }} />
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Fuente</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'drive', label: 'Google Drive', icon: FolderOpen },
                  { id: 'hotmart', label: 'Hotmart', icon: Video },
                  { id: 'external', label: 'Otra plataforma', icon: ExternalLink },
                  { id: 'youtube', label: 'YouTube', icon: Play },
                ].map(s => (
                  <button
                    key={s.id}
                    onClick={() => setSource(s.id)}
                    className={`p-3 rounded-xl border text-left flex items-center gap-2 text-sm ${
                      source === s.id 
                        ? 'border-violet-500 bg-violet-500/20 text-white' 
                        : 'bg-slate-800 border-slate-700 text-slate-300'
                    }`}
                  >
                    <s.icon size={16} />
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Duración (minutos)</label>
              <input 
                type="number" 
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="Ej: 480"
                className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-violet-500"
              />
            </div>
            
            <button 
              onClick={handleAdd}
              disabled={!name || !category || !source || !duration}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 text-white font-semibold disabled:opacity-50"
            >
              Añadir
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative max-w-lg mx-auto px-4 py-6 pb-24">
        {/* Header */}
        <header className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">
              FormacionesTracker
            </h1>
            <p className="text-slate-400 text-sm">Tu progreso, tus premios</p>
          </div>
          <button 
            onClick={() => setShowRewardsModal(true)}
            className="p-2 rounded-xl bg-slate-800/50 text-amber-400 hover:bg-slate-700/50"
          >
            <Gift size={20} />
          </button>
        </header>

        {/* Tab Content */}
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'courses' && <Courses />}
        {activeTab === 'timer' && <TimerView />}
      </div>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-slate-900/95 backdrop-blur-xl border-t border-slate-800 safe-area-pb">
        <div className="max-w-lg mx-auto flex justify-around py-3">
          {[
            { id: 'dashboard', icon: Target, label: 'Dashboard' },
            { id: 'courses', icon: BookOpen, label: 'Cursos' },
            { id: 'timer', icon: Timer, label: 'Sesión' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center gap-1 px-6 py-2 rounded-xl transition-all ${
                activeTab === tab.id 
                  ? 'text-violet-400' 
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              <tab.icon size={22} />
              <span className="text-xs font-medium">{tab.label}</span>
            </button>
          ))}
        </div>
      </nav>

      {/* Modals */}
      <CourseDetailModal />
      <RewardsModal />
      <AddCourseModal />
    </div>
  );
}
