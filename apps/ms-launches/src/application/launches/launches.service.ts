import { LaunchesDomain } from '@domain/launches/launches.domain'
import { RocketDomain } from '@domain/rockets/rockets.domain'
import { LaunchesRepository } from '@infrastructure/repository/launches.repository'
import { LaunchesDTO } from '../../shared/dtos/launches.dto'

export default class LaunchesService {
    constructor(private lauchesRepository: LaunchesRepository) {}

    async getByName(name: string, page: number, limit: number, orderby: string) {
        const launches = this.lauchesRepository.findByName(name, page, limit, orderby)
        return launches
    }

    async saveOne(launch: LaunchesDTO) {
        this.validate(launch)
        return await this.lauchesRepository.save(launch)
    }

    validate(launch: LaunchesDTO) {
        const rocket: RocketDomain = new RocketDomain(
            launch.rocket?.id,
            launch.rocket?.name
        )
        const launchDomain = new LaunchesDomain(
            launch.id,
            rocket,
            launch.rocketId,
            launch.date,
            launch.success,
            launch.launchCode
        )
        launchDomain.validate()
        return true
    }
}
