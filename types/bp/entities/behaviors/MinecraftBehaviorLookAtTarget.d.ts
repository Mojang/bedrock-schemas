// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.
// Type definitions for working with Minecraft Bedrock Edition pack JSON schemas.
// Project: https://learn.microsoft.com/minecraft/creator/

/**
 * @packageDocumentation
 * Contains types for working with various Minecraft Bedrock Edition JSON schemas.
 * 
 * Entity Behaviors Documentation - minecraft:behavior.look_at_target
 * 
 * minecraft:behavior.look_at_target Samples

Wither - https://github.com/Mojang/bedrock-samples/tree/preview/behavior_pack/entities/wither.json

"minecraft:behavior.look_at_target": {
  "priority": 5
}


Axe Turret - https://github.com/microsoft/minecraft-samples/tree/main/casual_creator/gray_wave/behavior_packs/mikeamm_gwve/entities/axe_turret.behavior.json

"minecraft:behavior.look_at_target": {
  "priority": 2,
  "look_distance": 12,
  "probability": 1,
  "look_time": [
    1,
    5
  ]
}


Bow Turret - https://github.com/microsoft/minecraft-samples/tree/main/casual_creator/gray_wave/behavior_packs/mikeamm_gwve/entities/bow_turret.behavior.json

"minecraft:behavior.look_at_target": {
  "priority": 1,
  "look_distance": 19,
  "probability": 1,
  "look_time": [
    1,
    5
  ]
}


Crossbow Turret - https://github.com/microsoft/minecraft-samples/tree/main/casual_creator/gray_wave/behavior_packs/mikeamm_gwve/entities/crossbow_turret.behavior.json

"minecraft:behavior.look_at_target": {
  "priority": 1,
  "look_distance": 15,
  "probability": 1,
  "look_time": [
    1,
    5
  ]
}


Shbullet Turret - https://github.com/microsoft/minecraft-samples/tree/main/casual_creator/gray_wave/behavior_packs/mikeamm_gwve/entities/shbullet_turret.behavior.json

"minecraft:behavior.look_at_target": {
  "priority": 1,
  "look_distance": 12,
  "probability": 1,
  "look_time": [
    1,
    5
  ]
}

 */

import * as jsoncommon from '../../../common';

/**
 * Entity Look At Target Behavior 
 * (minecraft:behavior.look_at_target)
 * Compels an entity to look at the target by rotating the head bone
 * pose within a set limit.
 * Note: In 1.26.0 the schema is stricter and rejects invalid JSON.
 * The `min_look_time` and `max_look_time` fields are deprecated and
 * replaced by a single `look_time` range (with `min` and `max`).
 * Existing uses of `min_look_time` / `max_look_time` are upgraded
 * automatically.
 */
export default interface MinecraftBehaviorLookAtTarget {

  /**
   * @remarks
   * The horizontal (left-right) angle of view, in degrees, within which
   * the mob can see a target.
   */
  angle_of_view_horizontal?: number;

  /**
   * @remarks
   * The vertical (up-down) angle of view, in degrees, within which the
   * mob can see a target.
   */
  angle_of_view_vertical?: number;

  control_flags?: string[];

  /**
   * @remarks
   * The maximum distance, in blocks, at which the mob will look at
   * the nearest entity matching the filters.
   * 
   * Sample Values:
   * Axe Turret: 12
   *
   * Bow Turret: 19
   *
   * Crossbow Turret: 15
   *
   */
  look_distance?: number;

  /**
   * @remarks
   * The range of time, in seconds, that the mob keeps looking at
   * the nearest entity matching the filters.
   * 
   * Sample Values:
   * Axe Turret: [1,5]
   *
   *
   */
  look_time?: MinecraftBehaviorLookAtTargetLookTime;

  /**
   * @remarks
   * As priority approaches 0, the priority is increased. The higher the
   * priority, the sooner this behavior will be executed as a 
   * goal.
   * 
   * Sample Values:
   * Wither: 5
   *
   * Axe Turret: 2
   *
   * Bow Turret: 1
   *
   */
  priority?: number;

  /**
   * @remarks
   * The probability, from 0.0 to 1.0, that the mob starts looking at
   * a target. A value of 1.0 is 100%.
   * 
   * Sample Values:
   * Axe Turret: 1
   *
   *
   */
  probability?: number;

  /**
   * @remarks
   * The maximum speed, in degrees per second, at which the mob turns
   * its head left or right (yaw) toward the target.
   */
  turn_speed_horizontal?: number;

  /**
   * @remarks
   * The maximum speed, in degrees per second, at which the mob turns
   * its head up or down (pitch) toward the target.
   */
  turn_speed_vertical?: number;

}


export enum MinecraftBehaviorLookAtTargetControlFlags {
  jump = `jump`,
  look = `look`,
  move = `move`
}


/**
 * Legacy FloatRange (FloatRange)
 */
export interface MinecraftBehaviorLookAtTargetLookTime {

  max?: number;

  min?: number;

}