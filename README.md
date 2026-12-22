# base-unit-action-bribe-unit

The `BribeUnit` unit action. See civ-clone/web-renderer#58.

A unit whose type has the `Unbribable` trait is never bribed: `BribeUnit` does nothing to it, whatever a ruleset's
criteria offered. `isBribable(unit)` says whether a unit can be bribed, for those criteria to ask, so the order isn't
offered either. Without the trait, a unit with no build cost (a great person, say) would cost nothing to bribe.

`Unbribable` and `isBribable` are given from `BribeUnit` too, so a package can find them through a module every release
has: import `BribeUnit`'s module as a namespace and treat a missing `Unbribable` or `isBribable` as every unit bribable,
so the package still loads with 0.1.0.

core-unit is a peer dependency, so a game has one copy of it and `Unbribable` is a trait of the game's own `UnitTrait`.
A plugin or ruleset should take base-unit-action-bribe-unit as a peer dependency too, for the same reason.
