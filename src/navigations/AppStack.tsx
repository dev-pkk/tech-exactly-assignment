import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TaskListScreen from '@/screens/app/TaskListScreen';
import TaskDetailsScreen from '@/screens/app/TaskDetailsScreen';
import AddTaskScreen from '@/screens/app/AddTaskScreen';

type AppParamsList = {
  TaskList: undefined;
  TaskDetails: undefined;
  AddTask: undefined;
};

const Stack = createNativeStackNavigator<AppParamsList>();

const AppStack = () => {
  return (
    <Stack.Navigator initialRouteName="TaskList">
      <Stack.Screen name="TaskList" component={TaskListScreen} />
      <Stack.Screen name="TaskDetails" component={TaskDetailsScreen} />
      <Stack.Screen name="AddTask" component={AddTaskScreen} />
    </Stack.Navigator>
  );
};

export default AppStack;
