import { useEffect, useRef, useState } from 'react';

function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const animationFrameRef = useRef<number>();
  const gameStateRef = useRef({
    birdY: 300,
    birdVelocity: 0,
    birdRotation: 0,
    pipes: [] as Array<{ x: number; gapY: number; scored: boolean }>,
    frameCount: 0,
    score: 0
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const GRAVITY = 0.6;
    const JUMP_STRENGTH = -10;
    const BIRD_SIZE = 40;
    const PIPE_WIDTH = 80;
    const PIPE_GAP = 200;
    const PIPE_SPEED = 3.5;
    const MAX_VELOCITY = 15;

    const resetGame = () => {
      gameStateRef.current = {
        birdY: 300,
        birdVelocity: 0,
        birdRotation: 0,
        pipes: [],
        frameCount: 0,
        score: 0
      };
      setScore(0);
      setGameOver(false);
    };

    const handleJump = () => {
      if (!gameStarted) {
        setGameStarted(true);
        resetGame();
        return;
      }

      if (gameOver) {
        resetGame();
        setGameStarted(true);
        return;
      }

      gameStateRef.current.birdVelocity = JUMP_STRENGTH;
    };

    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault();
        handleJump();
      }
    };

    const handleClick = (e: MouseEvent) => {
      e.preventDefault();
      handleJump();
    };

    window.addEventListener('keydown', handleKeyPress);
    canvas.addEventListener('click', handleClick);

    const drawBird = (y: number, rotation: number) => {
      const centerX = 150;
      const centerY = y;

      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(rotation);

      const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, BIRD_SIZE / 2);
      gradient.addColorStop(0, '#FDB813');
      gradient.addColorStop(1, '#F59E0B');
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(0, 0, BIRD_SIZE / 2, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#1F2937';
      ctx.beginPath();
      ctx.arc(8, -5, 4, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(9, -6, 2, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    const drawPipe = (x: number, gapY: number) => {
      const topGradient = ctx.createLinearGradient(x, 0, x + PIPE_WIDTH, 0);
      topGradient.addColorStop(0, '#10B981');
      topGradient.addColorStop(0.5, '#059669');
      topGradient.addColorStop(1, '#047857');

      ctx.fillStyle = topGradient;
      ctx.fillRect(x, 0, PIPE_WIDTH, gapY);
      ctx.fillStyle = '#065F46';
      ctx.fillRect(x, gapY - 30, PIPE_WIDTH, 30);

      const bottomGradient = ctx.createLinearGradient(x, gapY + PIPE_GAP, x + PIPE_WIDTH, gapY + PIPE_GAP);
      bottomGradient.addColorStop(0, '#10B981');
      bottomGradient.addColorStop(0.5, '#059669');
      bottomGradient.addColorStop(1, '#047857');

      ctx.fillStyle = bottomGradient;
      ctx.fillRect(x, gapY + PIPE_GAP, PIPE_WIDTH, canvas.height - (gapY + PIPE_GAP));
      ctx.fillStyle = '#065F46';
      ctx.fillRect(x, gapY + PIPE_GAP, PIPE_WIDTH, 30);
    };

    const drawBackground = () => {
      const skyGradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      skyGradient.addColorStop(0, '#0EA5E9');
      skyGradient.addColorStop(1, '#38BDF8');
      ctx.fillStyle = skyGradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
      for (let i = 0; i < 50; i++) {
        const x = (i * 123 + gameStateRef.current.frameCount * 0.5) % canvas.width;
        const y = (i * 456) % canvas.height;
        ctx.beginPath();
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = '#22C55E';
      ctx.fillRect(0, canvas.height - 50, canvas.width, 50);
    };

    const gameLoop = () => {
      const state = gameStateRef.current;

      drawBackground();

      if (!gameStarted) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        ctx.fillRect(canvas.width / 2 - 200, 150, 400, 250);

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 48px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('Flappy Bird', canvas.width / 2, 230);

        ctx.font = '24px Arial';
        ctx.fillText('Klikk eller trykk Space', canvas.width / 2, 290);
        ctx.fillText('for å starte', canvas.width / 2, 320);

        if (bestScore > 0) {
          ctx.font = '20px Arial';
          ctx.fillStyle = '#FDB813';
          ctx.fillText(`Best: ${bestScore}`, canvas.width / 2, 360);
        }

        drawBird(300, 0);
        animationFrameRef.current = requestAnimationFrame(gameLoop);
        return;
      }

      if (gameOver) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
        ctx.fillRect(canvas.width / 2 - 200, 150, 400, 300);

        ctx.fillStyle = '#EF4444';
        ctx.font = 'bold 48px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('Game Over!', canvas.width / 2, 230);

        ctx.fillStyle = '#FFFFFF';
        ctx.font = '32px Arial';
        ctx.fillText(`Score: ${state.score}`, canvas.width / 2, 290);

        ctx.fillStyle = '#FDB813';
        ctx.font = '24px Arial';
        ctx.fillText(`Best: ${bestScore}`, canvas.width / 2, 330);

        ctx.fillStyle = '#FFFFFF';
        ctx.font = '20px Arial';
        ctx.fillText('Klikk for å spille igjen', canvas.width / 2, 380);

        animationFrameRef.current = requestAnimationFrame(gameLoop);
        return;
      }

      state.birdVelocity = Math.min(state.birdVelocity + GRAVITY, MAX_VELOCITY);
      state.birdY += state.birdVelocity;

      const targetRotation = Math.min(Math.max(state.birdVelocity * 0.1, -0.5), 1);
      state.birdRotation = state.birdRotation + (targetRotation - state.birdRotation) * 0.2;

      if (state.frameCount % 100 === 0) {
        const gapY = Math.random() * (canvas.height - PIPE_GAP - 150) + 75;
        state.pipes.push({ x: canvas.width, gapY, scored: false });
      }

      state.pipes = state.pipes.filter(pipe => pipe.x + PIPE_WIDTH > -50);

      state.pipes.forEach(pipe => {
        pipe.x -= PIPE_SPEED;

        if (!pipe.scored && pipe.x + PIPE_WIDTH < 150) {
          pipe.scored = true;
          state.score++;
          setScore(state.score);
          if (state.score > bestScore) {
            setBestScore(state.score);
          }
        }
      });

      state.pipes.forEach(pipe => {
        drawPipe(pipe.x, pipe.gapY);
      });

      drawBird(state.birdY, state.birdRotation);

      state.pipes.forEach(pipe => {
        const birdLeft = 150 - BIRD_SIZE / 2;
        const birdRight = 150 + BIRD_SIZE / 2;
        const birdTop = state.birdY - BIRD_SIZE / 2;
        const birdBottom = state.birdY + BIRD_SIZE / 2;

        if (
          birdRight > pipe.x &&
          birdLeft < pipe.x + PIPE_WIDTH &&
          (birdTop < pipe.gapY || birdBottom > pipe.gapY + PIPE_GAP)
        ) {
          setGameOver(true);
        }
      });

      if (state.birdY - BIRD_SIZE / 2 < 0 || state.birdY + BIRD_SIZE / 2 > canvas.height - 50) {
        setGameOver(true);
      }

      ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
      ctx.fillRect(10, 10, 120, 60);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 32px Arial';
      ctx.textAlign = 'left';
      ctx.fillText(`${state.score}`, 25, 50);

      state.frameCount++;
      animationFrameRef.current = requestAnimationFrame(gameLoop);
    };

    gameLoop();

    return () => {
      window.removeEventListener('keydown', handleKeyPress);
      canvas.removeEventListener('click', handleClick);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [gameStarted, gameOver, bestScore]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col items-center justify-center p-4">
      <div className="mb-8 text-center">
        <h1 className="text-5xl font-bold text-white mb-2 tracking-tight">Flappy Bird</h1>
        <p className="text-slate-400 text-lg">Klikk eller trykk Space for å fly</p>
      </div>
      <div className="relative">
        <canvas
          ref={canvasRef}
          width={800}
          height={600}
          className="border-4 border-slate-700 rounded-2xl shadow-2xl cursor-pointer transition-all hover:shadow-cyan-500/20 hover:border-cyan-500/50"
        />
        <div className="absolute -bottom-16 left-0 right-0 flex justify-center gap-8 text-slate-400 text-sm">
          <div className="flex items-center gap-2">
            <kbd className="px-3 py-1 bg-slate-700 rounded border border-slate-600">Space</kbd>
            <span>eller</span>
            <kbd className="px-3 py-1 bg-slate-700 rounded border border-slate-600">Klikk</kbd>
            <span>for å hoppe</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
