import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CommitHistory } from '../entities/commitshistory.entity';

@Injectable()
export class WebhookHandlerService {
  constructor(
    @InjectRepository(CommitHistory)
    private readonly commitHistoryRepository: Repository<CommitHistory>,
  ) {}
  async handleWebhook(payload: any) {
    console.log(payload);
    try {
      console.log('Received webhook payload:', payload);

      const commitHistory = {
        repository_id: payload.repository.id,
        repository_name: payload.repository.name,
        commit_id: payload.commits[0].id,
        tree_id: payload.commits[0].tree_id,
        message: payload.commits[0].message,
        url: payload.commits[0].url,
        author: payload.commits[0].author,
        committer: payload.commits[0].committer,
      };

      const commitHistoryData =
        this.commitHistoryRepository.create(commitHistory);

      return this.commitHistoryRepository.save(commitHistoryData);
    } catch (err) {
      console.log(err);
    }
  }

  async getAllCommitHistories(): Promise<CommitHistory[]> {
    try {
      return this.commitHistoryRepository.find();
    } catch (err) {
      throw new Error('Failed to fetch commit histories');
    }
  }
}
