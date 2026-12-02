// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.
// Type definitions for working with Minecraft Bedrock Edition pack JSON schemas.
// Project: https://learn.microsoft.com/minecraft/creator/

/**
 * @packageDocumentation
 * Contains types for working with various Minecraft Bedrock Edition JSON schemas.
 * 
 * Particles Documentation - minecraft:particle_curve_bezier_chain_node
 */

import * as jsoncommon from '../../common';

/**
 * Client Particles Particle Curve Bezier Chain Node
 * (particle_curve_bezier_chain node)
 * Requires `value` or both `left_value`/`right_value`, and `slope` or
 * both `left_slope`/`right_slope`; combined fields take 
 * precedence.
 */
export default interface ParticleCurveBezierChainNode {

  left_slope?: number;

  left_value?: number;

  right_slope?: number;

  right_value?: number;

  slope?: number;

  value?: number;

}