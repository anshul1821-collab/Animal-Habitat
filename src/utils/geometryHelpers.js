import * as THREE from 'three';

/**
 * Builds a smooth elliptical LatheGeometry from normalized [radius, y] control points.
 * Uses CatmullRom spline interpolation for organic, rounded cartoon silhouettes.
 */
export function createSculptedLathe(
  controlPoints,
  { radialSegments = 28, curveSamples = 24, scaleX = 1, scaleZ = 1, centerY = false } = {}
) {
  const vectors = controlPoints.map(([r, y]) => new THREE.Vector2(Math.max(0.0001, r), y));
  const spline = new THREE.SplineCurve(vectors);
  const sampled = spline.getPoints(curveSamples);

  // Prevent spline overshoot from dipping below 0 (which would invert lathe triangles)
  for (let i = 1; i < sampled.length - 1; i += 1) {
    if (sampled[i].x < 0.0001) {
      sampled[i].x = 0.0001;
    }
  }

  // Clamp endpoints cleanly to axis if the original endpoints are ~0
  if (controlPoints[0][0] <= 0.002) {
    sampled[0].x = 0;
  }
  if (controlPoints[controlPoints.length - 1][0] <= 0.002) {
    sampled[sampled.length - 1].x = 0;
  }

  const geo = new THREE.LatheGeometry(sampled, radialSegments);
  if (scaleX !== 1 || scaleZ !== 1) {
    geo.scale(scaleX, 1, scaleZ);
  }
  if (centerY) {
    geo.center();
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds a tapered organic limb geometry along Y from top (0) down to -length.
 */
export function createTaperedLimb({
  topRadius = 0.14,
  midRadius = 0.12,
  bottomRadius = 0.095,
  length = 0.55,
  radialSegments = 20,
} = {}) {
  const points = [
    [0.0, 0.0],
    [topRadius * 0.92, -length * 0.03],
    [topRadius, -length * 0.18],
    [midRadius, -length * 0.52],
    [bottomRadius * 1.04, -length * 0.84],
    [bottomRadius * 0.9, -length * 0.97],
    [0.0, -length],
  ];
  return createSculptedLathe(points, { radialSegments, curveSamples: 18 });
}

/**
 * Builds a smooth beveled 2D-to-3D extruded shape (used for fins, flukes, ears, manes).
 */
export function createBeveledShapeGeometry(
  points,
  { depth = 0.05, bevelThickness = 0.025, bevelSize = 0.02, bevelSegments = 4, curveSegments = 16 } = {}
) {
  const shape = new THREE.Shape();
  shape.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i += 1) {
    const pt = points[i];
    if (pt.length === 4) {
      shape.quadraticCurveTo(pt[0], pt[1], pt[2], pt[3]);
    } else if (pt.length === 6) {
      shape.bezierCurveTo(pt[0], pt[1], pt[2], pt[3], pt[4], pt[5]);
    } else {
      shape.lineTo(pt[0], pt[1]);
    }
  }
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness,
    bevelSize,
    bevelSegments,
    curveSegments,
  });
  geo.translate(0, 0, -depth * 0.5);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds a smoothly tapered TubeGeometry along a 3D CatmullRomCurve3 with welded seam normals
 * and optional hemispherical end caps.
 */
