
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..services.launch_service import LaunchService
from ..models.launch import LaunchCreate, LaunchModel
from ..database import get_db
from typing import List

router = APIRouter()

@router.post("/", response_model=LaunchModel)
def create_launch(launch: LaunchCreate, db: Session = Depends(get_db)):
    return LaunchService(db).create_launch(launch)


#. TASK-PYTHON-1 - WRITE A ROUTE TO CONSUME ALL THE LAUNCHES RECEIVE THE FOLLOWING PARAMETERS
#   ROCKET NAME, PAGE, LIMIT AND ORDER BY AS QUERY PARAMETER 
#   AND THEM CALL THE FUNCTION getLaunchesByRocket USING PARAMETERS
#   NONE OF THESE PARAMETERS SHOULD BE REQUIRED, YOU CAN USE DEFAULT VALUES TO ALL OF THEM:
#   ROCKET NAME = ""
#   PAGE = 1
#   LIMIT = 10
#   ORDERBY = id
#   LaunchService(db).list_launches(..)

