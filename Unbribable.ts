import UnitTrait from '@civ-clone/core-unit/UnitTrait';
import Unit from '@civ-clone/core-unit/Unit';

/**
 * A unit type with this trait can't be bribed: `BribeUnit` does nothing to such a unit, whatever a ruleset's criteria
 *  offered, and `isBribable` says so, for those criteria to ask.
 */
export class Unbribable extends UnitTrait {}

/** Whether `unit` can be bribed: not if its type has the `Unbribable` trait. */
export const isBribable = (unit: Unit): boolean => !unit.hasTrait(Unbribable);

export default Unbribable;