export function createTaperedTube(
  pointList,
  {
    startRadius = 0.06,
    endRadius = 0.02,
    tubularSegments = 28,
    radialSegments = 12,
    curveType = 'catmullrom',
    tension = 0.5,
    capEnd = true,
  } = {}
) {
  const vectors = pointList.map(([x, y, z]) => new THREE.Vector3(x, y, z));
  const curve = new THREE.CatmullRomCurve3(vectors, false, curveType, tension);
  const frames = curve.computeFrenetFrames(tubularSegments, false);

  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];

  const vertex = new THREE.Vector3();
  const normal = new THREE.Vector3();

  for (let i = 0; i <= tubularSegments; i += 1) {
    const u = i / tubularSegments;
    const center = curve.getPointAt(u);
    const N = frames.normals[i];
    const B = frames.binormals[i];
    const radius = THREE.MathUtils.lerp(startRadius, endRadius, u);

    for (let j = 0; j <= radialSegments; j += 1) {
      const v = (j / radialSegments) * Math.PI * 2;
      const sin = Math.sin(v);
      const cos = -Math.cos(v);

      normal.x = cos * N.x + sin * B.x;
      normal.y = cos * N.y + sin * B.y;
      normal.z = cos * N.z + sin * B.z;
      normal.normalize();

      vertex.x = center.x + radius * normal.x;
      vertex.y = center.y + radius * normal.y;
      vertex.z = center.z + radius * normal.z;

      positions.push(vertex.x, vertex.y, vertex.z);
      normals.push(normal.x, normal.y, normal.z);
      uvs.push(u, j / radialSegments);
    }
  }

  for (let j = 1; j <= tubularSegments; j += 1) {
    for (let i = 1; i <= radialSegments; i += 1) {
      const a = (radialSegments + 1) * (j - 1) + (i - 1);
      const b = (radialSegments + 1) * j + (i - 1);
      const c = (radialSegments + 1) * j + i;
      const d = (radialSegments + 1) * (j - 1) + i;
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  if (capEnd) {
    const startCenter = curve.getPointAt(0);
    const startTan = curve.getTangentAt(0).negate();
    const startTipIndex = positions.length / 3;
    positions.push(
      startCenter.x + startTan.x * startRadius * 0.45,
      startCenter.y + startTan.y * startRadius * 0.45,
      startCenter.z + startTan.z * startRadius * 0.45
    );
    normals.push(startTan.x, startTan.y, startTan.z);
    uvs.push(0, 0.5);
    for (let i = 0; i < radialSegments; i += 1) {
      indices.push(startTipIndex, i + 1, i);
    }

    const endCenter = curve.getPointAt(1);
    const endTan = curve.getTangentAt(1);
    const endRingOffset = tubularSegments * (radialSegments + 1);
    const endTipIndex = positions.length / 3;
    positions.push(
      endCenter.x + endTan.x * endRadius * 0.45,
      endCenter.y + endTan.y * endRadius * 0.45,
      endCenter.z + endTan.z * endRadius * 0.45
    );
    normals.push(endTan.x, endTan.y, endTan.z);
    uvs.push(1, 0.5);
    for (let i = 0; i < radialSegments; i += 1) {
      indices.push(endTipIndex, endRingOffset + i, endRingOffset + i + 1);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setIndex(indices);
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));

  // Recompute normals then weld the UV seam (j=0 and j=radialSegments) so shading is seamless
  geo.computeVertexNormals();
  const normAttr = geo.getAttribute('normal');
  const stride = radialSegments + 1;
  const v0 = new THREE.Vector3();
  const v1 = new THREE.Vector3();
  for (let i = 0; i <= tubularSegments; i += 1) {
    const first = i * stride;
    const last = i * stride + radialSegments;
    v0.fromBufferAttribute(normAttr, first);
    v1.fromBufferAttribute(normAttr, last);
    v0.add(v1).normalize();
    normAttr.setXYZ(first, v0.x, v0.y, v0.z);
    normAttr.setXYZ(last, v0.x, v0.y, v0.z);
  }
  normAttr.needsUpdate = true;
  return geo;
}

/**
 * Builds a plump teardrop tuft (for lion mane petals, tail tufts, hair crests).
 */
export function createTeardropTuft(width = 0.16, height = 0.34, depthScale = 0.58) {
  return createSculptedLathe(
    [
      [0.0, 0.0],
      [width * 0.72, height * 0.18],
      [width, height * 0.42],
      [width * 0.65, height * 0.72],
      [width * 0.22, height * 0.92],
      [0.0, height],
    ],
    { radialSegments: 16, curveSamples: 14, scaleX: 1, scaleZ: depthScale }
  );
}
