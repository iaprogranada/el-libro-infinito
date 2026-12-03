// Nombres de usuario de los párrafos de la casa. Los saca el código, no la IA: cuando los inventaba Claude
// salían todos ingeniosos y con la misma forma (dos palabras con guion bajo), y se notaba (Chusi, 3-dic-2026).
// Ahora es un sorteo con muchos tipos de nombre, cada uno con su probabilidad: un nombre a secas, "anónimo",
// unas iniciales, un código como IGH12, rayas y una letra (___X), dos palabras al azar (pato-mareado), etc.

export type Gender = "f" | "m" | null;
export interface HouseName {
  kind: string;
  username: string;
  gender: Gender;
  repeatable: boolean; // puede coincidir con uno que ya existe (hay muchos "Anónimo" e iniciales)
}

const FEMALE = [
  "María", "Carmen", "Ana", "Laura", "Lucía", "Marta", "Elena", "Isabel", "Pilar", "Cristina", "Paula", "Sara",
  "Raquel", "Rocío", "Patricia", "Silvia", "Mónica", "Beatriz", "Nuria", "Irene", "Alicia", "Rosa", "Teresa",
  "Inma", "Encarna", "Lola", "Mari", "Merche", "Montse", "Sonia", "Natalia", "Andrea", "Noelia", "Yolanda", "Eva",
  "Julia", "Claudia", "Alba", "Marina", "Begoña", "Amparo", "Pepa", "Toñi", "Charo", "Maite", "Ainhoa", "Vanesa",
  "Esther", "Susana", "Gloria", "Lorena", "Bea", "Conchi", "Rosario", "Mamen", "Puri", "Valentina", "Camila",
] as const;
const MALE = [
  "José", "Antonio", "Manuel", "Francisco", "Juan", "David", "Javier", "Daniel", "Carlos", "Jesús", "Alejandro",
  "Miguel", "Rafael", "Pablo", "Pedro", "Ángel", "Sergio", "Fernando", "Luis", "Jorge", "Alberto", "Álvaro",
  "Diego", "Adrián", "Raúl", "Rubén", "Enrique", "Ramón", "Vicente", "Andrés", "Joaquín", "Santi", "Iván", "Óscar",
  "Víctor", "Toni", "Paco", "Pepe", "Manolo", "Javi", "Dani", "Edu", "Nacho", "Quique", "Chema", "Fran", "Juanma",
  "Rober", "Xavi", "Iñaki", "Jordi", "Pau", "Matías", "Rodrigo",
] as const;
const COMPOUND_F = ["Mari Carmen", "Mari Luz", "Ana Belén", "María José", "Mari Ángeles", "Rosa Mari"] as const;
const COMPOUND_M = ["José Luis", "Juan Carlos", "José Antonio", "Juan Antonio", "José Manuel", "Miguel Ángel"] as const;
const SURNAMES = [
  "García", "Fernández", "González", "Rodríguez", "López", "Martínez", "Sánchez", "Pérez", "Gómez", "Martín",
  "Jiménez", "Ruiz", "Hernández", "Díaz", "Moreno", "Muñoz", "Álvarez", "Romero", "Alonso", "Gutiérrez", "Navarro",
  "Torres", "Domínguez", "Vázquez", "Ramos", "Gil", "Ramírez", "Serrano", "Blanco", "Molina", "Morales", "Suárez",
  "Ortega", "Delgado", "Castro", "Ortiz", "Rubio", "Marín", "Sanz", "Iglesias", "Medina", "Garrido", "Cortés",
  "Castillo", "Santos", "Lozano", "Cano", "Prieto", "Méndez", "Calvo", "Gallego", "Vidal", "León", "Herrera", "Peña",
  "Cabrera", "Vega", "Fuentes", "Nieto", "Pascual", "Lorenzo", "Montero", "Ferrer", "Mora", "Vargas", "Crespo",
  "Pastor", "Soler", "Parra", "Bravo",
] as const;
const NICKNAMES = [
  "Peque", "Chispa", "Nano", "Pitu", "Tete", "Kiko", "Lolo", "Rubia", "Bicho", "Chiqui", "Moli", "Nena", "Tato",
  "Cuqui", "Willy", "Rizos", "Chato", "Piti", "Mimi", "Koke", "Fito", "Gordi", "Txus", "Lulu",
] as const;
const ANON: readonly [string, number][] = [
  ["Anónimo", 5], ["anónimo", 2], ["anonimo", 3], ["Anonimo", 2], ["Anónima", 1], ["anon", 1], ["Alguien", 1],
  ["yo", 1], ["Un lector", 1], ["una lectora", 1],
];
const CITIES: readonly [string, string][] = [
  ["Granada", "gr"], ["Barcelona", "bcn"], ["Madrid", "mad"], ["Valencia", "vlc"], ["Sevilla", "sev"], ["Murcia", "mu"],
  ["Málaga", "mlg"], ["Zaragoza", "zgz"], ["Bilbao", "bio"], ["Cádiz", "cadiz"], ["Lugo", "lugo"], ["Jaén", "jaen"],
  ["Badajoz", "bdz"], ["Alicante", "ali"], ["Oviedo", "ovd"], ["Almería", "alm"], ["Cuenca", "cuenca"], ["Huelva", "huelva"],
];
const DESCRIPTIONS = ["chico con gafas", "un vecino", "una vecina", "un curioso", "una curiosa", "un sobrino", "una nieta"] as const;
// Dos palabras sorteadas por separado (pato-mareado, luna_rota, GatoTriste): salen al azar, no las inventa nadie.
const NOUNS: readonly [string, "f" | "m"][] = [
  ["pato", "m"], ["gato", "m"], ["perro", "m"], ["búho", "m"], ["tomate", "m"], ["pepino", "m"], ["calcetín", "m"],
  ["pingüino", "m"], ["lobo", "m"], ["oso", "m"], ["caracol", "m"], ["churro", "m"], ["sofá", "m"], ["mejillón", "m"],
  ["tejón", "m"], ["cuervo", "m"], ["ratón", "m"], ["fantasma", "m"], ["pirata", "m"], ["flan", "m"], ["melón", "m"],
  ["botijo", "m"], ["cohete", "m"], ["lagarto", "m"], ["erizo", "m"], ["koala", "m"], ["donut", "m"], ["volcán", "m"],
  ["luna", "f"], ["sardina", "f"], ["patata", "f"], ["croqueta", "f"], ["tortuga", "f"], ["ardilla", "f"], ["nube", "f"],
  ["abeja", "f"], ["mosca", "f"], ["gamba", "f"], ["almeja", "f"], ["tostada", "f"], ["bruja", "f"], ["piña", "f"],
  ["sandía", "f"], ["zapatilla", "f"], ["galleta", "f"], ["cabra", "f"], ["oveja", "f"], ["rana", "f"], ["estrella", "f"],
  ["bici", "f"], ["medusa", "f"], ["lechuza", "f"], ["aceituna", "f"], ["pantera", "f"],
];
// Adjetivo en masculino y femenino.
const ADJECTIVES: readonly [string, string][] = [
  ["mareado", "mareada"], ["triste", "triste"], ["feliz", "feliz"], ["loco", "loca"], ["dormido", "dormida"],
  ["perdido", "perdida"], ["despistado", "despistada"], ["curioso", "curiosa"], ["cansado", "cansada"],
  ["rebelde", "rebelde"], ["tímido", "tímida"], ["gruñón", "gruñona"], ["enfadado", "enfadada"], ["salvaje", "salvaje"],
  ["cósmico", "cósmica"], ["azul", "azul"], ["verde", "verde"], ["tranquilo", "tranquila"], ["nervioso", "nerviosa"],
  ["entusiasta", "entusiasta"], ["aburrido", "aburrida"], ["misterioso", "misteriosa"], ["valiente", "valiente"],
  ["torpe", "torpe"], ["sabio", "sabia"], ["viejo", "vieja"], ["pequeño", "pequeña"], ["raro", "rara"], ["frito", "frita"],
  ["chiflado", "chiflada"], ["errante", "errante"], ["nocturno", "nocturna"], ["despeinado", "despeinada"],
  ["afeminado", "afeminada"], ["atómico", "atómica"], ["dormilón", "dormilona"], ["sonámbulo", "sonámbula"],
];
const KEYBOARD = ["asdf", "qwerty", "aaa", "jjjj", "xd", "XD", "ksks", "hhh", "zzz", "ola", "q tal", "nn", "aaaaa", "ññ"] as const;
const WORDS = ["sardina", "Nube", "tomate", "lector", "Vecino", "pipas", "Domingo", "Persiana", "limón", "Nadie", "Equis", "Lunes"] as const;

