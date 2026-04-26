import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, StatusBar, Dimensions } from 'react-native';
import Video from 'react-native-video';

const { width, height } = Dimensions.get('window');

const VideoSplashScreen = ({ navigation }) => {
  const videoRef = useRef(null);

  const onVideoEnd = () => {
    navigation.replace('Welcome');
  };

  const onVideoError = (error) => {
    console.log('Video Error:', error);
    navigation.replace('Welcome');
  };

  return (
    <View style={styles.container}>
      <StatusBar hidden />
      <Video
        source={require('../../assets/splash.mp4')}
        ref={videoRef}
        style={styles.video}
        resizeMode="cover"
        onEnd={onVideoEnd}
        onError={onVideoError}
        muted={false}
        repeat={false}
        playInBackground={false}
        playWhenInactive={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  video: {
    width: width,
    height: height,
  },
});

export default VideoSplashScreen;
