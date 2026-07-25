const START_DATE = new Date(2026, 6, 25); // July 25, 2026

function formatDate(date) {
  return `${date.getDate()}.${date.getMonth() + 1}.${date.getFullYear()}`;
}

function toISODate(date) {
  return date.toISOString().split('T')[0];
}

const TASK_TITLES = [
  'Poslechni si jedno celé album Kanyeho Westa, co vybere Áďa',
  'Nauč se písničku nebo melodii na kytaru',
  'Udělej dobrý skutek pro někoho cizího, kdo to potřebuje',
  'Zajdi na motokáry',
  'Uvař jídlo, co si ještě nikdy nevařil',
  'Zkus pilotovat/řídit stroj, co si ještě nikdy nezkusil',
  'Ozvi se kamarádovi, se kterým si už mega dlouho nemluvil',
  'Kup mamince kytky jen tak',
  'Ochutnej jídlo, které si nikdy v životě neměl',
  'Jeď na motorce random na výlet a nekoukej vůbec na navigaci a uvidíš, kam se dostaneš',
  'Napiš 10 nejdůležitějších věcí, které si myslíš, že jsou v životě hlavní, a dej je dětem',
  'Navibecoduj cool aplikaci',
  'Zajdi na bouldery nebo horolezeckou stěnu',
  'Poznej nové místo v Brně',
  'Zajdi na golf na reálné hřiště',
  'Zasaď stromek někde',
  'Udělej jednu věc, které se bojíš, a překonej strach',
  'Medituj aspoň 20 minut každý den',
  'Běž s Miri a se mnou na malý výlet, co vymyslíme my',
  'Nauč se 10 základních frází v jazyce, co vůbec neznáš',
  'Udělejte s Áďou soutěž ve fotografování o co nejlepší fotku',
  'Přečti celou knihu, co není naučná',
  'Pozvi maminku na nějaké překvápko, co ji bude bavit',
  'Nauč se jeden typ žonglování nebo házení sekerou aspoň trochu',
  'Napiš dopis 60tiletému Zděnkovi a zakopej ho někde',
  'Vyzkoušej nový sport, co si ještě nikdy nezkusil',
  'Celý den neřekni ani jednou NE – musíš to nějak vymyslet',
  'Účastni se turnaje v nějaké aktivitě',
  'Zkus napsat básničku, ale reálně se snaž, aby to bylo dobré',
  'Nakresli obraz nebo hezký obrázek',
  'Uvař jídlo, co si nikdy nedělal, pro rodinu',
  'Kup někde na bazaru starou věc a zkus ji restaurovat a dát ji novou tvář',
  'Zahraj si šachy, ale snaž se reálně',
  'Zkus nějaký kurz na něco zajímavého',
  'Běž na rybaření',
  'Jen chill',
  'Zkus nový sport, co si nikdy nedělal',
  'Běž na kvíz',
  'Udělej si mega dlouhou procházku někde v přírodě',
  'Seznam se s nějakým člověkem mimo tvoji sociální bublinu',
  'Nauč se magický trik',
  'Zajdi na střelnici',
  'Zkus nějaký jednoduchý science experiment udělat',
  'Sněz oběd nebo večeři úplně poslepu',
  'Vem maminku do práce na prohlídku výroby',
  'Celý den nepoužívej žádnou elektroniku',
  'Zahrajte si deskovou hru doma',
  'Udělejte doma soutěž poznávání věcí podle hmatu a chutě se zavázanýma očima',
  'Udělej v práci nějakou zábavnou akci pro kolegy',
  'Zkus vyřezat něco ze dřeva',
  'Poznej historii nějakého vybraného řemesla do detailu',
];

export function generateTasks() {
  const tasks = [];
  for (let i = 0; i < 51; i++) {
    const start = new Date(START_DATE);
    start.setDate(start.getDate() + i * 7);
    const end = new Date(start);
    end.setDate(end.getDate() + 6);

    tasks.push({
      id: i + 1,
      week: i + 1,
      startDate: toISODate(start),
      endDate: toISODate(end),
      dateLabel: `${formatDate(start)} – ${formatDate(end)}`,
      title: TASK_TITLES[i] || '',
      completed: false,
      completedAt: null,
    });
  }
  return tasks;
}

const STORAGE_KEY = 'project51_tasks';
const VERSION_KEY = 'project51_version';
const CURRENT_VERSION = 4;

export function loadTasks() {
  try {
    const version = Number(localStorage.getItem(VERSION_KEY) || 0);
    if (version >= CURRENT_VERSION) {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) return JSON.parse(stored);
    }
  } catch {}
  const tasks = generateTasks();
  saveTasks(tasks);
  localStorage.setItem(VERSION_KEY, String(CURRENT_VERSION));
  return tasks;
}

export function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

export function getCurrentWeekIndex(tasks) {
  const now = new Date();
  const todayStr = toISODate(now);
  // Find the first uncompleted task whose week contains today or is in the future
  for (let i = 0; i < tasks.length; i++) {
    if (!tasks[i].completed && tasks[i].endDate >= todayStr) {
      return i;
    }
  }
  // Fallback: first uncompleted
  const idx = tasks.findIndex((t) => !t.completed);
  return idx >= 0 ? idx : 0;
}
