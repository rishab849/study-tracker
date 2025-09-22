// src/App.js
import React, { useState, useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import Confetti from 'react-confetti';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';

// Hardcoded data structure
const initialData = {
  GS1: {
    name: 'GS1',
    subjects: {
      Essay: {
        name: 'Essay',
        chapters: {
          'Introduction & different themes': { total: 5, completed: 0 },
          'Crux, Information, Implication, Inference & Assumption Based Questions': { total: 10, completed: 0 }
        }
      }
    }
  },
  GS2: {
    name: 'GS2',
    subjects: {
      Geography: {
        name: 'Geography',
        chapters: {
          'Physical Geography': { total: 41, completed: 0 },
          'Indian Geography': { total: 13, completed: 0 },
          'Economic Geography': { total: 8, completed: 0 }
        }
      },
      'Art and Culture': {
        name: 'Art and Culture',
        chapters: {
          'Ch 01: Introduction': { total: 1, completed: 0 },
          'Ch 02: Philosophy and Religion': { total: 8, completed: 0 },
          'Ch 03: Architecture': { total: 9, completed: 0 },
          'Ch 04: Indian Paintings': { total: 2, completed: 0 },
          'Ch 05: Indo-Islamic Architecture': { total: 2, completed: 0 },
          'Ch 06: Arts Forms': { total: 4, completed: 0 },
          'Ch 07: Indian Language & Literature': { total: 1, completed: 0 }
        }
      },
      'Pre History': {
        name: 'Pre History',
        chapters: {
          'Ancient History': { total: 27, completed: 0 },
          'Medieval History': { total: 17, completed: 0 }
        }
      },
      'Modern History & Freedom struggle': {
        name: 'Modern History & Freedom struggle',
        chapters: {
          'Ch 01: Introduction': { total: 1, completed: 0 },
          'Ch 02: 18th Century India': { total: 19, completed: 0 },
          'Ch 03: British Policies in India till 1857': { total: 4, completed: 0 },
          'Ch 04: Rising Resentment Against British Rule': { total: 4, completed: 0 },
          'Ch 05: Socio-Religious Reform Movement': { total: 4, completed: 0 },
          'Ch 06: Political Awakening & Moderate Era': { total: 6, completed: 0 },
          'Ch 07: Era of Mass Nationalism': { total: 7, completed: 0 }
        }
      },
      History: {
        name: 'History',
        chapters: {
          'Post-Independence': { total: 7, completed: 0 },
          'World history': { total: 19, completed: 0 }
        }
      },
      'Indian Society': {
        name: 'Indian Society',
        chapters: {
          'Introduction': { total: 1, completed: 0 },
          'Ch 02: Basic Concepts of Indian Polity': { total: 26, completed: 0 }
        }
      }
    }
  },
  GS3: {
    name: 'GS3',
    subjects: {
      Polity: {
        name: 'Polity',
        chapters: {
          'Introduction': { total: 2, completed: 0 },
          'Ch 02: Basic Concepts of Indian Polity': { total: 2, completed: 0 },
          'Ch 03: Nature of Indian Constitution': { total: 1, completed: 0 },
          'Ch 04: Preamble to Indian Constitution': { total: 2, completed: 0 },
          'Ch 05: Fundamental Rights': { total: 22, completed: 0 },
          'Ch 06: DPSP & Fundamental Duties': { total: 3, completed: 0 },
          'Ch 07: Union Executive': { total: 12, completed: 0 },
          'Ch 08: Union Legislature': { total: 3, completed: 0 },
          'Ch 09: Parliament': { total: 2, completed: 0 },
          'Ch 10: Union Parliament': { total: 5, completed: 0 },
          'Ch 11: Judiciary': { total: 8, completed: 0 },
          'Ch 12: State Executive': { total: 1, completed: 0 },
          'Ch 13: Centre State Relations': { total: 1, completed: 0 },
          'Ch 14: Panchayat Raj Institutions & Local Bodies': { total: 2, completed: 0 },
          'Ch 15: Schedule V & VI Areas, Cooperative Societies': { total: 1, completed: 0 },
          'Ch 16: Constitutional and Non-Constitutional Bodies': { total: 3, completed: 0 },
          'Ch 17: Miscellaneous': { total: 2, completed: 0 }
        }
      },
      Governance: {
        name: 'Governance',
        chapters: {
          'Policies, Development, Issues & Roles': { total: 13, completed: 0 }
        }
      },
      'International Relations': {
        name: 'International Relations',
        chapters: {
          'Relations, Policies & Institutions 1': { total: 16, completed: 0 },
          'Relations, Policies & Institutions 2': { total: 5, completed: 0 }
        }
      }
    }
  },
  GS4: {
    name: 'GS4',
    subjects: {
      'Indian Economy & Bio-diversity': {
        name: 'Indian Economy & Bio-diversity',
        chapters: {
          'Ch 01: Introduction': { total: 1, completed: 0 },
          'Ch 02: National Income & GDP': { total: 4, completed: 0 },
          'Ch 03: Reserve Bank of India': { total: 4, completed: 0 },
          'Ch 04: Commercial Banking in India': { total: 7, completed: 0 },
          'Ch 05: Government Budgeting': { total: 8, completed: 0 },
          'Ch 06: Inflation': { total: 1, completed: 0 },
          'Ch 07: Capital Market': { total: 4, completed: 0 },
          'Ch 08: External Sector': { total: 6, completed: 0 },
          'Ch 09: Unemployment & Poverty': { total: 4, completed: 0 },
          'Ch 10: International Organisations': { total: 5, completed: 0 },
          'Ch 11: Industry': { total: 4, completed: 0 },
          'Ch 12: Land Reforms': { total: 1, completed: 0 },
          'Ch 13: Subsidies': { total: 3, completed: 0 },
          'Ch 14: Food Processing Industry': { total: 3, completed: 0 },
          'Ch 15: Infrastructure': { total: 1, completed: 0 },
          'Investment Models': { total: 2, completed: 0 }
        }
      },
      'Science and Technology': {
        name: 'Science and Technology',
        chapters: {
          'Ch 01: General Biology': { total: 6, completed: 0 },
          'Ch 02: Biotechnology': { total: 6, completed: 0 },
          'Ch 03: Information Technology': { total: 6, completed: 0 },
          'Ch 04: Computers': { total: 2, completed: 0 },
          'Ch 05: Robotics': { total: 1, completed: 0 },
          'Ch 06: Space Technology': { total: 6, completed: 0 },
          'Ch 07: Nanotechnology': { total: 2, completed: 0 },
          'Ch 08: Miscellaneous Topics': { total: 2, completed: 0 },
          'Ch 09: Defence Technology': { total: 1, completed: 0 },
          'Ch 10: Nuclear Energy': { total: 1, completed: 0 },
          'Ch 11: Intellectual Property Rights': { total: 1, completed: 0 }
        }
      },
      Environment: {
        name: 'Environment',
        chapters: {
          'Conservation, Degradation & Impact': { total: 28, completed: 0 }
        }
      },
      'Disaster Management': {
        name: 'Disaster Management',
        chapters: {
          'Classification & Management': { total: 7, completed: 0 }
        }
      },
      'Internal Security': {
        name: 'Internal Security',
        chapters: {
          'Development, Challenges & Mandates': { total: 18, completed: 0 }
        }
      }
    }
  },
  GS5: {
    name: 'GS5',
    subjects: {
      Ethics: {
        name: 'Ethics',
        chapters: {
          'Ch 01: Ethics & Human Interface': { total: 6, completed: 0 },
          'Ch 02: Aptitude & Foundational Values for Civil Service': { total: 4, completed: 0 },
          'Ch 03: Ethics in Public Administration': { total: 3, completed: 0 },
          'Ch 04: Case Studies': { total: 5, completed: 0 },
          'Ch 05: Attitude': { total: 3, completed: 0 },
          'Ch 06: Emotional Intelligence': { total: 2, completed: 0 },
          'Ch 07: Moral Philosophy': { total: 8, completed: 0 },
          'Ch 08: Public/Civil Service Values and Ethics in Public Administration': { total: 7, completed: 0 },
          'Ch 09: Probity in Governance': { total: 4, completed: 0 }
        }
      },
      Reasoning: {
        name: 'Reasoning',
        chapters: {
          'Logical & Analytical Reasoning': { total: 22, completed: 0 }
        }
      }
    }
  },
  'GS6&7': {
    name: 'GS6&7',
    subjects: {
      Sociology: {
        name: 'Sociology',
        chapters: {
          'Total': { total: 150, completed: 0 }
        }
      }
    }
  }
};

// Encouragement messages
const encouragementMessages = [
  "You're absolutely killing it, sweetheart! Another chapter done! ❤️",
  "Wow, my love, you're unstoppable! Keep shining! 🌟",
  "I'm so proud of you, darling! You're making amazing progress! 😘",
  "Fantastic work, my star! You're one step closer to your goals! 💪",
  "You’ve got this, love! Your hard work is paying off! 🥰",
  "Amazing effort! You're turning dreams into reality! ✨",
  "Keep going, beautiful! Every lecture counts! 💖",
  "You're a rockstar! Celebrate this win! 🎉"
];

function App() {
  const [data, setData] = useState(initialData);
  const [totalLectures, setTotalLectures] = useState(0);
  const [completedLectures, setCompletedLectures] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [dailyGoal, setDailyGoal] = useState(10); // Default daily goal
  const [todaysCompleted, setTodaysCompleted] = useState(0);
  const currentDate = new Date().toDateString(); // Removed setCurrentDate

  useEffect(() => {
    // Load from localStorage
    try {
      const savedData = localStorage.getItem('studyProgress');
      if (savedData) {
        setData(JSON.parse(savedData));
      }
      const savedGoal = localStorage.getItem('dailyGoal');
      if (savedGoal) {
        setDailyGoal(parseInt(savedGoal, 10));
      }
      const savedTodaysCompleted = localStorage.getItem('todaysCompleted');
      const savedDate = localStorage.getItem('lastDate');
      if (savedDate === currentDate && savedTodaysCompleted) {
        setTodaysCompleted(parseInt(savedTodaysCompleted, 10));
      } else {
        setTodaysCompleted(0);
      }
    } catch (error) {
      console.error('Error loading from localStorage:', error);
      toast.error('Failed to load progress. Starting fresh.');
    }
  }, []); // Empty dependency array since currentDate is not state

  useEffect(() => {
    // Save to localStorage
    try {
      localStorage.setItem('studyProgress', JSON.stringify(data));
      localStorage.setItem('dailyGoal', dailyGoal.toString());
      localStorage.setItem('todaysCompleted', todaysCompleted.toString());
      localStorage.setItem('lastDate', currentDate);
    } catch (error) {
      console.error('Error saving to localStorage:', error);
      toast.error('Failed to save progress. Storage may be full.');
    }

    // Calculate totals
    let total = 0;
    let completed = 0;
    Object.values(data).forEach(paper => {
      Object.values(paper.subjects).forEach(subject => {
        Object.values(subject.chapters).forEach(chapter => {
          total += chapter.total;
          completed += chapter.completed;
        });
      });
    });
    setTotalLectures(total);
    setCompletedLectures(completed);

    // Check if daily goal is met
    if (todaysCompleted >= dailyGoal && todaysCompleted - (completed - todaysCompleted) >= dailyGoal) {
      toast.success('Daily goal achieved! Great job today! 🎊');
    }
  }, [data, dailyGoal, todaysCompleted]); // Removed currentDate from dependencies

  const updateProgress = (paperKey, subjectKey, chapterKey, newCompleted) => {
    setData(prevData => {
      const newData = { ...prevData };
      const chapter = newData[paperKey].subjects[subjectKey].chapters[chapterKey];
      const oldCompleted = chapter.completed;
      const delta = newCompleted - oldCompleted;
      chapter.completed = Math.max(0, Math.min(chapter.total, newCompleted));

      if (delta > 0) {
        setTodaysCompleted(prev => prev + delta);
      }

      if (chapter.completed === chapter.total && oldCompleted < chapter.total) {
        const message = encouragementMessages[Math.floor(Math.random() * encouragementMessages.length)];
        toast.success(message);
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 5000); // Confetti for 5 seconds
      }

      return newData;
    });
  };

  const resetProgress = () => {
    if (window.confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
      localStorage.removeItem('studyProgress');
      setData(initialData);
      setTodaysCompleted(0);
      toast.info('Progress reset successfully!');
    }
  };

  const exportProgress = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'study-progress.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const importProgress = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const importedData = JSON.parse(e.target.result);
          setData(importedData);
          toast.success('Progress imported successfully!');
        } catch (error) {
          toast.error('Invalid file format.');
        }
      };
      reader.readAsText(file);
    }
  };

  const getProgressPercentage = (completed, total) => {
    return total > 0 ? ((completed / total) * 100).toFixed(2) : 0;
  };

  // Calculate per-paper progress
  const getPaperProgress = (paper) => {
    let paperTotal = 0;
    let paperCompleted = 0;
    Object.values(paper.subjects).forEach(subject => {
      Object.values(subject.chapters).forEach(chapter => {
        paperTotal += chapter.total;
        paperCompleted += chapter.completed;
      });
    });
    return { completed: paperCompleted, total: paperTotal };
  };

  // Filter data based on search term
  const filteredData = Object.fromEntries(
    Object.entries(data).map(([paperKey, paper]) => [
      paperKey,
      {
        ...paper,
        subjects: Object.fromEntries(
          Object.entries(paper.subjects).map(([subjectKey, subject]) => [
            subjectKey,
            {
              ...subject,
              chapters: Object.fromEntries(
                Object.entries(subject.chapters).filter(([chapterKey]) =>
                  chapterKey.toLowerCase().includes(searchTerm.toLowerCase())
                )
              )
            }
          ]).filter(([, subject]) => Object.keys(subject.chapters).length > 0)
        )
      }
    ]).filter(([, paper]) => Object.keys(paper.subjects).length > 0)
  );

  return (
    <div className="App">
      {showConfetti && <Confetti />}
      <header className="App-header">
        <h1>Study Progress Tracker ❤️</h1>
        <p>Hey love, you're doing amazing! Overall: {completedLectures}/{totalLectures} ({getProgressPercentage(completedLectures, totalLectures)}%)</p>
        <progress value={completedLectures} max={totalLectures}></progress>
        <div className="daily-goal">
          <label>Daily Goal (lectures):</label>
          <input
            type="number"
            min="1"
            value={dailyGoal}
            onChange={(e) => setDailyGoal(Math.max(1, parseInt(e.target.value) || 1))}
          />
          <p>Today's Progress: {todaysCompleted}/{dailyGoal} ({getProgressPercentage(todaysCompleted, dailyGoal)}%)</p>
          <progress value={todaysCompleted} max={dailyGoal}></progress>
        </div>
        <div className="controls">
          <input
            type="text"
            placeholder="Search chapters..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <button onClick={resetProgress}>Reset Progress</button>
          <button onClick={exportProgress}>Export Progress</button>
          <label className="import-button">
            Import Progress
            <input type="file" accept=".json" onChange={importProgress} hidden />
          </label>
        </div>
      </header>
      <main>
        {Object.entries(filteredData).map(([paperKey, paper]) => {
          const paperProg = getPaperProgress(paper);
          return (
            <div key={paperKey} className="paper">
              <h2>{paper.name} - {paperProg.completed}/{paperProg.total} ({getProgressPercentage(paperProg.completed, paperProg.total)}%)</h2>
              <progress value={paperProg.completed} max={paperProg.total} className="paper-progress"></progress>
              {Object.entries(paper.subjects).map(([subjectKey, subject]) => {
                let subjectTotal = 0;
                let subjectCompleted = 0;
                Object.values(subject.chapters).forEach(chapter => {
                  subjectTotal += chapter.total;
                  subjectCompleted += chapter.completed;
                });
                return (
                  <div key={subjectKey} className="subject">
                    <h3>{subject.name} - {subjectCompleted}/{subjectTotal} ({getProgressPercentage(subjectCompleted, subjectTotal)}%)</h3>
                    <progress value={subjectCompleted} max={subjectTotal}></progress>
                    <ul>
                      {Object.entries(subject.chapters).map(([chapterKey, chapter]) => (
                        <li key={chapterKey} className="chapter">
                          <span>{chapterKey} ({chapter.completed}/{chapter.total}) - {getProgressPercentage(chapter.completed, chapter.total)}%</span>
                          <input
                            type="number"
                            min="0"
                            max={chapter.total}
                            value={chapter.completed}
                            onChange={(e) => updateProgress(paperKey, subjectKey, chapterKey, parseInt(e.target.value) || 0)}
                          />
                          <progress value={chapter.completed} max={chapter.total}></progress>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          );
        })}
        {Object.keys(filteredData).length === 0 && <p>No results found for "{searchTerm}".</p>}
      </main>
      <ToastContainer position="top-center" autoClose={5000} />
    </div>
  );
}

export default App;