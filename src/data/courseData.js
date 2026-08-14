import conversationData from '../../conversation.json';
import conversationEmptyData from '../../conversation-empty.json';
import responsesData from '../../responses.json';
import lecture01 from '../../lecture-01-linear-models.json';
import lecture02 from '../../lecture-02-gradient-descent.json';
import lecture03 from '../../lecture-03-regularization.json';

export const courseInfo = {
  id: "sec_8801",
  code: "CS 4780",
  title: "Machine Learning for Engineers",
  instructor: "Dr. Elena Márquez"
};

export const initialConversation = conversationData;
export const emptyConversation = conversationEmptyData;
export const scenariosData = responsesData.scenarios;
export const lecturesData = [lecture01, lecture02, lecture03];

// Helper to look up a slide by week string or lecture name + slide number
export function findSlide(lectureTitleOrWeek, slideNumber) {
  let lecture = null;
  if (typeof lectureTitleOrWeek === 'number') {
    lecture = lecturesData.find(l => l.week === lectureTitleOrWeek);
  } else if (typeof lectureTitleOrWeek === 'string') {
    const weekMatch = lectureTitleOrWeek.match(/Week\s+(\d+)/i);
    if (weekMatch) {
      const weekNum = parseInt(weekMatch[1], 10);
      lecture = lecturesData.find(l => l.week === weekNum);
    } else {
      lecture = lecturesData.find(l => l.title.toLowerCase().includes(lectureTitleOrWeek.toLowerCase()));
    }
  }
  if (!lecture) return null;
  const slide = lecture.slides.find(s => s.slide_number === slideNumber);
  if (!slide) return null;
  return {
    ...slide,
    week: lecture.week,
    lecture_title: lecture.title,
    course_code: lecture.course_code
  };
}

// Extract concepts / topics for Course Map and Learning Journey
export const courseConcepts = [
  { id: 'c1', name: 'What a supervised learning problem is', week: 1, status: 'completed' },
  { id: 'c2', name: 'The linear model & Loss Functions', week: 1, status: 'completed' },
  { id: 'c3', name: 'Squared vs Absolute error loss', week: 1, status: 'completed' },
  { id: 'c4', name: 'Logistic Function & Cross-Entropy Loss', week: 1, status: 'completed' },
  { id: 'c5', name: 'Gradient Descent & Update Rule', week: 2, status: 'current' },
  { id: 'c6', name: 'Backpropagation & Chain Rule', week: 2, status: 'remaining' },
  { id: 'c7', name: 'Vanishing Gradient & ReLU', week: 2, status: 'remaining' },
  { id: 'c8', name: 'Momentum & Adam Optimizers', week: 2, status: 'remaining' },
  { id: 'c9', name: 'Overfitting & Generalization Gap', week: 3, status: 'remaining' },
  { id: 'c10', name: 'L1 & L2 Regularization (Ridge / Lasso)', week: 3, status: 'remaining' },
  { id: 'c11', name: 'Dropout & Early Stopping', week: 3, status: 'remaining' },
  { id: 'c12', name: 'Cross-Validation & Data Augmentation', week: 3, status: 'remaining' }
];

export const recommendedTopics = [
  { id: 't1', name: 'Vanishing Gradient Problem', promptId: 'math', conceptId: 'c7' },
  { id: 't2', name: 'L1 vs L2 Regularization', promptId: 'table', conceptId: 'c10' },
  { id: 't3', name: 'Gradient Descent Implementation', promptId: 'code', conceptId: 'c5' },
  { id: 't4', name: 'Backpropagation Chain Rule', promptId: 'long', conceptId: 'c6' },
  { id: 't5', name: 'Supervised vs Unsupervised', promptId: 'plain', conceptId: 'c1' }
];
