"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BribeUnit = exports.isBribable = exports.Unbribable = void 0;
const RuleRegistry_1 = require("@civ-clone/core-rule/RuleRegistry");
const Action_1 = require("@civ-clone/core-unit/Action");
const UnitBribed_1 = require("./Rules/UnitBribed");
const Unbribable_1 = require("./Unbribable");
Object.defineProperty(exports, "Unbribable", { enumerable: true, get: function () { return Unbribable_1.Unbribable; } });
Object.defineProperty(exports, "isBribable", { enumerable: true, get: function () { return Unbribable_1.isBribable; } });
/**
 * A Diplomat pays `cost()` for `target()` to desert to its civilization. Whether it can is up to the `UnitBribed`
 * rules, but never for a target that is `Unbribable`, whatever criteria offered it: then nothing happens. The Diplomat
 * isn't used up, and keeps its moves.
 */
class BribeUnit extends Action_1.default {
    constructor(from, to, unit, target, cost, ruleRegistry = RuleRegistry_1.instance) {
        super(from, to, unit, ruleRegistry);
        this._cost = cost;
        this._target = target;
        this.addKey('cost');
    }
    cost() {
        return this._cost;
    }
    target() {
        return this._target;
    }
    // `Action.forUnit` rebuilds an action from `(from, to, unit, ruleRegistry)`, which would put the `RuleRegistry` where
    // the target goes.
    // Typed as `Action`: a subclass with a member of its own isn't assignable to it (civ-clone/web-renderer#21).
    forUnit(unit) {
        return new BribeUnit(this.from(), this.to(), unit, this._target, this._cost, this.ruleRegistry());
    }
    perform() {
        if (!(0, Unbribable_1.isBribable)(this._target)) {
            return;
        }
        this.ruleRegistry().process(UnitBribed_1.default, this.unit(), this._target, this);
    }
}
exports.BribeUnit = BribeUnit;
exports.default = BribeUnit;
//# sourceMappingURL=BribeUnit.js.map