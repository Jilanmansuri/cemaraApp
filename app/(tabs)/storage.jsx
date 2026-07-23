import React, { useState } from "react";
import { StyleSheet, Text, TextInput, View, Pressable } from 'react-native';

import AsyncStorage from '@/components/asyncStorage'

const Storage = () => {
    const [data, setData] = useState(null);

    return (
      
            
   <AsyncStorage onData={setData} />
   
        
    );
};



export default Storage;

