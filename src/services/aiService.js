/* ============================================
   CivicAI - AI Service (Google Gemini Integration)
   NLP Classification & Live Conversational Assistant
   ============================================ */

import { COMPLAINT_CATEGORIES, DEPARTMENTS } from './mockData';

// User's Gemini API key loaded from environment variable
const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY || '';

// Keyword-based NLP classification (used as robust local fallback)
const CATEGORY_KEYWORDS = {
  pothole: ['pothole', 'pot hole', 'hole in road', 'road hole', 'crater', 'road damage', 'asphalt', 'broken road surface'],
  garbage: ['garbage', 'waste', 'trash', 'rubbish', 'litter', 'dump', 'debris', 'filth', 'dirty', 'unclean', 'stink', 'smell', 'pile'],
  water_leak: ['water leak', 'pipe burst', 'pipeline', 'water supply', 'leaking', 'flooding', 'water waste', 'broken pipe', 'water flow', 'pipe break'],
  drainage: ['drain', 'drainage', 'sewage', 'sewer', 'clog', 'overflow', 'storm water', 'blocked drain', 'waterlog', 'stagnant'],
  streetlight: ['streetlight', 'street light', 'light pole', 'lamp post', 'dark road', 'no light', 'bulb', 'lighting', 'electric pole'],
  road_damage: ['road damage', 'broken road', 'crack', 'uneven road', 'bumpy', 'road repair', 'pavement', 'surface damage'],
  traffic_signal: ['traffic signal', 'traffic light', 'signal', 'red light', 'green light', 'junction', 'intersection', 'signal failure'],
  illegal_dump: ['illegal dump', 'illegal dumping', 'unauthorized', 'construction waste', 'debris dump'],
  fallen_tree: ['fallen tree', 'tree fall', 'uprooted', 'branch', 'tree block', 'tree damage'],
  noise: ['noise', 'loud', 'sound', 'disturbance', 'music', 'honking', 'construction noise'],
  encroachment: ['encroachment', 'illegal construction', 'footpath', 'sidewalk', 'blocked path'],
  mosquito: ['mosquito', 'dengue', 'malaria', 'breeding', 'stagnant water', 'pest'],
};

const SEVERITY_KEYWORDS = {
  critical: ['emergency', 'urgent', 'critical', 'dangerous', 'accident', 'life threatening', 'immediate', 'collapsed', 'burst', 'major'],
  high: ['serious', 'severe', 'multiple', 'large', 'big', 'safety risk', 'unsafe', 'damage', 'flooding', 'dark'],
  medium: ['moderate', 'several', 'noticeable', 'growing', 'frequent', 'problematic'],
  low: ['minor', 'small', 'slight', 'occasional', 'cosmetic'],
};

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Fallback text analysis (Local NLP)
function analyzeTextLocalFallback(text) {
  const lowerText = text.toLowerCase();
  let bestCategory = null;
  let bestScore = 0;
  
  for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    let score = 0;
    for (const keyword of keywords) {
      if (lowerText.includes(keyword)) {
        score += keyword.split(' ').length;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestCategory = category;
    }
  }
  
  if (!bestCategory) {
    bestCategory = 'road_damage';
    bestScore = 1;
  }
  
  const confidence = Math.min(98, randomBetween(75, 96) + Math.min(bestScore * 3, 10));
  
  let severity = 'medium';
  let severityScore = 0;
  for (const [level, keywords] of Object.entries(SEVERITY_KEYWORDS)) {
    for (const keyword of keywords) {
      if (lowerText.includes(keyword)) {
        const s = level === 'critical' ? 4 : level === 'high' ? 3 : level === 'medium' ? 2 : 1;
        if (s > severityScore) {
          severityScore = s;
          severity = level;
        }
      }
    }
  }
  
  const categoryInfo = COMPLAINT_CATEGORIES.find(c => c.id === bestCategory);
  const department = DEPARTMENTS.find(d => d.id === categoryInfo?.department);
  const resolutionTimes = { low: '5-7 days', medium: '3-5 days', high: '1-3 days', critical: '4-12 hours' };
  
  return {
    category: bestCategory,
    categoryLabel: categoryInfo?.label || 'General Issue',
    categoryIcon: categoryInfo?.icon || '📋',
    confidence: confidence,
    severity: severity,
    severityScore: severityScore || 2,
    department: department?.name || 'General Administration',
    departmentId: department?.id || 1,
    departmentConfidence: Math.min(97, confidence - randomBetween(1, 5)),
    estimatedResolution: resolutionTimes[severity],
    priority: severity === 'critical' ? 1 : severity === 'high' ? 2 : severity === 'medium' ? 3 : 4,
    keywords: Object.entries(CATEGORY_KEYWORDS)
      .filter(([_, kws]) => kws.some(kw => lowerText.includes(kw)))
      .flatMap(([_, kws]) => kws.filter(kw => lowerText.includes(kw)))
      .slice(0, 5),
    sentiment: lowerText.includes('please') || lowerText.includes('request') ? 'polite' :
               lowerText.includes('frustrated') || lowerText.includes('angry') ? 'frustrated' : 'neutral',
  };
}

