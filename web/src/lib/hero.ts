/**
 * The learner's own character in the story. Zillur by default (the original
 * story); a learner with their own story plays a character with their name.
 */
export interface Hero {
  name: string;
  form: 'm' | 'f' | 'd';
  original: boolean;
}

let hero: Hero = { name: 'Zillur', form: 'm', original: true };

export const getHero = () => hero;
export const heroName = () => hero.name;
export function setHero(next: Hero) {
  hero = next;
}

/** Names already used by other characters; a learner with one of them gets a short surname added. */
export const CAST = ['Zillur', 'Lena', 'Karim', 'Nora', 'Erzähler', 'Herr Brandt', 'Frau Weber', 'Frau Klein', 'Frau Sommer', 'Jonas', 'Frau Hansen', 'Frau Wagner', 'Ana', 'Herr Yilmaz'];
