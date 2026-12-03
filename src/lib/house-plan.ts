// Calendario de los párrafos de la casa: los que escribe la propia web con autores ficticios
// para que el libro tenga movimiento y no pierda el hilo hasta que lo llenen los lectores.
//
// Cada día se tira un dado, sin patrón por día de la semana: unos días ninguno, otros 1, 2 o 3,
// a horas al azar entre las 9:00 y las 22:00 (hora de Madrid). De media salen unos 10 a la semana.
// El dado es determinista por fecha: cualquier servidor que lo consulte ve el mismo plan del día.

export const HOUSE_COUNT_WEIGHTS = [0.46, 0.4, 0.11, 0.03] as const; // probabilidad de 0, 1, 2 y 3 párrafos (~5 a la semana; Chusi, 3-dic-2026)
export const HOUSE_DAY_START_MIN = 9 * 60;
export const HOUSE_DAY_END_MIN = 22 * 60; // antes del repaso diario de Vercel (22:00-23:00 en invierno)
export const HOUSE_MIN_GAP_MIN = 40; // minutos mínimos entre dos párrafos de la casa

// Generador pseudoaleatorio con semilla (FNV-1a + mulberry32): mismo texto, misma secuencia.
export function seededRandom(seed: string): () => number {
  let h = 0x811c9dc5;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  let a = h >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function houseCountFor(r: number): number {
  let acc = 0;
  for (let i = 0; i < HOUSE_COUNT_WEIGHTS.length; i++) {
    acc += HOUSE_COUNT_WEIGHTS[i];
    if (r < acc) return i;
  }
  return HOUSE_COUNT_WEIGHTS.length - 1;
}

// Días con plan fijado a mano (minutos del día, hora de Madrid). Sustituyen al sorteo de ese día.
export const HOUSE_FIXED_DAYS: Record<string, number[]> = {
  "2026-11-17": [19 * 60 + 45, 20 * 60 + 55], // Chusi pidió 2 hoy (el sorteo había dado 0)
};

// Minutos del día (hora de Madrid) en los que toca publicar, ordenados. dayKey = "AAAA-MM-DD".
export function housePlan(dayKey: string, salt = ""): number[] {
  const fixed = HOUSE_FIXED_DAYS[dayKey];
  if (fixed) return [...fixed].sort((x, y) => x - y);
  const rand = seededRandom(`casa:${salt}:${dayKey}`);
  const count = houseCountFor(rand());
  const span = HOUSE_DAY_END_MIN - HOUSE_DAY_START_MIN;
  const slots: number[] = [];
  for (let tries = 0; slots.length < count && tries < 200; tries++) {
    const t = HOUSE_DAY_START_MIN + Math.floor(rand() * span);
    if (slots.every((s) => Math.abs(s - t) >= HOUSE_MIN_GAP_MIN)) slots.push(t);
  }
  return slots.sort((x, y) => x - y);
}

// Cuántos párrafos del plan ya deberían estar publicados a esta hora.
export function dueSlots(plan: number[], minutesNow: number): number {
  return plan.filter((t) => t <= minutesNow).length;
}

// Fecha y hora de Madrid para un instante dado, y el instante en que empezó ese día.
export function madridClock(now: Date): { dayKey: string; minutes: number; dayStart: Date; dayOfMonth: number; monthStart: Date } {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", {
      timeZone: "Europe/Madrid",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(now)
      .map((p) => [p.type, p.value]),
  );
  const minutes = Number(parts.hour) * 60 + Number(parts.minute);
  const elapsedMs = (minutes * 60 + Number(parts.second)) * 1000 + now.getMilliseconds();
  const dayStart = new Date(now.getTime() - elapsedMs);
  const dayOfMonth = Number(parts.day);
  return {
    dayKey: `${parts.year}-${parts.month}-${parts.day}`,
    minutes,
    dayStart,
    dayOfMonth,
    // Aproximado en los cambios de hora (una hora arriba o abajo), suficiente para contar dorados del mes.
    monthStart: new Date(dayStart.getTime() - (dayOfMonth - 1) * 86_400_000),
  };
}

/* Cómo será cada párrafo: se sortea en cada publicación. */

export interface HouseBrief {
  form: string;
  targetChars: number;
  minChars: number;
  maxChars: number;
  voice: string;
  nameStyle: NameStyle;
  signed: boolean;
  gold: boolean;
}

// Qué tipo de aportación es. Calibrado con los párrafos del arranque (2-18): un tercio son frases de una
// línea, otro tercio párrafos cortos y el resto largos; hay chistes, preguntas, teorías, narración y testimonios.
export const HOUSE_FORMS: readonly { weight: number; form: string; min: number; max: number }[] = [
  { weight: 18, min: 20, max: 90, form: "una salida graciosa o un chiste de una línea sobre lo último que ha pasado" },
  { weight: 12, min: 30, max: 140, form: "una pregunta o una duda lanzada al resto de lectores" },
  { weight: 15, min: 40, max: 180, form: "un comentario breve que sigue o lleva la contraria al párrafo anterior" },
  { weight: 8, min: 20, max: 120, form: "una ocurrencia absurda que lleva la historia por un camino raro sin romperla" },
  { weight: 6, min: 50, max: 170, form: "alguien que lo lee desde otro país o ciudad, saluda y deja una idea (a veces en inglés, portugués o italiano sencillo)" },
  { weight: 11, min: 120, max: 360, form: "una teoría propia sobre qué pudo pasar" },
  { weight: 15, min: 200, max: 480, form: "narración en tercera persona que hace avanzar la historia, como un capítulo del libro" },
  { weight: 11, min: 180, max: 470, form: "un testimonio: algo que recuerda o que le contaron de la familia, del pueblo o de la época" },
  { weight: 4, min: 250, max: 480, form: "alguien que pone orden y resume las pistas, y añade una idea nueva" },
];

