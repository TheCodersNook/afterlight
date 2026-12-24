/**
 * Final display-space colour grading pass.
 * Runs after OutputPass (tone mapping + sRGB encode), so all operations work
 * on the final image: chromatic aberration, lift/gamma/gain, split toning,
 * contrast, saturation, vignette and film grain.
 */
export const ColorGradeShader = {
  name: 'AfterlightColorGrade',
  uniforms: {
    tDiffuse: { value: null as unknown },
    uTime: { value: 0 },
    uLift: { value: [0.0, 0.0, 0.0] },
    uGain: { value: [1.0, 1.0, 1.0] },
    uShadowTint: { value: [0.0, 0.0, 0.0] },
    uHighlightTint: { value: [0.0, 0.0, 0.0] },
    uContrast: { value: 1.05 },
    uSaturation: { value: 1.04 },
    uVignette: { value: 0.32 },
    uGrain: { value: 0.028 },
    uAberration: { value: 0.0014 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    precision highp float;
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform vec3 uLift;
    uniform vec3 uGain;
    uniform vec3 uShadowTint;
    uniform vec3 uHighlightTint;
    uniform float uContrast;
    uniform float uSaturation;
    uniform float uVignette;
    uniform float uGrain;
    uniform float uAberration;
    varying vec2 vUv;

    float hash12(vec2 p) {
      vec3 p3 = fract(vec3(p.xyx) * 0.1031);
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.x + p3.y) * p3.z);
    }

    void main() {
      vec2 centered = vUv - 0.5;
      float edge = dot(centered, centered);
      // Subtle radial chromatic aberration grows toward the corners.
      vec2 ca = centered * (uAberration + edge * uAberration * 2.2);
      vec3 c;
      c.r = texture2D(tDiffuse, vUv + ca).r;
      c.g = texture2D(tDiffuse, vUv).g;
      c.b = texture2D(tDiffuse, vUv - ca).b;

      // Lift / gain film response.
      c = c * uGain + uLift * (1.0 - c);

      // Split toning: cool the shadows, warm the highlights.
      float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c += uShadowTint * (1.0 - smoothstep(0.0, 0.42, lum));
      c += uHighlightTint * smoothstep(0.52, 1.0, lum);

      // Contrast around mid grey, then saturation.
      c = (c - 0.5) * uContrast + 0.5;
      float lum2 = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c = mix(vec3(lum2), c, uSaturation);

      // Filmic vignette keeps the eye on the beam of light.
      float vig = smoothstep(0.78, 0.24, length(centered * vec2(1.08, 1.0)));
      c *= mix(1.0 - uVignette, 1.0, vig);

      // Fine animated film grain in display space.
      float grain = hash12(gl_FragCoord.xy + vec2(uTime * 91.7, uTime * 37.3)) - 0.5;
      c += grain * uGrain * (1.0 - 0.35 * lum2);

      gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
    }
  `,
};
