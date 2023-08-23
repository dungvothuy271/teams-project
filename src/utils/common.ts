import { SnowflakeIdv1 } from 'simple-flakeid';

const gen1 = new SnowflakeIdv1({ workerId: 1, seqBitLength: 11 });

export const getNextId = () => gen1.NextId();
