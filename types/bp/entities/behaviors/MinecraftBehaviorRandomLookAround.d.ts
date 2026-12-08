// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.
// Type definitions for working with Minecraft Bedrock Edition pack JSON schemas.
// Project: https://learn.microsoft.com/minecraft/creator/

/**
 * @packageDocumentation
 * Contains types for working with various Minecraft Bedrock Edition JSON schemas.
 * 
 * Entity Behaviors Documentation - minecraft:behavior.random_look_around
 * 
 * minecraft:behavior.random_look_around Samples

Blaze - https://github.com/Mojang/bedrock-samples/tree/preview/behavior_pack/entities/blaze.json

"minecraft:behavior.random_look_around": {
  "priority": 5
}


Bogged - https://github.com/Mojang/bedrock-samples/tree/preview/behavior_pack/entities/bogged.json

"minecraft:behavior.random_look_around": {
  "priority": 8
}


Cave Spider - https://github.com/Mojang/bedrock-samples/tree/preview/behavior_pack/entities/cave_spider.json

"minecraft:behavior.random_look_around": {
  "priority": 7
}

 */

import * as jsoncommon from '../../../common';

/**
 * Entity Random Look Around Behavior
 * (minecraft:behavior.random_look_around)
 * Allows the mob to randomly look around.
 */
export default interface MinecraftBehaviorRandomLookAround {

  control_flags?: string[];

  /**
   * @remarks
   * The range of time in seconds the mob will stay looking in a
   * random direction before looking elsewhere
   */
  look_time?: MinecraftBehaviorRandomLookAroundLookTime;

  /**
   * @remarks
   * The rightmost angle a mob can look at on the horizontal plane with
   * respect to its initial facing direction.
   */
  max_angle_of_view_horizontal?: number;

  /**
   * @remarks
   * The leftmost angle a mob can look at on the horizontal plane with
   * respect to its initial facing direction.
   */
  min_angle_of_view_horizontal?: number;

  /**
   * @remarks
   * As priority approaches 0, the priority is increased. The higher the
   * priority, the sooner this behavior will be executed as a 
   * goal.
   * 
   * Sample Values:
   * Blaze: 5
   *
   * Bogged: 8
   *
   *
   * Cave Spider: 7
   *
   */
  priority?: number;

  /**
   * @remarks
   * The probability of randomly looking around.
   */
  probability?: number;

  /**
   * @remarks
   * The maximum speed, in degrees per second, at which the mob turns
   * its head left or right (yaw) toward the random direction.
   */
  turn_speed_horizontal?: number;

  /**
   * @remarks
   * The maximum speed, in degrees per second, at which the mob turns
   * its head up or down (pitch) toward the random direction.
   */
  turn_speed_vertical?: number;

}


export enum MinecraftBehaviorRandomLookAroundControlFlags {
  jump = `jump`,
  look = `look`,
  move = `move`
}


/**
 * Block IntRange (IntRange)
 */
export interface MinecraftBehaviorRandomLookAroundLookTime {

  max?: number;

  min?: number;

}