// Live Gemini API Text Classification
export async function analyzeComplaintText(text) {
  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`;
    
    const body = {
      contents: [{ parts: [{ text: `Analyze this civic complaint description: "${text}"` }] }],
      systemInstruction: {
        parts: [{
          text: `You are the CivicAI Classifier. Categorize the issue description and output JSON.
Choose 'category' from: ["pothole", "garbage", "water_leak", "drainage", "streetlight", "road_damage", "traffic_signal", "illegal_dump", "fallen_tree", "noise", "encroachment", "mosquito"].
Choose 'severity' from: ["low", "medium", "high", "critical"].
Assign 'confidence' as a percentage number between 70 and 99.
You MUST respond with this exact JSON format:
{
  "category": "pothole",
  "severity": "medium",
  "confidence": 95
}`
        }]
      },
      generationConfig: {
        responseMimeType: "application/json"
      }
    };

    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });

    if (!response.ok) throw new Error('API request failed');
    
    const jsonResult = await response.json();
    const resultText = jsonResult.candidates?.[0]?.content?.parts?.[0]?.text;
    const parsed = JSON.parse(resultText.trim());
    
    const bestCategory = parsed.category || 'road_damage';
    const severity = parsed.severity || 'medium';
    const confidence = parsed.confidence || 85;

    const categoryInfo = COMPLAINT_CATEGORIES.find(c => c.id === bestCategory);
    const department = DEPARTMENTS.find(d => d.id === categoryInfo?.department);
    const resolutionTimes = { low: '5-7 days', medium: '3-5 days', high: '1-3 days', critical: '4-12 hours' };
    const severityScores = { low: 1, medium: 2, high: 3, critical: 4 };

    return {
      category: bestCategory,
      categoryLabel: categoryInfo?.label || 'General Issue',
      categoryIcon: categoryInfo?.icon || '📋',
      confidence: confidence,
      severity: severity,
      severityScore: severityScores[severity] || 2,
      department: department?.name || 'General Administration',
      departmentId: department?.id || 1,
      departmentConfidence: Math.min(97, confidence - randomBetween(1, 4)),
      estimatedResolution: resolutionTimes[severity],
      priority: severity === 'critical' ? 1 : severity === 'high' ? 2 : severity === 'medium' ? 3 : 4,
      keywords: text.toLowerCase().split(' ').filter(w => w.length > 5).slice(0, 4),
      sentiment: text.toLowerCase().includes('frustrated') ? 'frustrated' : 'neutral'
    };
  } catch (err) {
    console.warn("Gemini API error during classification, falling back to local model:", err);
    return analyzeTextLocalFallback(text);
  }
}

// Ask Gemini Chat Assistant
export async function askGeminiChat(message, history = []) {
  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`;
    
    const contents = history.map(h => ({
      role: h.role === 'user' ? 'user' : 'model',
      parts: [{ text: h.text }]
    }));
    
    contents.push({
      role: 'user',
      parts: [{ text: message }]
    });

    const body = {
      contents,
      systemInstruction: {
        parts: [{
          text: `You are CivicAI Assistant, a friendly and professional smart city governance virtual agent.
You assist citizens with municipal questions, explain how to file complaints (like potholes, streetlights, sanitation, water leaks), and provide helpful advice.
If asked about ticket status, explain how to use the 'Track Complaint' page.
Keep responses concise (max 3 sentences), polite, and municipal-oriented.`
        }]
      }
    };

    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });

    if (!response.ok) throw new Error('Gemini API query failed');

    const result = await response.json();
    return result.candidates?.[0]?.content?.parts?.[0]?.text || "I'm sorry, I couldn't calculate a response.";
  } catch (err) {
    console.warn("Gemini API chatbot error, offline reply sent:", err);
    return "Hello! I am the CivicAI Assistant. I can help you report civic issues like potholes or streetlights, and track your complaints. (Running in offline demo mode due to connection issues)";
  }
}

