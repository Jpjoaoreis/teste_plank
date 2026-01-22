from app.repositories.launch_repository import LaunchRepository
from app.models.launch import LaunchCreate, LaunchModel
from sqlalchemy.orm import Session
from typing import List
from cryptography.fernet import Fernet

class LaunchService:
    def __init__(self, db: Session):
        self.repository = LaunchRepository(db)

    def create_launch(self, launch: LaunchCreate) -> LaunchModel:
        db_launch = self.repository.create_launch(launch)
        return LaunchModel.from_orm(db_launch)

    def get_launches_by_rocket_name(self, rocket_name: str) -> List[LaunchModel]:
        launches = self.repository.get_launches_by_rocket_name(rocket_name)
        return [LaunchModel.from_orm(launch) for launch in launches]

    def list_launches(self, rocket_name: str) -> List[LaunchModel]:
        launches = self.repository.get_all_launches(rocket_name)
        return launches
        # launches_model_list = [LaunchModel.from_orm(launch) for launch in launches]
        # launches_model_list.sort(key=lambda x: x.date, reverse=True)
        # for launch in launches_model_list:
        #     launch = self.encrypt_launch_data(launch)

    
    def encrypt_launch_data(self, launch: LaunchModel) -> str:
        key = Fernet.generate_key()
        cipher_suite = Fernet(key)
        launch.launchCode = cipher_suite.encrypt(launch.launchCode.encode('utf-8')).decode('utf-8')
        return launch

    def get_launch_by_id(self, launch_id: int) -> LaunchModel:
        launch = self.repository.get_launch_by_id(launch_id)
        if launch:
            return LaunchModel.from_orm(launch)
        return None
