// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.
// Type definitions for working with Minecraft Bedrock Edition pack JSON schemas.
// Project: https://learn.microsoft.com/minecraft/creator/

/**
 * @packageDocumentation
 * Contains types for working with various Minecraft Bedrock Edition JSON schemas.
 * 
 * Entity Behaviors Documentation - minecraft:behavior.summon_entity
 * 
 * minecraft:behavior.summon_entity Samples
 */

import * as jsoncommon from '../../../common';

/**
 * Entity Summon Entity Behavior 
 * (minecraft:behavior.summon_entity)
 * Allows a mob to select and perform a weighted sequence of
 * entity summons.
 */
export default interface MinecraftBehaviorSummonEntity {

  control_flags?: string[];

  /**
   * @remarks
   * If true, the goal controls the mob's look direction while
   * summoning at a target. Disable this to allow another concurrent goal
   * to control where the mob looks.
   */
  look_at_target?: boolean;

  /**
   * @remarks
   * As priority approaches 0, the priority is increased. The higher the
   * priority, the sooner this behavior will be executed as a 
   * goal.
   */
  priority?: number;

  /**
   * @remarks
   * If false, a summon sequence that has already started continues after
   * the target is lost, using the target position captured when it
   * started.
   */
  require_target_to_continue?: boolean;

  /**
   * @remarks
   * If false, a summon can start without a target, using the
   * summoner's position and facing direction in place of the
   * target's; steps anchored on the target are anchored on the
   * summoner instead. A target acquired during that sequence is
   * ignored until the next one.
   */
  require_target_to_start?: boolean;

  /**
   * @remarks
   * List of spells for the mob to use to summon entities.
   */
  summon_choices?: object[];

}


export enum MinecraftBehaviorSummonEntityControlFlags {
  jump = `jump`,
  look = `look`,
  move = `move`
}