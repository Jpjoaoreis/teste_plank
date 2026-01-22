import { Router, Request, Response } from 'express'
import ValidationError from '@shared/errors/validation.error'

import { LaunchesDTO } from '../../shared/dtos/launches.dto'
import LaunchesService from './launches.service'

export default class LaunchesController {
    constructor(router: Router, private launchesService: LaunchesService) {
        router?.get('/launches', async (req: Request, res: Response) => {
            try{
                const {
                    rocketName  = '',
                    page = 1,
                    limit = 10,
                    orderBy = 'id',
                } = req.query

                const launches = await this.getLaunchesByRocket(
                    String(rocketName),
                    Number(page),
                    Number(limit),
                    String(orderBy)
                )

                return res.status(200).json(launches)
            } catch(error){
                if(error instanceof ValidationError){
                    return res.status(400).json({message: error})
                }
                return res.status(500).json({message: "Internal Server Error"})
            }
        })

    /*
      #TASK-BACKEND-1 (EXPRESS)- WRITE A EXPRESS ROUTE TO CONSUME ALL THE LAUNCHES RECEIVE THE FOLLOWING PARAMETERS
      - ROCKET NAME, PAGE, LIMIT AND ORDER BY AS QUERY PARAMETER 
      AND THEM CALL THE FUNCTION getLaunchesByRocket USING PARAMETERS
      NONE OF THESE PARAMETERS SHOULD BE REQUIRED, YOU CAN USE DEFAULT VALUES TO ALL OF THEM:
      ROCKET NAME = ""
      PAGE = 1
      LIMIT = 10
      ORDERBY = id
     */
    }

    async getLaunchesByRocket(rocketName: string, page: number, limit: number, orderby: string) {
        return this.launchesService.getByName(rocketName, page, limit, orderby)
    }

    async saveLaunch(launch: LaunchesDTO) {
        return await this.launchesService.saveOne(launch)
    }
}
