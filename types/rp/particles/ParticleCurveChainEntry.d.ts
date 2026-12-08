// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.
// Type definitions for working with Minecraft Bedrock Edition pack JSON schemas.
// Project: https://learn.microsoft.com/minecraft/creator/

/**
 * @packageDocumentation
 * Contains types for working with various Minecraft Bedrock Edition JSON schemas.
 * 
 * Particles Documentation - minecraft:particle_curve_chain_entry
 */

import * as jsoncommon from '../../common';

/**
 * Client Particles Particle Curve Chain Entry
 * (particle_curve_chain_entry)
 */
export default interface ParticleCurveChainEntry {

  /**
   * @remarks
   * Requires `value` or both `left_value`/`right_value`, and `slope` or
   * both `left_slope`/`right_slope`; combined fields take 
   * precedence.
   */
  node: object;

  time: string;

}