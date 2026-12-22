import Unbribable, { isBribable } from '../Unbribable';
import BribeUnit, {
  Unbribable as Given,
  isBribable as givenIsBribable,
} from '../BribeUnit';
import Effect from '@civ-clone/core-rule/Effect';
import RuleRegistry from '@civ-clone/core-rule/RuleRegistry';
import Tile from '@civ-clone/core-world/Tile';
import Unit from '@civ-clone/core-unit/Unit';
import UnitBribed from '../Rules/UnitBribed';
import { expect } from 'chai';
import { unitTraits } from '@civ-clone/core-unit/Rules/UnitTraits';

class Diplomat extends Unit {}
class Soldier extends Unit {}
class Notable extends Unit {}
class Famous extends Notable {}

// Units of real classes with no constructor run: `hasTrait` asks only their class and their game's rules.
const unit = (Type: typeof Unit, ruleRegistry: RuleRegistry): Unit =>
    Object.assign(Object.create(Type.prototype), {
      _ruleRegistry: ruleRegistry,
    }),
  setUp = () => {
    const ruleRegistry = new RuleRegistry(),
      bribed: Unit[] = [],
      tile = {} as Tile;

    ruleRegistry.register(
      ...unitTraits('test:unit/trait', Notable, Unbribable),
      new UnitBribed(
        new Effect((diplomat: Unit, target: Unit): boolean => {
          bribed.push(target);

          return true;
        })
      )
    );

    return {
      bribed,
      bribe: (target: Unit): void =>
        new BribeUnit(
          tile,
          tile,
          unit(Diplomat, ruleRegistry),
          target,
          0,
          ruleRegistry
        ).perform(),
      ruleRegistry,
    };
  };

describe('BribeUnit', (): void => {
  it('should give `Unbribable` and `isBribable` from the module `BribeUnit` is in', (): void => {
    expect(Given).to.equal(Unbribable);
    expect(givenIsBribable).to.equal(isBribable);
  });

  it('should process the UnitBribed rules for a unit that can be bribed', (): void => {
    const { bribe, bribed, ruleRegistry } = setUp(),
      soldier = unit(Soldier, ruleRegistry);

    bribe(soldier);

    expect(bribed).to.eql([soldier]);
  });

  it('should do nothing to an Unbribable unit, or one of a type beneath one, whatever offered it', (): void => {
    const { bribe, bribed, ruleRegistry } = setUp();

    bribe(unit(Notable, ruleRegistry));
    bribe(unit(Famous, ruleRegistry));

    expect(bribed).to.eql([]);
  });

  it('should say which units can be bribed, for a set’s criteria to ask', (): void => {
    const { ruleRegistry } = setUp();

    expect(isBribable(unit(Soldier, ruleRegistry))).to.equal(true);
    expect(isBribable(unit(Notable, ruleRegistry))).to.equal(false);
    expect(isBribable(unit(Famous, ruleRegistry))).to.equal(false);
  });
});
