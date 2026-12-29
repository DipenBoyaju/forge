#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/a1753639155eac1346d613cf28ddfeb2594ca4c0653fb5c35bc40feadef25992/contract';
import startContract from '../../snapshots/a1753639155eac1346d613cf28ddfeb2594ca4c0653fb5c35bc40feadef25992/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/bdd001ebf038826d9ee3aab51b68b4ff0a2db1bb36f2031e4c683cf1b8143dca/contract';
import endContract from '../../snapshots/bdd001ebf038826d9ee3aab51b68b4ff0a2db1bb36f2031e4c683cf1b8143dca/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, lit } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumn({
        schema: 'public',
        table: 'User',
        column: col('credits', 'int4', {
          notNull: true,
          default: lit(10),
          codecRef: { codecId: 'pg/int4@1' },
        }),
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
