import records from '../knowledge/kdk-knowledge.json' with { type: 'json' };

const STOP_WORDS = new Set([
  'a', 'an', 'and', 'are', 'can', 'could', 'do', 'does', 'for', 'from', 'give',
  'how', 'i', 'in', 'is', 'it', 'me', 'of', 'on', 'please', 'tell', 'the', 'to',
  'what', 'who', 'which', 'with', 'you', 'your', 'hai', 'ka', 'ke', 'ki', 'kya',
  'kaun', 'batao', 'mujhe', 'mein', 'aur', 'kya', 'hai', 'hain'
]);
const GENERIC_TERMS = new Set(['college', 'kdk', 'website', 'information', 'about']);

const SYNONYMS = new Map([
  ['principal', ['principal', 'head', 'pradhanacharya']],
  ['vice', ['vice', 'deputy', 'up-principal']],
  ['hod', ['hod', 'head', 'department', 'vibhag']],
  ['faculty', ['faculty', 'teacher', 'staff', 'professor', 'adhyapak']],
  ['placement', ['placement', 'placed', 'package', 'salary', 'naukri']],
  ['recruiting', ['recruiting', 'company', 'companies', 'employer', 'recruiter']],
  ['course', ['course', 'program', 'degree', 'academics', 'pathyakram']],
  ['admission', ['admission', 'apply', 'enquiry', 'eligibility', 'pravesh']],
  ['project', ['project', 'projects', 'student', 'students', 'pariyojana']],
  ['facility', ['facility', 'facilities', 'lab', 'library', 'suvidha']],
  ['contact', ['contact', 'phone', 'email', 'address', 'location', 'sampark']],
  ['college', ['college', 'campus', 'kdk', 'nagpur']]
]);

function terms(value) {
  return String(value).toLowerCase().normalize('NFKD')
    .replace(/[^\p{L}\p{N}]+/gu, ' ').trim().split(/\s+/)
    .filter((word) => word.length > 1 && !STOP_WORDS.has(word));
}

function expand(queryTerms) {
  const expanded = new Set(queryTerms);
  for (const [canonical, words] of SYNONYMS) {
    if (words.some((word) => queryTerms.includes(word))) expanded.add(canonical);
  }
  return [...expanded];
}

function scoreRecord(record, queryTerms) {
  const titleTerms = new Set(terms(record.title));
  const contentTerms = new Set(terms(record.content));
  return queryTerms.reduce((score, word) => score + (titleTerms.has(word) ? 4 : contentTerms.has(word) ? 1 : 0), 0);
}

export function retrieveKnowledge(query, limit = 6) {
  const normalized = query.toLowerCase();
  if (/\bvice\s+principal\b|\bvice-principal\b|\bdeputy principal\b/.test(normalized)) {
    return records.filter((record) => record.id === 'vice-principal');
  }
  if (/\bprincipal\b|pradhanacharya/.test(normalized)) {
    return records.filter((record) => record.id === 'principal');
  }
  if (/\bhod\b|head of department|vibhag.*pramukh/.test(normalized)) {
    return records.filter((record) => record.id === 'hod');
  }
  if (/\b(list|names?|who got|who were|which students)\b/.test(normalized) && /\b(placed|placement|students?)\b/.test(normalized)) {
    return records.filter((record) => record.id.startsWith('placement-student-'));
  }

  const originalTerms = terms(query);
  const substantiveTerms = originalTerms.filter((word) => !GENERIC_TERMS.has(word));
  const queryTerms = expand(substantiveTerms);
  if (!queryTerms.length) {
    return /\bcollege\b|\bkdk\b|\babout\b/.test(normalized)
      ? records.filter((record) => record.id === 'college-about')
      : [];
  }

  const scored = records
    .filter((record) => record.verified === true)
    .map((record) => ({ record, score: scoreRecord(record, queryTerms) }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  const isFacultyList = /\b(faculty|teachers?|staff|professors?)\b|adhyapak|shikshak/i.test(normalized);
  if (isFacultyList) {
    const faculty = records.filter((record) => record.category === 'faculty' &&
      (record.id === 'faculty-collective' || record.id.startsWith('faculty-')));
    if (faculty.length) return faculty.slice(0, 25);
  }

  return scored.slice(0, limit).map(({ record }) => record);
}
