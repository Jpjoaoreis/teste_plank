import axios from 'axios';
export type ILaunchProperties = {
  id: number;
  date?: string;
  rocketId: number;
  rocket?: IRocketProperties;
  success?: boolean;
  launchCode?: string;
};

export type IRocketProperties = {
  id: number;
  name: string;
};

class LaunchesService {

  // Use this endpoint if starting the test by the Frontend: https://testapi.io/api/awgustavo/launches 
  getLaunches = async(): Promise<ILaunchProperties[]> => {
    const launches = await axios.get("http://localhost:3004/launches");
    return launches.data;
  };
}

export default new LaunchesService();
