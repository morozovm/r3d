/* skybox.frag -- Fragment shader used to render skyboxes
 *
 * Copyright (c) 2025 Le Juez Victor
 *
 * This software is provided 'as-is', without any express or implied warranty.
 * For conditions of distribution and use, see accompanying LICENSE file.
 */

#version 330 core

#include "../include/math.glsl"

in vec3 vPosition;

uniform samplerCube uCubeSky;
uniform float uSkyIntensity;
uniform vec4 uRotation;

// Optional procedural sun/moon discs (intensity 0 disables)
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uSunIntensity;
uniform float uSunAngularRadius;
uniform float uSunSoftness;

uniform vec3 uMoonDir;
uniform vec3 uMoonColor;
uniform float uMoonIntensity;
uniform float uMoonAngularRadius;
uniform float uMoonSoftness;

layout(location = 0) out vec3 FragColor;

float DiscMask(vec3 dir, vec3 centerDir, float angularRadius, float softness)
{
    dir = normalize(dir);
    centerDir = normalize(centerDir);

    float cosTheta = dot(dir, centerDir);
    float edge0 = cos(angularRadius + softness);
    float edge1 = cos(angularRadius);
    return smoothstep(edge0, edge1, cosTheta);
}

void main()
{
    vec3 dir = normalize(vPosition);
    vec3 color = texture(uCubeSky, dir).rgb * uSkyIntensity;

    if (uSunIntensity > 0.0) {
        vec3 sunDir = M_Rotate3D(uSunDir, uRotation);
        float m = DiscMask(dir, sunDir, uSunAngularRadius, uSunSoftness);
        color += m * uSunColor * uSunIntensity;
    }

    if (uMoonIntensity > 0.0) {
        vec3 moonDir = M_Rotate3D(uMoonDir, uRotation);
        float m = DiscMask(dir, moonDir, uMoonAngularRadius, uMoonSoftness);
        color += m * uMoonColor * uMoonIntensity;
    }

    FragColor = color;
}
