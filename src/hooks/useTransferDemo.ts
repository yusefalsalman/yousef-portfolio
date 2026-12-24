import { useCallback, useEffect, useRef, useState } from 'react';

export type Rack = 'A' | 'B';
export type Owner = 'none' | 'first' | 'second';
export interface CrateState { rack: Rack; slot: number; owner: Owner }
interface Count { A: number; B: number }

const START: Count = { A: 8, B: 4 };

const startCrates = (): CrateState[] =>
  Array.from({ length: 12 }, (_, i) => ({
    rack: i < 8 ? 'A' : 'B',
    slot: i < 8 ? i : i - 8,
    owner: i >= 5 && i < 8 ? 'first' : i === 3 || i === 4 ? 'second' : 'none',
  }));

const wait = (ms: number, signal: AbortSignal) =>
  new Promise<void>((resolve, reject) => {
    const timer = setTimeout(resolve, ms);
    signal.addEventListener('abort', () => {
      clearTimeout(timer);
      reject(new DOMException('Stopped', 'AbortError'));
    }, { once: true });
  });

/** Two transfers from rack A to rack B: the first moves 3 crates, the second moves 2. */
export function useTransferDemo() {
  const [crates, setCrates] = useState(startCrates);
  const [recorded, setRecorded] = useState<Count>(START);
  const [holder, setHolder] = useState<Owner>('none');
  const [message, setMessage] = useState('Two transfers are about to leave Warehouse A.');
  const [running, setRunning] = useState(false);
  const [locked, setLocked] = useState(true);
  const current = useRef<AbortController | null>(null);

  const run = useCallback(async (useLocks: boolean) => {
    current.current?.abort();
    const controller = new AbortController();
    current.current = controller;
    const { signal } = controller;

    const move = async (ids: number[], firstSlot: number) => {
      for (const [i, id] of ids.entries()) {
        setCrates((all) => all.map((c, n) => (n === id ? { ...c, rack: 'B', slot: firstSlot + i } : c)));
        await wait(330, signal);
      }
      await wait(650, signal);
    };

    setLocked(useLocks);
    setRunning(true);
    setHolder('none');
    setCrates(startCrates());
    setRecorded(START);

    try {
      setMessage('Two transfers arrive at the same moment.');
      await wait(900, signal);

      if (useLocks) {
        setHolder('first');
        setMessage('Yellow locks both stock rows. White has to wait.');
        await wait(1100, signal);
        await move([7, 6, 5], 4);
        setRecorded({ A: 5, B: 7 });
        setHolder('second');
        setMessage('Yellow commits. White now reads the updated stock.');
        await wait(1100, signal);
        await move([4, 3], 7);
        setRecorded({ A: 3, B: 9 });
        setHolder('none');
        setMessage('Both transfers are saved, and the database matches the shelves.');
      } else {
        setMessage('Both read the same stock: 8 in A, 4 in B.');
        await wait(1200, signal);
        await Promise.all([move([7, 6, 5], 4), move([4, 3], 7)]);
        setRecorded({ A: 5, B: 7 });
        setMessage('Yellow saves 5 and 7.');
        await wait(1200, signal);
        setRecorded({ A: 6, B: 6 });
        setMessage('White overwrites it with 6 and 6. The database is now off by 3 crates.');
      }
      setRunning(false);
    } catch (error) {
      if (!(error instanceof DOMException)) throw error;
    }
  }, []);

  useEffect(() => () => current.current?.abort(), []);

  const shelf: Count = {
    A: crates.filter((c) => c.rack === 'A').length,
    B: crates.filter((c) => c.rack === 'B').length,
  };

  return { crates, recorded, shelf, holder, message, running, locked, run };
}
