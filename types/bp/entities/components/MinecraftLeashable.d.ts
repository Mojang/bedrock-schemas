// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.
// Type definitions for working with Minecraft Bedrock Edition pack JSON schemas.
// Project: https://learn.microsoft.com/minecraft/creator/

/**
 * @packageDocumentation
 * Contains types for working with various Minecraft Bedrock Edition JSON schemas.
 * 
 * Entity Components Documentation - minecraft:leashable
 * 
 * minecraft:leashable Samples

Boat - https://github.com/Mojang/bedrock-samples/tree/preview/behavior_pack/entities/boat.json

"minecraft:leashable": {
  "presets": [
    {
      "filter": {
        "subject": "other",
        "test": "is_family",
        "value": "happy_ghast"
      },
      "rotation_adjustment": 90,
      "spring_type": "quad_dampened"
    },
    {
      "hard_distance": 4,
      "rotation_adjustment": 90,
      "soft_distance": 2
    }
  ]
}


Chicken - https://github.com/Mojang/bedrock-samples/tree/preview/behavior_pack/entities/chicken.json

"minecraft:leashable": {
  "unleash_on_removal": false
}


Cow - https://github.com/Mojang/bedrock-samples/tree/preview/behavior_pack/entities/cow.json

"minecraft:leashable": {}


Dolphin - https://github.com/Mojang/bedrock-samples/tree/preview/behavior_pack/entities/dolphin.json

"minecraft:leashable": {
  "presets": [
    {
      "soft_distance": 4,
      "hard_distance": 6,
      "max_distance": 10
    }
  ],
  "unleash_on_removal": false
}

 */

import * as jsoncommon from '../../../common';

/**
 * Leashable (minecraft:leashable)
 * Describes how this mob can be leashed to other items.
 * Note: In 1.21.90, the `can_be_cut` root field and the
 * `spring_type` and `rotation_adjustment` fields within `presets` were
 * added.
 * Note: From 1.21.80 onward, supports multiple presets via the
 * `presets` array. Each preset has its own `filter`, `hard_distance`,
 * `soft_distance`, and `max_distance` — replacing the flat root
 * fields previously used.
 */
export default interface MinecraftLeashable {

  /**
   * @remarks
   * If true, players can cut both incoming and outgoing leashes by
   * using shears on the entity.
   */
  can_be_cut?: boolean;

  /**
   * @remarks
   * If true, players can leash this entity even if it is already leashed
   * to another entity.
   */
  can_be_stolen?: boolean;

  /**
   * @remarks
   * Distance in blocks at which the leash stiffens, restricting 
   * movement.
   */
  hard_distance?: number;

  /**
   * @remarks
   * Distance in blocks it which the leash breaks.
   */
  max_distance?: number;

  /**
   * @remarks
   * Event to call when this entity is leashed. Can be an object with
   * event and target properties, or a simple event string.
   */
  on_leash?: object;

  /**
   * @remarks
   * Event to call when this entity is unleashed. Can be an object with
   * event and target properties, or a simple event string.
   */
  on_unleash?: object;

  /**
   * @remarks
   * When set to true, "on_unleash" does not trigger when the entity
   * gets unleashed for reasons other than the player directly interacting
   * with it.
   */
  on_unleash_interact_only?: boolean;

  /**
   * @remarks
   * Defines how this entity behaves when leashed to another entity. The
   * server selects the first preset whose "filter" conditions are
   * met when the entity is leashed; if none match, a default
   * configuration is used instead. The selection is retained until the
   * entity is unleashed, including when transferring the leash to
   * another holder.
   * 
   * Sample Values:
   * Boat: [{"filter":{"subject":"other","test":"is_family","value":"happy_ghast"},"rotation_adjustment":90,"spring_type":"quad_dampened"},{"hard_distance":4,"rotation_adjustment":90,"soft_distance":2}]
   *
   *
   */
  presets?: MinecraftLeashablePresets[];

  /**
   * @remarks
   * Distance in blocks at which the 'spring' effect starts acting to
   * keep this entity close to the entity that leashed it.
   */
  soft_distance?: number;

  /**
   * @remarks
   * If true, the entity is unleashed when this component is
   * removed. Defaults to true.
   */
  unleash_on_removal?: boolean;

}


/**
 * Defines how this entity behaves when leashed to another entity. The
 * server selects the first preset whose "filter" conditions are
 * met when the entity is leashed; if none match, a default
 * configuration is used instead. The selection is retained until the
 * entity is unleashed, including when transferring the leash to
 * another holder.
 */
export interface MinecraftLeashablePresets {

  /**
   * @remarks
   * Conditions that must be met for this preset to be applied.
   */
  filter?: jsoncommon.MinecraftFilter;

  /**
   * @remarks
   * Distance (in blocks) over which the entity starts being pulled
   * towards the leash holder with a spring-like force. Entities can
   * enter and stay in vehicles if the leash is stretched under this
   * distance, but will dismount once it exceeds it.
   */
  hard_distance?: number;

  /**
   * @remarks
   * Distance in blocks at which the leash breaks.
   */
  max_distance?: number;

  /**
   * @remarks
   * Adjusts the rotation at which the entity reaches equilibrium, when
   * "spring_type" is set to "dampened" or "quad_dampened".
   */
  rotation_adjustment?: number;

  /**
   * @remarks
   * Distance (in blocks) over which the entity starts pathfinding toward
   * the leash holder, if able.
   */
  soft_distance?: number;

  /**
   * @remarks
   * Defines the type of spring-like force that pulls the entity towards
   * its leash holder:
- "bouncy": Simulates a highly elastic spring
   * that never reaches an equilibrium if the leashed entity is
   * suspended mid-air.
- "dampened": Simulates a dampened spring
   * attached to the front of the leashed entity's collision. It
   * reaches an equilibrium if the entity is suspended mid-air and
   * aligns with the movement direction.
- "quad_dampened": Simulates four
   * dampened springs connected to the center of each side of the
   * entities' collisions. It reaches an equilibrium if the entity is
   * suspended mid-air and gradually aligns with the leash holder over
   * time.
   */
  spring_type?: string;

}