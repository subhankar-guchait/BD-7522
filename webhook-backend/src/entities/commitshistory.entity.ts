import { Injectable } from '@nestjs/common';
import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
@Injectable()
export class CommitHistory {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  repository_id: number;

  @Column()
  repository_name: string;

  @Column()
  commit_id: string;

  @Column()
  tree_id: string;

  @Column()
  message: string;

  @Column()
  url: string;

  @Column({ type: 'jsonb', nullable: true })
  author: Array<Record<string, any>>;

  @Column({ type: 'jsonb', nullable: true })
  committer: Array<Record<string, any>>;
}
