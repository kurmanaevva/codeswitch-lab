// Data access layer: a mock REST API. All numbers are DEMO data, not research results.
const wait = (data, fail) => new Promise((ok, no) =>
  setTimeout(() => (fail ? no(new Error('Server error (simulated)')) : ok(structuredClone(data))), 500));

const experiments = [
  { id: 1, model: 'XLM-R', task: 'NER', status: 'done', mono: 0.86, mixed: 0.71 },
  { id: 2, model: 'mBERT', task: 'NER', status: 'done', mono: 0.82, mixed: 0.64 },
  { id: 3, model: 'BGE-M3', task: 'Search', status: 'planned', mono: null, mixed: null },
];
const gazetteer = { Астана: 'LOC', Астанада: 'LOC', Алматы: 'LOC', Алматыда: 'LOC', Жанель: 'PER', КазНУ: 'ORG' };
const documents = [
  'Астанада жаңа кітапхана ашылды',
  'Расписание экзаменов в КазНУ',
  'Алматыда ауа райы: завтра дождь',
];
const words = (s) => s.match(/\p{L}+/gu) ?? [];

export const api = {
  login: ({ email, password }) =>
    wait({ email, name: email.split('@')[0] }, password.length < 6),
  getExperiments: (fail) => wait(experiments, fail),
  runExperiment: (id) => {
    const item = experiments.find((e) => e.id === id);
    Object.assign(item, { status: 'done', mono: 0.8, mixed: 0.68 });
    return wait(item);
  },
  analyze: (text) => {
    const query = words(text.toLowerCase());
    return wait({
      entities: words(text).filter((w) => Object.hasOwn(gazetteer, w)).map((w) => ({ text: w, type: gazetteer[w] })),
      hits: documents
        .map((doc) => ({ doc, score: words(doc.toLowerCase()).filter((w) => query.includes(w)).length }))
        .filter((h) => h.score > 0)
        .sort((a, b) => b.score - a.score),
    });
  },
};
