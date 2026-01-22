import { AppDataSource } from './data-source'
import { Launches } from '../entities/launches.entity'
import { LaunchesDTO } from '@shared/dtos/launches.dto'
import { Like } from 'typeorm'

export class LaunchesRepository {
    constructor(private repository = AppDataSource.getRepository(Launches)) {}

    /*
    #TASK-BACKEND-2 (ORM) - WRITE A FUNCTION TO FIND IN THE SQLITE(database.sqlite)
    THE LAUNCHES BY THE ROCKET NAME, IT ALSO SHOULD INCLUDE 
    THE ASSOCIATION WITH ROCKET ENTITY. ALSO USE THE PAGINATION PARAMETERS 
    TO RETURN THE RESULTS. YOU MAY CHECK TYPEORM DOCUMENTATION IF NEEDED
    THIS QUERY SHOULD ALSO SORT DYNAMICALLY USING THE SORT PARAMETER
    */


    findByName(rocketName: string, page: number, limit: number, orderby: string): LaunchesDTO[] {
        const launches = this.repository.find({
            skip: page, take: limit, 
            relations: {
                rocket: true
            }, 
            order: {
                [orderby]: "ASC"
            },  
            where: {
                rocket: {
                    name: rocketName
                }
            },
        })
        
        

        return launches.map((launch) => this.parseEntityToDto(launch))
    }

    async save(launch: LaunchesDTO) {
        return this.parseEntityToDto(
            await this.repository.save(this.parseDtoToEntity(launch))
        )
    }

    parseDtoToEntity(launchDto: LaunchesDTO) {
        const launch: Launches = {
            id: launchDto.id,
            date: launchDto.date,
            rocket: launchDto.rocket
                ? { id: launchDto.rocket?.id, name: launchDto.rocket?.name }
                : null,
            success: launchDto.success,
            rocketId: launchDto.rocketId,
            launchCode: launchDto.launchCode,
        }
        return launch
    }

    parseEntityToDto(launch: LaunchesDTO) {
        const launchDto: Launches = {
            id: launch.id,
            date: launch.date,
            rocket: { id: launch.rocket.id, name: launch.rocket.name },
            success: launch.success,
            rocketId: launch.rocketId,
            launchCode: launch.launchCode,
        }
        return launchDto
    }
}
