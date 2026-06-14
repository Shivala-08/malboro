import { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface GlossyObjectProps {
  scrollProgress: React.MutableRefObject<number>;
}

export function GlossyObject({ scrollProgress }: GlossyObjectProps) {
  const groupRef = useRef<THREE.Group>(null);
  const smoothProgress = useRef(0);

  // Generate dynamic canvas textures for the 6 faces of the Marlboro pack
  const textures = useMemo(() => {
    const faces = ['right', 'left', 'top', 'bottom', 'front', 'back'] as const;
    return faces.map((face) => {
      const canvas = document.createElement('canvas');

      // Determine size depending on face aspect ratio
      let w = 512;
      let h = 750;
      if (face === 'left' || face === 'right') {
        w = 180;
        h = 750;
      } else if (face === 'top' || face === 'bottom') {
        w = 512;
        h = 180;
      }

      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d')!;

      // Draw base color
      if (face === 'top') {
        ctx.fillStyle = '#C60000'; // Marlboro Red
        ctx.fillRect(0, 0, w, h);
      } else if (face === 'bottom') {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, w, h);
      } else {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, w, h);
      }

      if (face === 'front' || face === 'back') {
        // Red chevron at the top
        ctx.fillStyle = '#C60000';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(w, 0);
        ctx.lineTo(w, 420);
        ctx.lineTo(w / 2, 280);
        ctx.lineTo(0, 420);
        ctx.closePath();
        ctx.fill();

        // Gold divider line bordering the chevron
        ctx.strokeStyle = '#D4AF37';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(0, 423);
        ctx.lineTo(w / 2, 283);
        ctx.lineTo(w, 423);
        ctx.stroke();

        // Horizontal lid seam line (where flip-top opens)
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.22)';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(0, 230);
        ctx.lineTo(w, 230);
        ctx.stroke();

        // ── Draw Philip Morris Crest (Detailed Gold Emblem) ──
        ctx.save();
        ctx.translate(w / 2, 355);

        // Center Shield
        ctx.beginPath();
        ctx.moveTo(-15, -15);
        ctx.lineTo(15, -15);
        ctx.lineTo(15, 0);
        ctx.quadraticCurveTo(15, 15, 0, 22);
        ctx.quadraticCurveTo(-15, 15, -15, 0);
        ctx.closePath();
        ctx.fillStyle = '#C5A059'; // Antique gold fill
        ctx.fill();
        ctx.strokeStyle = '#D4AF37'; // Bright gold border
        ctx.lineWidth = 1.8;
        ctx.stroke();

        // "PM" inside shield
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 12px "Times New Roman", Times, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PM', 0, 0);

        // Crown on top of shield
        ctx.fillStyle = '#D4AF37';
        ctx.beginPath();
        ctx.moveTo(-15, -19);
        ctx.lineTo(-21, -31);
        ctx.lineTo(-7, -25);
        ctx.lineTo(0, -36);
        ctx.lineTo(7, -25);
        ctx.lineTo(21, -31);
        ctx.lineTo(15, -19);
        ctx.closePath();
        ctx.fill();

        // Crown dots
        ctx.beginPath();
        ctx.arc(-21, -31, 2, 0, Math.PI * 2);
        ctx.arc(0, -36, 2, 0, Math.PI * 2);
        ctx.arc(21, -31, 2, 0, Math.PI * 2);
        ctx.fill();

        // Rampant horse - Left side
        ctx.strokeStyle = '#D4AF37';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(-18, 5);
        ctx.bezierCurveTo(-28, 5, -31, -5, -27, -15); // neck
        ctx.bezierCurveTo(-29, -19, -25, -23, -21, -21); // head
        ctx.bezierCurveTo(-23, -15, -19, -10, -18, -5);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(-27, -5);
        ctx.lineTo(-35, -11); // front leg
        ctx.moveTo(-24, 6);
        ctx.lineTo(-30, 13); // back leg
        ctx.stroke();

        // Rampant horse - Right side (Mirrored)
        ctx.beginPath();
        ctx.moveTo(18, 5);
        ctx.bezierCurveTo(28, 5, 31, -5, 27, -15); // neck
        ctx.bezierCurveTo(29, -19, 25, -23, 21, -21); // head
        ctx.bezierCurveTo(23, -15, 19, -10, 18, -5);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(27, -5);
        ctx.lineTo(35, -11); // front leg
        ctx.moveTo(24, 6);
        ctx.lineTo(30, 13); // back leg
        ctx.stroke();

        // Ribbon scroll under shield
        ctx.fillStyle = '#C5A059';
        ctx.beginPath();
        ctx.moveTo(-32, 22);
        ctx.lineTo(32, 22);
        ctx.lineTo(28, 29);
        ctx.lineTo(-28, 29);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#D4AF37';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Latin motto on ribbon
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 5px sans-serif';
        ctx.fillText('VENI VIDI VICI', 0, 26);

        ctx.restore();

        // ── Brand Name ("Marlboro") ──
        ctx.save();
        ctx.fillStyle = '#000000';
        ctx.font = 'bold 84px "Times New Roman", Times, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.translate(w / 2, 470);
        ctx.scale(0.82, 1.25); // stretch vertically and condense horizontally
        ctx.fillText('Marlboro', 0, 0);
        ctx.restore();

        // "FILTER CIGARETTES" text
        ctx.fillStyle = '#C60000';
        ctx.font = 'bold 18px "Arial", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FILTER CIGARETTES', w / 2, 560);

        // "20 CLASS A CIGARETTES" text
        ctx.fillStyle = '#D4AF37';
        ctx.font = 'bold 14px "Arial", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('20 CLASS A CIGARETTES', w / 2, 600);

      } else if (face === 'left' || face === 'right') {
        // Red top segment wraps around sides
        ctx.fillStyle = '#C60000';
        ctx.fillRect(0, 0, w, 420);

        // Gold divider line
        ctx.strokeStyle = '#D4AF37';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(0, 420);
        ctx.lineTo(w, 420);
        ctx.stroke();

        // Lid seam
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.22)';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(0, 230);
        ctx.lineTo(w, 230);
        ctx.stroke();

        // Vertical branding/packaging text on sides
        ctx.save();
        ctx.translate(w / 2, 580);
        ctx.rotate(-Math.PI / 2);
        ctx.fillStyle = '#000000';
        ctx.font = 'bold 15px "Arial", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        if (face === 'left') {
          ctx.fillText('20 CLASS A CIGARETTES', 0, 0);
        } else {
          ctx.fillText('PHILIP MORRIS PRODUCTS S.A.', 0, 0);
        }
        ctx.restore();

      } else if (face === 'top') {
        // Gold Brand name on top face of the pack
        ctx.fillStyle = '#D4AF37';
        ctx.font = 'bold 32px "Times New Roman", Times, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('Marlboro', w / 2, h / 2);

      } else if (face === 'bottom') {
        // Barcode on the bottom of the box
        ctx.fillStyle = '#000000';
        const barcodeW = 220;
        const barcodeH = 65;
        const startX = (w - barcodeW) / 2;
        const startY = (h - barcodeH) / 2 - 10;

        let curX = startX;
        let toggle = true;
        while (curX < startX + barcodeW) {
          const lWidth = toggle ? Math.floor(Math.random() * 4) + 1 : Math.floor(Math.random() * 5) + 2;
          if (toggle) {
            ctx.fillRect(curX, startY, lWidth, barcodeH);
          }
          curX += lWidth;
          toggle = !toggle;
        }

        ctx.fillStyle = '#000000';
        ctx.font = '11px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillText('7622300 740319', w / 2, startY + barcodeH + 6);
      }

      const texture = new THREE.CanvasTexture(canvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      return texture;
    });
  }, []);

  // Material array mapping to BoxGeometry faces: [+x, -x, +y, -y, +z, -z]
  const materials = useMemo(() => {
    return textures.map((texture) => {
      return new THREE.MeshPhysicalMaterial({
        map: texture,
        roughness: 0.15,
        metalness: 0.05,
        clearcoat: 0.5,
        clearcoatRoughness: 0.1,
        reflectivity: 0.8,
      });
    });
  }, [textures]);

  // Clean up WebGL textures and materials when component unmounts
  useEffect(() => {
    return () => {
      textures.forEach((texture) => texture.dispose());
      materials.forEach((material) => material.dispose());
    };
  }, [textures, materials]);

  useFrame((state) => {
    if (!groupRef.current) return;

    // Smooth the scroll input for buttery transitions
    smoothProgress.current = THREE.MathUtils.lerp(
      smoothProgress.current,
      scrollProgress.current,
      0.04,
    );

    const p = smoothProgress.current;
    const t = state.clock.elapsedTime;

    // ── Rotation ──
    groupRef.current.rotation.y = t * 0.25 + p * Math.PI * 2.5;
    groupRef.current.rotation.x = Math.sin(p * Math.PI * 2) * 0.35;
    groupRef.current.rotation.z = Math.cos(p * Math.PI * 1.5) * 0.12;

    // ── Position ──
    const targetX = Math.sin(p * Math.PI * 3) * 1.8;
    const targetY = Math.cos(p * Math.PI * 2) * 0.6 + Math.sin(t * 0.4) * 0.08;
    const targetZ = Math.sin(p * Math.PI) * 0.4 - 0.5;

    groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, 0.03);
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, 0.03);
    groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetZ, 0.03);

    // ── Scale ──
    const targetScale = 0.85 + Math.sin(p * Math.PI * 2) * 0.15;
    const current = groupRef.current.scale.x;
    const s = THREE.MathUtils.lerp(current, targetScale, 0.03);
    groupRef.current.scale.setScalar(s);
  });

  return (
    <group ref={groupRef}>
      <mesh material={materials}>
        <boxGeometry args={[1.48, 2.2, 0.44]} />
      </mesh>
    </group>
  );
}