// Para quien saluda desde otro país.
const FOREIGN: readonly [string, Gender][] = [
  ["Kenji", "m"], ["Sarah", "f"], ["Emma", "f"], ["Marco", "m"], ["Giulia", "f"], ["João", "m"], ["Mike", "m"],
  ["Tom", "m"], ["Lena", "f"], ["Pierre", "m"], ["Sophie", "f"], ["Luca", "m"], ["Hannah", "f"], ["Ricardo", "m"],
  ["Camila", "f"], ["Valentina", "f"], ["Matías", "m"], ["Agustín", "m"], ["Ximena", "f"], ["Bruno", "m"],
];

type Rand = () => number;
const pick = <T,>(r: Rand, xs: readonly T[]): T => xs[Math.floor(r() * xs.length)];
function pickWeighted<T>(r: Rand, xs: readonly [T, number][]): T {
  const total = xs.reduce((a, [, w]) => a + w, 0);
  let x = r() * total;
  for (const [v, w] of xs) {
    if ((x -= w) < 0) return v;
  }
  return xs[xs.length - 1][0];
}
const plain = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ñ/g, "n");
const lower = (s: string) => s.toLocaleLowerCase("es-ES");
const digits2 = (r: Rand) => String(Math.floor(r() * 100)).padStart(2, "0");
const birthYear = (r: Rand) => String(1955 + Math.floor(r() * 56));
const LETTERS = "ABCDEFGJLMNPRSTVX";

