import React from 'react';
import { StyleSheet, Dimensions, View, Text } from 'react-native';
import Pdf from 'react-native-pdf';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
  const source = { uri: 'bundle-assets://140.pdf' };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={{ flex: 1 }}>
          <Pdf
            source={source}
            style={{ flex: 1, width: '100%', height: '100%' }}
            spacing={0}
            fitPolicy={0}
            scale={1.0}        
          />
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
