import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { MetaOption } from '../meta-option.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateMetaOptionDto } from '../dtos/create-meta-options.dto';

@Injectable()
export class MetaOptionsService {
  constructor(
    // Injecting meta options repository
    @InjectRepository(MetaOption)
    private readonly metaOptionsRepository: Repository<MetaOption>,
  ) {}

  public async createMetaOptions(createMetaOptionsDto: CreateMetaOptionDto) {
    let newMetaOption = this.metaOptionsRepository.create(createMetaOptionsDto);
    newMetaOption = await this.metaOptionsRepository.save(newMetaOption);

    return newMetaOption;
  }
}
