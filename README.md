# base-unit-action-bribe-unit

The `BribeUnit` unit action. See civ-clone/web-renderer#58.

A unit whose type has the `Unbribable` trait is never bribed: `BribeUnit` does nothing to it, whatever a ruleset's
criteria offered. `isBribable(unit)` says whether a unit can be bribed, for those criteria to ask, so the order isn't
offered either. Without the trait, a unit with no build cost (a great person, say) would cost nothing to bribe.

`Unbribable` is given from `BribeUnit` too, so a package can find it through a module every release has.