function firstName(r: Rand): { name: string; gender: Gender } {
  const gender: Gender = r() < 0.5 ? "f" : "m";
  const compound = r() < 0.07;
  const pool = gender === "f" ? (compound ? COMPOUND_F : FEMALE) : compound ? COMPOUND_M : MALE;
  return { name: pick(r, pool), gender };
}

// Cómo lo teclea la gente: casi siempre normal; a veces todo en minúsculas y sin tildes; muy pocas en mayúsculas.
function typed(r: Rand, s: string): string {
  const x = r();
  if (x < 0.58) return s;
  if (x < 0.78) return lower(s);
  if (x < 0.93) return lower(plain(s));
  if (x < 0.97) return plain(s);
  return s.toLocaleUpperCase("es-ES");
}

function handle(r: Rand): { name: string; gender: Gender } {
  const { name, gender } = firstName(r);
  const f = lower(plain(name.split(" ")[0]));
  const sur = lower(plain(pick(r, SURNAMES)));
  const nick = lower(plain(pick(r, NICKNAMES)));
  const ini = () => lower(pick(r, [...LETTERS])) + lower(pick(r, [...LETTERS]));
  const forms: [() => string, number][] = [
    [() => f + (r() < 0.5 ? digits2(r) : birthYear(r)), 6], // laura92, pepe1987
    [() => f[0] + sur + (r() < 0.5 ? digits2(r) : ""), 5], // jgarcia84, mlopez
    [() => `__${pick(r, [...LETTERS])}${pick(r, [...LETTERS])}${digits2(r)}`, 2], // __XX12
    [() => `${f}_${digits2(r)}`, 3], // dani_93
    [() => `${f}.${sur.slice(0, 3 + Math.floor(r() * 4))}`, 3], // elena.mart
    [() => `${ini()}${lower(pick(r, [...LETTERS]))}${digits2(r)}`, 3], // jmr77
    [() => `xX${f}Xx`, 1], // xXsergioXx
    [() => f + f.slice(-1) + (r() < 0.5 ? "_" : ""), 2], // luciaa_
    [() => `${nick}${digits2(r)}`, 2], // peque93
    [() => `${f}_${sur}`, 1], // dani_ruiz (poco: es lo que cantaba)
    [() => `user${1000 + Math.floor(r() * 90000)}`, 1], // user48213
  ];
  return { name: pickWeighted(r, forms)(), gender };
}

