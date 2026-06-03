import { UnitSchema, type Unit } from './schema';
import { unit01Phonics } from './units/unit-01-phonics';
import { unit02Greetings } from './units/unit-02-greetings';

const rawUnits = [unit01Phonics, unit02Greetings];

// Fail fast at import time if any content is malformed.
export const units: Unit[] = rawUnits.map((u) => UnitSchema.parse(u));
