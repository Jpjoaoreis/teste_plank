import { useEffect, useState } from 'react';
import LaunchesService, { ILaunchProperties } from '../../services/launches.service';

//TODO #TASK-FRONTEND-02
// Create a list component to receive the object retrieved from the api call
// Create in this or another file using SCSS, Tailwind or MUI to make it 
// match the table in the figma:
// https://www.figma.com/file/B6IU7ohFxykNFUzK406hGc/Plank---Launches?type=design&node-id=0%3A1&mode=design&t=ZNeBYFnbmkpHV5aa-1
const Launches = () => {
  const [launches, setLaunches] = useState<ILaunchProperties[]>();
  const fetchLaunches = async () => {
    setLaunches(await LaunchesService.getLaunches());
  };

  useEffect(() => {
    fetchLaunches();
  }, []);

  return (
    <div className='index-page'>
      <h1 data-testid='home-title'>Launches</h1>
      <p>{JSON.stringify(launches)}</p>
    </div>
  );
};

export default Launches;
