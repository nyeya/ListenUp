// Data persistence service for local storage and data export
class DataService {
  constructor() {
    this.storageKey = 'listenup_data';
    this.initializeStorage();
  }

  initializeStorage() {
    const existingData = this.getAllData();
    if (!existingData) {
      const initialData = {
        user: {
          name: '',
          joinDate: new Date().toISOString(),
          preferences: {
            theme: 'light',
            notifications: true,
            reminderTime: '09:00'
          }
        },
        conversations: [],
        moods: [],
        journalEntries: [],
        exercises: {
          completed: [],
          favorites: [],
          progress: {}
        },
        goals: [],
        achievements: [],
        analytics: {
          totalSessions: 0,
          totalMinutes: 0,
          streaks: {
            current: 0,
            longest: 0
          }
        }
      };
      this.saveData(initialData);
    }
  }

  getAllData() {
    try {
      const data = localStorage.getItem(this.storageKey);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return null;
    }
  }

  saveData(data) {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(data));
      return true;
    } catch (error) {
      console.error('Error saving to localStorage:', error);
      return false;
    }
  }

  updateData(path, value) {
    const data = this.getAllData();
    if (!data) return false;

    const pathArray = path.split('.');
    let current = data;
    
    for (let i = 0; i < pathArray.length - 1; i++) {
      if (!current[pathArray[i]]) {
        current[pathArray[i]] = {};
      }
      current = current[pathArray[i]];
    }
    
    current[pathArray[pathArray.length - 1]] = value;
    return this.saveData(data);
  }

  // Mood tracking
  saveMood(moodData) {
    const data = this.getAllData();
    if (!data) return false;

    const moodEntry = {
      id: Date.now(),
      mood: moodData.mood,
      intensity: moodData.intensity || 5,
      notes: moodData.notes || '',
      timestamp: new Date().toISOString(),
      triggers: moodData.triggers || [],
      activities: moodData.activities || []
    };

    data.moods.push(moodEntry);
    
    // Keep only last 365 entries
    if (data.moods.length > 365) {
      data.moods = data.moods.slice(-365);
    }

    return this.saveData(data);
  }

  getMoods(days = 30) {
    const data = this.getAllData();
    if (!data || !data.moods) return [];

    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);

    return data.moods
      .filter(mood => new Date(mood.timestamp) >= cutoffDate)
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  }

  // Journal entries
  saveJournalEntry(entry) {
    const data = this.getAllData();
    if (!data) return false;

    const journalEntry = {
      id: Date.now(),
      title: entry.title || '',
      content: entry.content,
      mood: entry.mood || 'neutral',
      tags: entry.tags || [],
      timestamp: new Date().toISOString(),
      isPrivate: entry.isPrivate || false
    };

    data.journalEntries.push(journalEntry);
    
    // Keep only last 500 entries
    if (data.journalEntries.length > 500) {
      data.journalEntries = data.journalEntries.slice(-500);
    }

    return this.saveData(data);
  }

  getJournalEntries(limit = 50) {
    const data = this.getAllData();
    if (!data || !data.journalEntries) return [];

    return data.journalEntries
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
      .slice(0, limit);
  }

  // Conversations
  saveConversation(conversation) {
    const data = this.getAllData();
    if (!data) return false;

    const conversationEntry = {
      id: Date.now(),
      messages: conversation.messages,
      summary: conversation.summary || '',
      emotions: conversation.emotions || [],
      insights: conversation.insights || {},
      timestamp: new Date().toISOString(),
      duration: conversation.duration || 0
    };

    data.conversations.push(conversationEntry);
    
    // Keep only last 100 conversations
    if (data.conversations.length > 100) {
      data.conversations = data.conversations.slice(-100);
    }

    // Update analytics
    data.analytics.totalSessions++;
    data.analytics.totalMinutes += Math.round(conversation.duration / 60000) || 0;

    return this.saveData(data);
  }

  getConversations(limit = 20) {
    const data = this.getAllData();
    if (!data || !data.conversations) return [];

    return data.conversations
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
      .slice(0, limit);
  }

  // Exercise tracking
  completeExercise(exerciseId, duration, rating) {
    const data = this.getAllData();
    if (!data) return false;

    const exerciseEntry = {
      id: Date.now(),
      exerciseId,
      duration,
      rating,
      timestamp: new Date().toISOString()
    };

    data.exercises.completed.push(exerciseEntry);
    
    // Update progress
    if (!data.exercises.progress[exerciseId]) {
      data.exercises.progress[exerciseId] = {
        totalSessions: 0,
        totalDuration: 0,
        averageRating: 0,
        lastCompleted: null
      };
    }

    const progress = data.exercises.progress[exerciseId];
    progress.totalSessions++;
    progress.totalDuration += duration;
    progress.averageRating = ((progress.averageRating * (progress.totalSessions - 1)) + rating) / progress.totalSessions;
    progress.lastCompleted = new Date().toISOString();

    return this.saveData(data);
  }

  getExerciseProgress(exerciseId) {
    const data = this.getAllData();
    if (!data || !data.exercises.progress[exerciseId]) return null;

    return data.exercises.progress[exerciseId];
  }

  // Goals
  createGoal(goalData) {
    const data = this.getAllData();
    if (!data) return false;

    const goal = {
      id: Date.now(),
      title: goalData.title,
      description: goalData.description || '',
      category: goalData.category || 'general',
      targetValue: goalData.targetValue || 1,
      currentValue: 0,
      unit: goalData.unit || 'times',
      deadline: goalData.deadline || null,
      isCompleted: false,
      createdAt: new Date().toISOString(),
      completedAt: null
    };

    data.goals.push(goal);
    return this.saveData(data);
  }

  updateGoalProgress(goalId, increment = 1) {
    const data = this.getAllData();
    if (!data) return false;

    const goal = data.goals.find(g => g.id === goalId);
    if (!goal) return false;

    goal.currentValue += increment;
    
    if (goal.currentValue >= goal.targetValue && !goal.isCompleted) {
      goal.isCompleted = true;
      goal.completedAt = new Date().toISOString();
      
      // Add achievement
      this.addAchievement({
        type: 'goal_completed',
        title: `Goal Achieved: ${goal.title}`,
        description: `You successfully completed your goal!`,
        goalId: goal.id
      });
    }

    return this.saveData(data);
  }

  // Achievements
  addAchievement(achievement) {
    const data = this.getAllData();
    if (!data) return false;

    const achievementEntry = {
      id: Date.now(),
      type: achievement.type,
      title: achievement.title,
      description: achievement.description,
      icon: achievement.icon || '🏆',
      timestamp: new Date().toISOString(),
      metadata: achievement.metadata || {}
    };

    data.achievements.push(achievementEntry);
    return this.saveData(data);
  }

  // Analytics
  getAnalytics() {
    const data = this.getAllData();
    if (!data) return null;

    const now = new Date();
    const thirtyDaysAgo = new Date(now.getTime() - (30 * 24 * 60 * 60 * 1000));
    const sevenDaysAgo = new Date(now.getTime() - (7 * 24 * 60 * 60 * 1000));

    // Calculate mood trends
    const recentMoods = this.getMoods(30);
    const weeklyMoods = recentMoods.filter(m => new Date(m.timestamp) >= sevenDaysAgo);
    
    const moodTrend = this.calculateMoodTrend(recentMoods);
    const weeklyAverage = this.calculateAverageMood(weeklyMoods);

    // Calculate streaks
    const moodStreak = this.calculateMoodStreak();

    return {
      ...data.analytics,
      moodTrend,
      weeklyAverage,
      moodStreak,
      totalGoals: data.goals.length,
      completedGoals: data.goals.filter(g => g.isCompleted).length,
      totalAchievements: data.achievements.length,
      recentActivity: {
        conversations: data.conversations.filter(c => new Date(c.timestamp) >= sevenDaysAgo).length,
        journalEntries: data.journalEntries.filter(j => new Date(j.timestamp) >= sevenDaysAgo).length,
        exercisesCompleted: data.exercises.completed.filter(e => new Date(e.timestamp) >= sevenDaysAgo).length
      }
    };
  }

  calculateMoodTrend(moods) {
    if (moods.length < 2) return 'stable';
    
    const recent = moods.slice(0, 7);
    const older = moods.slice(7, 14);
    
    const recentAvg = recent.reduce((sum, m) => sum + m.intensity, 0) / recent.length;
    const olderAvg = older.reduce((sum, m) => sum + m.intensity, 0) / older.length;
    
    const difference = recentAvg - olderAvg;
    
    if (difference > 0.5) return 'improving';
    if (difference < -0.5) return 'declining';
    return 'stable';
  }

  calculateAverageMood(moods) {
    if (moods.length === 0) return 0;
    return moods.reduce((sum, m) => sum + m.intensity, 0) / moods.length;
  }

  calculateMoodStreak() {
    const moods = this.getMoods(365);
    if (moods.length === 0) return 0;

    let streak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < moods.length; i++) {
      const moodDate = new Date(moods[i].timestamp);
      moodDate.setHours(0, 0, 0, 0);
      
      const daysDiff = Math.floor((today - moodDate) / (1000 * 60 * 60 * 24));
      
      if (daysDiff === streak) {
        streak++;
      } else {
        break;
      }
    }

    return streak;
  }

  // Data export
  exportData(format = 'json') {
    const data = this.getAllData();
    if (!data) return null;

    const exportData = {
      ...data,
      exportedAt: new Date().toISOString(),
      version: '1.0'
    };

    if (format === 'json') {
      return JSON.stringify(exportData, null, 2);
    }

    // Could add CSV export here
    return exportData;
  }

  // Data import
  importData(importedData) {
    try {
      const data = typeof importedData === 'string' ? JSON.parse(importedData) : importedData;
      
      // Validate data structure
      if (!data.user || !data.conversations || !data.moods) {
        throw new Error('Invalid data format');
      }

      return this.saveData(data);
    } catch (error) {
      console.error('Error importing data:', error);
      return false;
    }
  }

  // Clear all data
  clearAllData() {
    try {
      localStorage.removeItem(this.storageKey);
      this.initializeStorage();
      return true;
    } catch (error) {
      console.error('Error clearing data:', error);
      return false;
    }
  }
}

export default new DataService();
