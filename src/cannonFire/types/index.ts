export interface Vec2 {
    x: number;
    y: number;
}

export interface Target {
    id: string;
    position: Vec2;
    radius: number;
    isHit: boolean;
    shape: any;
    hitEffect?: any;
}

export interface Projectile {
    position: Vec2;
    velocity: Vec2;
    active: boolean;
    shape: any;
    trail: Vec2[];
}

export interface GameConfig {
    targets: Array<{
        id: string;
        x: number;
        y: number;
        radius: number;
    }>;
    cannon: {
        x: number;
        y: number;
        length: number;
    };
    physics: {
        gravity: number;
        initialSpeed: number;
    };
}

export interface GameControlsProps {
    onReset: () => void;
    targetsRemaining: number;
    totalTargets: number;
    gameComplete: boolean;
}

export interface GameCanvasProps {
    onMouseMove: (e: React.MouseEvent<HTMLCanvasElement>) => void;
    onClick: () => void;
    canvasRef: React.RefObject<HTMLCanvasElement>;
}