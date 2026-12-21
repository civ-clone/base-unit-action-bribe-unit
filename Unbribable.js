"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isBribable = exports.Unbribable = void 0;
const UnitTrait_1 = require("@civ-clone/core-unit/UnitTrait");
/**
 * A unit type with this trait can't be bribed: `BribeUnit` does nothing to such a unit, whatever a ruleset's criteria
 *  offered, and `isBribable` says so, for those criteria to ask.
 */
class Unbribable extends UnitTrait_1.default {
}
exports.Unbribable = Unbribable;
/** Whether `unit` can be bribed: not if its type has the `Unbribable` trait. */
const isBribable = (unit) => !unit.hasTrait(Unbribable);
exports.isBribable = isBribable;
exports.default = Unbribable;
//# sourceMappingURL=Unbribable.js.map