// La voz de quien escribe: que no parezca siempre la misma persona.
export const HOUSE_VOICES = [
  "escribe en minúsculas y casi sin puntos, como en un chat",
  "frases muy cortas y secas",
  "correcto y algo formal, como una persona mayor",
  "entusiasta, con alguna exclamación",
  "irónico y con retranca",
  "escribe como habla, con muletillas (pues, vamos, o sea, bueno)",
  "cuidadoso y literario, como quien quiere quedar bien en el libro",
  "despistado, se va un poco por las ramas",
  "sencillo y directo, sin adornos",
] as const;

// No todo el mundo pone su nombre real: el tipo de nombre también se sortea.
// repeatable = puede coincidir con uno que ya existe (hay muchos "Anónimo" y muchas iniciales).
export interface NameStyle {
  kind: string;
  description: string;
  repeatable: boolean;
}

export const NAME_STYLES: readonly (NameStyle & { weight: number })[] = [
  { weight: 22, kind: "apodo", repeatable: false, description: "un apodo o mote, a veces con guion bajo o números (como banana_loca, nachete, mochilero_76)" },
  { weight: 18, kind: "nombre", repeatable: false, description: "solo un nombre de pila, o nombre con la inicial del apellido (como Rosa, Luis M., Carmen_LR)" },
  { weight: 8, kind: "nombre_completo", repeatable: false, description: "nombre y apellido corrientes (como Rosa Bermúdez)" },
  { weight: 14, kind: "descripcion", repeatable: false, description: "una descripción de sí mismo en vez de un nombre (como chico con gafas, la vecina del quinto, abuela_conchi, el_profe_de_historia)" },
  { weight: 9, kind: "iniciales", repeatable: true, description: "solo unas iniciales (como LH, M.J., JR)" },
  { weight: 12, kind: "nombre_y_lugar", repeatable: false, description: "nombre o apodo con su ciudad o país (como Paqui_Granada, Lucía_desde_Lima, Kenji_Tokyo)" },
  { weight: 12, kind: "usuario_de_internet", repeatable: false, description: "un nombre de usuario de internet, de juegos o de foros (como xX_DarkLord_Xx, TheRealPepe, lectora_seria)" },
  { weight: 5, kind: "anonimo", repeatable: true, description: "anónimo o genérico (como Anónimo, alguien, un lector, una que pasaba)" },
];

export function pickNameStyle(r: number): NameStyle {
  const total = NAME_STYLES.reduce((a, s) => a + s.weight, 0);
  let acc = 0;
  for (const s of NAME_STYLES) {
    acc += s.weight / total;
    if (r < acc) return { kind: s.kind, description: s.description, repeatable: s.repeatable };
  }
  const last = NAME_STYLES[NAME_STYLES.length - 1];
  return { kind: last.kind, description: last.description, repeatable: last.repeatable };
}

// Extras de pago: la firma de vez en cuando; el dorado, poco pero que se vea (Chusi: al menos 2 al mes).
export const SIGNED_CHANCE = 0.2;
export const SIGNED_AFTER_SIGNED_CHANCE = 0.07; // dos firmados seguidos cantan
export const GOLD_CHANCE = 0.04; // además del mínimo, alguno más al azar
export const GOLD_MIN_PER_MONTH = 2;
export const GOLD_DEADLINE_DAY = 25; // el mínimo del mes se cumple antes de este día

// Cuántos dorados debería llevar ya el mes: va subiendo con los días (el 1.º hacia el día 13, el 2.º hacia el 25).
// Si van por detrás, el siguiente párrafo de la casa sale dorado. Cuentan también los dorados de pago.
export function goldTargetByNow(dayOfMonth: number): number {
  return Math.min(GOLD_MIN_PER_MONTH, Math.floor((GOLD_MIN_PER_MONTH * dayOfMonth) / GOLD_DEADLINE_DAY));
}

function weighted<T extends { weight: number }>(items: readonly T[], r: number): T {
  const total = items.reduce((acc, x) => acc + x.weight, 0);
  let acc = 0;
  for (const x of items) {
    acc += x.weight / total;
    if (r < acc) return x;
  }
  return items[items.length - 1];
}

export function pickBrief(rand: () => number = Math.random, ctx: { prevSigned?: boolean } = {}): HouseBrief {
  const f = weighted(HOUSE_FORMS, rand());
  const targetChars = Math.round(f.min + rand() * (f.max - f.min));
  const gold = rand() < GOLD_CHANCE;
  const signChance = ctx.prevSigned ? SIGNED_AFTER_SIGNED_CHANCE : SIGNED_CHANCE;
  return {
    form: f.form,
    targetChars,
    minChars: f.min,
    maxChars: f.max,
    voice: HOUSE_VOICES[Math.floor(rand() * HOUSE_VOICES.length)],
    nameStyle: pickNameStyle(rand()),
    signed: gold || rand() < signChance,
    gold,
  };
}

// ¿El texto escrito respeta el largo pedido? Se deja algo de margen.
export function lengthFits(text: string, brief: Pick<HouseBrief, "minChars" | "maxChars">): boolean {
  return text.length >= Math.floor(brief.minChars * 0.5) && text.length <= Math.min(500, Math.ceil(brief.maxChars * 1.2));
}
