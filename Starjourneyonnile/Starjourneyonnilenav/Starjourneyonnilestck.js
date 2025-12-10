import { createStackNavigator } from '@react-navigation/stack';
import Starjourneyonniletbs from './Starjourneyonniletbs';
import Starjourneyonnileonbrd from '../Starjourneyonnilescrns/Starjourneyonnileonbrd';
import Starjourneyonnilecustomloader from '../Starjourneyonnilecmpnts/Starjourneyonnilecustomloader';

const StarJourneyStack = createStackNavigator();

const Starjourneyonnilestck = () => {
  return (
    <StarJourneyStack.Navigator screenOptions={{ headerShown: false }}>
      <StarJourneyStack.Screen
        name="Starjourneyonnilecustomloader"
        component={Starjourneyonnilecustomloader}
      />
      <StarJourneyStack.Screen
        name="Starjourneyonnileonbrd"
        component={Starjourneyonnileonbrd}
      />
      <StarJourneyStack.Screen
        name="Starjourneyonniletbs"
        component={Starjourneyonniletbs}
      />
    </StarJourneyStack.Navigator>
  );
};

export default Starjourneyonnilestck;
