from typing import List
from datetime import datetime
from app.services.launch_service import LaunchService
from app.repositories.launch_repository import LaunchRepository
from app.models.launch import Launch

class LaunchRepositoryMock:
    def __init__(self):
        self.test = 2


    mocked_values = [
        Launch(
            id=1,
            date=datetime(2024, 4, 20),
            rocket={
                "id": 1,
                "name": "Starship"
            },
            rocketId=1,
            success=True,
            launchCode="654321"
        ),
        Launch(
            id=2,
            date=datetime(2024, 5, 20),
            rocket={
                "id": 1,
                "name": "Starship"
            },
            rocketId=2,
            success=True,
            launchCode="123456"
        )
    ]

    def get_all_launches(self, rocket_name: str) -> List[Launch]:
        return self.mocked_values

def test_list_launches_success(mocker):
    mock_class = LaunchRepositoryMock()

    mocker.patch.object(LaunchRepository, "__new__", return_value=mock_class)

    repository = LaunchRepository(None)
    launch_service = LaunchService(repository)

    result = launch_service.list_launches("Starship")

    assert len(result) == len(LaunchRepositoryMock.mocked_values)
    assert result[0].date > result[1].date 
    assert result[0].launchCode != LaunchRepositoryMock.mocked_values[1].launchCode
