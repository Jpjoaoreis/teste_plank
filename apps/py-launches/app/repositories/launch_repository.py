from sqlalchemy.orm import Session
from ..models.launch import Launch, Rocket, LaunchCreate, LaunchModel
from typing import List

class LaunchRepository:
    def __init__(self, db: Session):
        self.db = db

    def create_launch(self, launch: LaunchCreate) -> Launch:
        # First, check if the rocket exists, if not create it
        rocket = self.db.query(Rocket).filter(Rocket.id == launch.rocket_id).first()
        if not rocket:
            rocket = Rocket(id=launch.rocket_id, name=f"Rocket {launch.rocket_id}")
            self.db.add(rocket)
            self.db.flush()

        # Create the launch
        db_launch = Launch(
            rocket_id=launch.rocket_id,
            date=launch.date,
            success=launch.success,
            launch_code=launch.launch_code
        )
        self.db.add(db_launch)
        self.db.commit()
        self.db.refresh(db_launch)
        return db_launch

    # TASK-PYTHON-2 (ORM) - WRITE A FUNCTION TO FIND IN THE SQLITE(database.sqlite) THE LAUNCHES BY THE ROCKET NAME, IT ALSO SHOULD INCLUDE 
    # THE ASSOCIATION WITH ROCKET ENTITY. YOU MAY CHECK THE LIB DOCUMENTATION IF NEEDED

    def get_all_launches(self, rocket_name: str) -> List[Launch]:
        return []
