import { NavigationContainer } from '@react-navigation/native';
import AppStack from './AppStack';
import AuthStack from './AuthStack';
import { RootState } from '@/redux/types';
import { connect, ConnectedProps } from 'react-redux';
import { FC, useEffect, useEffectEvent } from 'react';
import { getAuthorization } from '@/modules/auth/thunks';

type Props = ConnectedProps<typeof connector>;

const RootNavigation: FC<Props> = props => {
  const getAuth = useEffectEvent(() => props.getAuthorization);

  useEffect(() => {
    getAuth();
  }, []);

  if (props.booting === 'loading') {
    return null;
  }

  return (
    <NavigationContainer>
      {props.isAuthorized ? <AppStack /> : <AuthStack />}
    </NavigationContainer>
  );
};

const mapState = (state: RootState) => ({
  booting: state.auth.booting,
  isAuthorized: state.auth.isAuthorized,
});

const mapDispatch = {
  getAuthorization,
};

const connector = connect(mapState, mapDispatch);

export default connector(RootNavigation);