const KINDS: readonly [string, number][] = [
  ["nombre", 18], // Laura
  ["usuario", 13], // laura92, jgarcia84, dani_93
  ["nombre_e_inicial", 9], // Laura M.
  ["dos_palabras", 9], // pato-mareado, luna_rota, GatoTriste
  ["anonimo", 7], // Anónimo, anonimo
  ["iniciales", 6], // LH, M.J.
  ["codigo", 6], // IGH12, XK7
  ["rayas", 4], // ___X, x__, --j--
  ["apodo", 5], // Peque, chispa
  ["nombre_y_apellido", 4], // Carlos Ruiz
  ["palabra", 4], // sardina, Nadie
  ["gamer", 4], // xXsergioXx, DarkPaco, TheRealLuis
  ["teclado", 2], // asdf, xd
  ["descripcion", 2], // chico con gafas, una de Murcia
  ["nombre_y_lugar", 2], // Paqui de Granada, jordi bcn
  ["nombre_y_palabra", 3], // Laura la de Cuenca, Manolo el del bar, pepe sardina
];

export function makeHouseName(r: Rand, opts: { abroad?: boolean } = {}): HouseName {
  if (opts.abroad) {
    const [name, gender] = pick(r, FOREIGN);
    const x = r();
    const username =
      x < 0.45 ? name
      : x < 0.65 ? `${lower(plain(name))}${digits2(r)}`
      : x < 0.85 ? `${name} ${pick(r, [...LETTERS])}.`
      : `${lower(plain(name))}_${lower(pick(r, [...LETTERS]))}`;
    return { kind: "extranjero", username, gender, repeatable: false };
  }
  const kind = pickWeighted(r, KINDS);
  switch (kind) {
    case "nombre": {
      const { name, gender } = firstName(r);
      return { kind, username: typed(r, name), gender, repeatable: false };
    }
    case "nombre_e_inicial": {
      const { name, gender } = firstName(r);
      const s = pick(r, SURNAMES);
      const x = r();
      const tail = x < 0.5 ? `${s[0]}.` : x < 0.8 ? s[0] : `${s[0]}${pick(r, SURNAMES)[0]}`;
      return { kind, username: typed(r, `${name} ${tail}`), gender, repeatable: false };
    }
    case "nombre_y_apellido": {
      const { name, gender } = firstName(r);
      return { kind, username: typed(r, `${name.split(" ")[0]} ${pick(r, SURNAMES)}`), gender, repeatable: false };
    }
    case "usuario": {
      const h = handle(r);
      return { kind, username: h.name, gender: h.gender, repeatable: false };
    }
    case "anonimo":
      return { kind, username: pickWeighted(r, ANON), gender: null, repeatable: true };
    case "iniciales": {
      const a = pick(r, [...LETTERS]);
      const b = pick(r, [...LETTERS]);
      const x = r();
      const username = x < 0.4 ? `${a}${b}` : x < 0.75 ? `${a}.${b}.` : x < 0.9 ? lower(`${a}${b}`) : `${a}.${b}`;
      return { kind, username, gender: null, repeatable: true };
    }
    case "apodo": {
      const n = pick(r, NICKNAMES);
      return { kind, username: r() < 0.6 ? n : lower(n), gender: null, repeatable: false };
    }
    case "descripcion": {
      const d = r() < 0.6 ? pick(r, DESCRIPTIONS) : `${r() < 0.5 ? "una" : "uno"} de ${pick(r, CITIES)[0]}`;
      const gender: Gender = /^(una|una vecina|una curiosa|una nieta)\b/.test(d) ? "f" : /^(un|uno|chico)\b/.test(d) ? "m" : null;
      return { kind, username: d, gender, repeatable: false };
    }
    case "dos_palabras": {
      const [noun, g] = pick(r, NOUNS);
      const [am, af] = pick(r, ADJECTIVES);
      const adj = g === "f" ? af : am;
      const x = r();
      const cap = (w: string) => w[0].toLocaleUpperCase("es-ES") + w.slice(1);
      let username =
        x < 0.35 ? `${noun}-${adj}`
        : x < 0.58 ? `${noun}_${adj}`
        : x < 0.78 ? `${cap(noun)}${cap(adj)}`
        : x < 0.93 ? `${noun} ${adj}`
        : `${noun}.${adj}`;
      if (r() < 0.25) username += r() < 0.5 ? digits2(r) : String(1 + Math.floor(r() * 9));
      if (r() < 0.3) username = plain(username);
      return { kind, username: username.slice(0, 24), gender: null, repeatable: false };
    }
    case "codigo": {
      const len = 2 + Math.floor(r() * 3);
      let letters = "";
      for (let i = 0; i < len; i++) letters += pick(r, [..."ABCDEFGHIJKLMNPQRSTUVWXYZ"]);
      const num = r() < 0.15 ? "" : r() < 0.7 ? String(Math.floor(r() * 100)) : birthYear(r);
      const username = r() < 0.85 ? letters + num : lower(letters) + num;
      return { kind, username, gender: null, repeatable: false };
    }
    case "rayas": {
      const c = r() < 0.65 ? "_" : r() < 0.8 ? "-" : ".";
      const n = 2 + Math.floor(r() * 3);
      const core = r() < 0.6 ? pick(r, [..."XJKZMQ"]) : r() < 0.5 ? lower(pick(r, [..."xjkzmq"])) : pick(r, [..."XJKZMQ"]) + digits2(r);
      const x = r();
      const username = x < 0.5 ? c.repeat(n) + core : x < 0.75 ? core + c.repeat(n) : c.repeat(n) + core + c.repeat(n);
      return { kind, username, gender: null, repeatable: true };
    }
    case "palabra":
      return { kind, username: pick(r, WORDS), gender: null, repeatable: false };
    case "teclado":
      return { kind, username: pick(r, KEYBOARD), gender: null, repeatable: true };
    case "gamer": {
      const { name, gender } = firstName(r);
      const f = plain(name.split(" ")[0]);
      const x = r();
      const username =
        x < 0.3 ? `xX${lower(f)}Xx`
        : x < 0.5 ? `Dark${f}`
        : x < 0.65 ? `TheReal${f}`
        : x < 0.8 ? `${f}Pro${r() < 0.5 ? digits2(r) : ""}`
        : `${gender === "f" ? "Sra" : "Sr"}${f}`;
      return { kind, username, gender, repeatable: false };
    }
    case "nombre_y_palabra": {
      const { name, gender } = firstName(r);
      const n = name.split(" ")[0];
      const art = gender === "f" ? "la" : "el";
      const x = r();
      const username =
        x < 0.4 ? `${n} ${art} de ${pick(r, CITIES)[0]}`
        : x < 0.7 ? `${n} ${pick(r, NOUNS)[0]}`
        : `${lower(plain(n))}_${pick(r, NOUNS)[0]}`;
      return { kind, username: username.slice(0, 24).trim(), gender, repeatable: false };
    }
    default: {
      const { name, gender } = firstName(r);
      const [city, code] = pick(r, CITIES);
      const username = r() < 0.5 ? `${name.split(" ")[0]} de ${city}` : `${lower(plain(name.split(" ")[0]))} ${code}`;
      return { kind: "nombre_y_lugar", username, gender, repeatable: false };
    }
  }
}

// Si el nombre deja ver si es hombre o mujer (para que el texto no lo contradiga). Para autores que vuelven.
export function genderOf(username: string): Gender {
  const first = lower(plain(username.replace(/[_.\d]+/g, " ").trim().split(/\s+/)[0] ?? ""));
  if (FEMALE.some((n) => lower(plain(n)) === first)) return "f";
  if (MALE.some((n) => lower(plain(n)) === first)) return "m";
  return null;
}
