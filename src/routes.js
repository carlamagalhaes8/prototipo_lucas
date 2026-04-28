import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import Home from './pages/Home';
import Videos from './pages/Videos';
import Questions from './pages/Questions';

const Tab = createBottomTabNavigator();

export default function Routes(){
    return(
        <Tab.Navigator initialRouteName="Inicio">
            <Tab.Screen name="Inicio" component={Home} />
            <Tab.Screen name="Vídeos" component={Videos} />
            <Tab.Screen name="Questões" component={Questions} />
        </Tab.Navigator>
    )
}
