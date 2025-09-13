import { Body, Controller, Post } from '@nestjs/common';
import { MetaOptionsService } from './providers/meta-options.service';
import { CreateMetaOptionDto } from './dtos/create-meta-options.dto';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

/**
 * Controller for handling meta options-related HTTP requests.
 */
@Controller('meta-options')
@ApiTags('Meta Options')
export class MetaOptionsController {
  constructor(
    // Injecting meta options service
    private readonly metaOptionsService: MetaOptionsService,
  ) {}

  /**
   * Endpoint to create new meta options.
   *
   * @param createMetaOptionsDto - Data Transfer Object containing meta options data.
   * @returns Result of the meta options creation process.
   */

  @ApiOperation({
    summary: 'Create new meta options',
  })
  @ApiResponse({
    status: 201,
    description: 'Meta options successfully created.',
  })
  @Post()
  public createMetaOptions(@Body() createMetaOptionsDto: CreateMetaOptionDto) {
    return this.metaOptionsService.createMetaOptions(createMetaOptionsDto);
  }
}