// Simulated Image CV Detection
export async function analyzeImage(file) {
  await delay(randomBetween(1200, 2500));
  
  const detectionTypes = [
    { label: 'Pothole', confidence: randomBetween(85, 98), bbox: { x: 120, y: 180, w: 200, h: 150 }, category: 'pothole' },
    { label: 'Garbage Pile', confidence: randomBetween(88, 97), bbox: { x: 80, y: 100, w: 300, h: 250 }, category: 'garbage' },
    { label: 'Water Leakage', confidence: randomBetween(78, 95), bbox: { x: 150, y: 200, w: 180, h: 120 }, category: 'water_leak' },
    { label: 'Road Crack', confidence: randomBetween(82, 96), bbox: { x: 100, y: 250, w: 350, h: 80 }, category: 'road_damage' },
    { label: 'Damaged Infrastructure', confidence: randomBetween(75, 93), bbox: { x: 200, y: 50, w: 220, h: 300 }, category: 'road_damage' },
  ];
  
  const numDetections = randomBetween(1, 3);
  const selected = detectionTypes.sort(() => Math.random() - 0.5).slice(0, numDetections);
  
  return {
    modelUsed: 'YOLOv8 + ResNet-50',
    processingTime: `${randomBetween(120, 450)}ms`,
    imageSize: file ? `${file.size} bytes` : 'unknown',
    detections: selected.sort((a, b) => b.confidence - a.confidence),
    overallConfidence: Math.max(...selected.map(d => d.confidence)),
    primaryCategory: selected[0]?.category || 'road_damage',
    primaryLabel: selected[0]?.label || 'Infrastructure Issue',
    qualityScore: randomBetween(70, 100),
    suggestedSeverity: selected[0]?.confidence > 90 ? 'high' : 'medium',
  };
}

export async function generatePredictions(historicalData) {
  await delay(randomBetween(500, 1000));
  
  return {
    nextMonthVolume: randomBetween(450, 600),
    trendDirection: 'increasing',
    trendPercentage: randomBetween(3, 12),
    topRiskAreas: [
      { area: 'MG Road', riskScore: 89, expectedIssues: 'Road deterioration' },
      { area: 'Koramangala', riskScore: 85, expectedIssues: 'Pipeline aging' },
      { area: 'HSR Layout', riskScore: 78, expectedIssues: 'Drainage capacity' },
    ],
    seasonalFactors: ['Monsoon approaching', 'Construction season peak'],
    maintenanceAlerts: randomBetween(5, 15),
  };
}

export function getConfidenceColor(score) {
  if (score >= 90) return '#10B981';
  if (score >= 75) return '#F59E0B';
  if (score >= 60) return '#F97316';
  return '#EF4444';
}

export function getSeverityInfo(severity) {
  const info = {
    low: { color: '#10B981', bg: '#D1FAE5', label: 'Low', icon: '🟢' },
    medium: { color: '#F59E0B', bg: '#FEF3C7', label: 'Medium', icon: '🟡' },
    high: { color: '#F97316', bg: '#FFF7ED', label: 'High', icon: '🟠' },
    critical: { color: '#EF4444', bg: '#FEE2E2', label: 'Critical', icon: '🔴' },
  };
  return info[severity] || info.medium;
}
